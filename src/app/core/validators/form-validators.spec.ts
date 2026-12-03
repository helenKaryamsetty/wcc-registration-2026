import { normalizePhone, optionalEmailValidator, phoneValidator } from './form-validators';
import { FormControl } from '@angular/forms';

describe('form validators', () => {
  it('normalizes phone formatting', () => {
    expect(normalizePhone('+91 98765-43210')).toBe('919876543210');
  });

  it('accepts valid and rejects invalid phones', () => {
    expect(phoneValidator(new FormControl('98765 43210'))).toBeNull();
    expect(phoneValidator(new FormControl('12345'))).toEqual({ phone: true });
    expect(phoneValidator(new FormControl('abcdefghij'))).toEqual({ phone: true });
  });

  it('treats email as optional but validates when present', () => {
    expect(optionalEmailValidator(new FormControl(''))).toBeNull();
    expect(optionalEmailValidator(new FormControl('a@b.com'))).toBeNull();
    expect(optionalEmailValidator(new FormControl('a@b'))).toEqual({ email: true });
  });
});
