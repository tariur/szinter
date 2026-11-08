import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required } from '@angular/forms/signals';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { AuthService } from '../../../core/auth/auth.service';

interface LoginData {
  email: string;
  password: string;
}

@Component({
  imports: [FormField, HlmLabelImports, HlmInputImports, HlmButtonImports, HlmCardImports],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly authService = inject(AuthService);

  private readonly loginModel = signal<LoginData>({ email: '', password: '' });

  protected readonly loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Enter a valid email address' });

    required(schemaPath.password, { message: 'Password is required' });
  });

  protected readonly isSubmitting = signal<boolean>(false);
  protected readonly authError = signal<string | null>(null);

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.authError.set(null);

    if (this.loginForm().invalid() || this.isSubmitting()) return;

    this.isSubmitting.set(true);

    try {
      const { error } = await this.authService.signIn(
        this.loginForm.email().value(),
        this.loginForm.password().value(),
      );

      if (error) {
        this.authError.set(error.message);
        return;
      }
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
