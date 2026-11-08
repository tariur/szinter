import { inject, Service, signal } from '@angular/core';
import { Supabase } from '../supabase/supabase';
import { AuthError, AuthResponse, Session, User } from '@supabase/supabase-js';

@Service()
export class AuthService {
  private supabase = inject(Supabase).client;

  readonly currentUser = signal<User | null>(null);
  readonly session = signal<Session | null>(null);

  constructor() {
    this.supabase.auth.getSession().then(({ data: { session } }) => {
      this.session.set(session);
      this.currentUser.set(session?.user ?? null);
    });

    this.supabase.auth.onAuthStateChange((_event, session) => {
      this.session.set(session);
      this.currentUser.set(session?.user ?? null);
    });
  }

  async signUp(email: string, password: string): Promise<AuthResponse> {
    return this.supabase.auth.signUp({ email, password });
  }

  async signIn(email: string, password: string): Promise<AuthResponse> {
    return this.supabase.auth.signInWithPassword({ email, password });
  }

  async signOut(): Promise<{ error: AuthError | null }> {
    return this.supabase.auth.signOut();
  }
}
