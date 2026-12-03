import { Injectable, inject } from '@angular/core';
import { Registration, RegistrationRequest } from '../models/registration.model';
import { normalizePhone } from '../validators/form-validators';
import { SupabaseService } from './supabase.service';

interface RegisterRow {
  id: string;
  registration_code: string;
  full_name: string;
  created_at: string;
}

export class DuplicatePhoneError extends Error {
  constructor() {
    super('This phone number is already registered.');
    this.name = 'DuplicatePhoneError';
  }
}

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  private readonly supabase = inject(SupabaseService);

  /**
   * Saves a registration through the `register_attendee` RPC.
   * `clientToken` makes the call idempotent: re-sending the same token (double tap,
   * network retry) returns the same registration instead of creating another one.
   */
  async register(request: RegistrationRequest, clientToken: string): Promise<Registration> {
    const { data, error } = await this.supabase.client.rpc('register_attendee', {
      p_client_token: clientToken,
      p_full_name: request.fullName.trim(),
      p_phone: normalizePhone(request.phone),
      p_email: request.email.trim(),
    });

    const row = (Array.isArray(data) ? data[0] : data) as RegisterRow | undefined;
    if (error?.code === '23505' && error.message.includes('registrations_phone_key')) {
      throw new DuplicatePhoneError();
    }

    if (error || !row) {
      throw new Error(error?.message ?? 'Registration could not be saved.');
    }

    return {
      id: row.id,
      registrationCode: row.registration_code,
      fullName: row.full_name,
      createdAt: row.created_at,
    };
  }
}
