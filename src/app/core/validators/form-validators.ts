import { AbstractControl, ValidationErrors } from '@angular/forms';

const PHONE_DIGITS = /^[0-9]{10,15}$/;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

/** Ignores spaces, dashes, brackets and a leading +. */
export function normalizePhone(value: string): string {
  return value.replace(/[\s\-().+]/g, '');
}

/** Accepts 10-15 digits after normalising. */
export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  if (!value) return null;
  return PHONE_DIGITS.test(normalizePhone(value)) ? null : { phone: true };
}

/** Optional field: only validates when something is entered. */
export function optionalEmailValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  if (!value) return null;
  return EMAIL.test(value) ? null : { email: true };
}
