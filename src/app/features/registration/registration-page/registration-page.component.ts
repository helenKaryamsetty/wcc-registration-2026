import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Registration } from '../../../core/models/registration.model';
import { QrCodeService } from '../../../core/services/qr-code.service';
import { CarnivalHeaderComponent } from '../../../shared/components/carnival-header/carnival-header.component';
import { EntryTicketComponent } from '../entry-ticket/entry-ticket.component';
import { RegistrationFormComponent } from '../registration-form/registration-form.component';

@Component({
  selector: 'app-registration-page',
  standalone: true,
  imports: [CarnivalHeaderComponent, RegistrationFormComponent, EntryTicketComponent],
  templateUrl: './registration-page.component.html',
  styleUrl: './registration-page.component.css',
})
export class RegistrationPageComponent {
  private readonly qrCodeService = inject(QrCodeService);

  readonly event = environment.event;
  readonly dateDay = this.event.date.split(' ')[0];
  readonly dateRest = this.event.date.split(' ').slice(1).join(' ');
  readonly registration = signal<Registration | null>(null);
  readonly qrDataUrl = signal('');
  readonly qrFailed = signal(false);

  /** Runs only after the registration has been saved and a unique code issued. */
  async onRegistered(registration: Registration): Promise<void> {
    this.registration.set(registration);
    await this.generateQr();
  }

  async generateQr(): Promise<void> {
    const registration = this.registration();
    if (!registration) return;
    this.qrFailed.set(false);
    try {
      this.qrDataUrl.set(await this.qrCodeService.generate(registration.registrationCode));
    } catch {
      this.qrFailed.set(true);
    }
  }

  reset(): void {
    this.registration.set(null);
    this.qrDataUrl.set('');
    this.qrFailed.set(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
