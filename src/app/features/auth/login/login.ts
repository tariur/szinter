import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required } from '@angular/forms/signals';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { AuthService } from '../../../core/auth/auth.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

interface LoginData {
  email: string;
  password: string;
}

@Component({
  imports: [
    FormField,
    TranslatePipe,
    HlmLabelImports,
    HlmInputImports,
    HlmButtonImports,
    HlmCardImports,
  ],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly translateService = inject(TranslateService);

  private readonly loginModel = signal<LoginData>({ email: '', password: '' });

  protected readonly loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, { message: 'LOGIN.ERRORS.EMAIL_REQUIRED' });
    email(schemaPath.email, { message: 'LOGIN.ERRORS.EMAIL_INVALID' });

    required(schemaPath.password, { message: 'LOGIN.ERRORS.PASSWORD_REQUIRED' });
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
