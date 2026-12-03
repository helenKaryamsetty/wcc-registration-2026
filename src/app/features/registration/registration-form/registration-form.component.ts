import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Registration } from '../../../core/models/registration.model';
import { DuplicatePhoneError, RegistrationService } from '../../../core/services/registration.service';
import { optionalEmailValidator, phoneValidator } from '../../../core/validators/form-validators';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registration-form.component.html',
  styleUrl: './registration-form.component.css',
})
export class RegistrationFormComponent {
  @Output() registered = new EventEmitter<Registration>();

  private readonly fb = inject(FormBuilder);
  private readonly registrationService = inject(RegistrationService);

  readonly submitting = signal(false);
  readonly errorMessage = signal('');

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    phone: ['', [Validators.required, phoneValidator]],
    email: ['', [optionalEmailValidator]],
  });

  /** One token per form session: retries/double taps resolve to the same DB row. */
  private clientToken?: string;

  constructor() {
    // Edited details are a different submission; unchanged retries keep the same token.
    this.form.valueChanges.subscribe(() => (this.clientToken = undefined));
  }

  async submit(): Promise<void> {
    if (this.submitting()) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.submitting.set(true);
    this.errorMessage.set('');
    try {
      const registration = await this.registrationService.register(
        this.form.getRawValue(),
        (this.clientToken ??= crypto.randomUUID()),
      );
      this.registered.emit(registration);
    } catch (error) {
      this.errorMessage.set(
        error instanceof DuplicatePhoneError
          ? 'This phone number is already registered. Please use a different number.'
          : 'We could not save your registration. Please check your connection and try again.',
      );
    } finally {
      this.submitting.set(false);
    }
  }

  showError(control: 'fullName' | 'phone' | 'email'): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }
}
