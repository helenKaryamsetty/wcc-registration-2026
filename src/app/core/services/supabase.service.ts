import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private _client?: SupabaseClient;

  /** Created lazily so nothing runs during server-side prerendering. */
  get client(): SupabaseClient {
    return (this._client ??= createClient(environment.supabaseUrl, environment.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    }));
  }
}
