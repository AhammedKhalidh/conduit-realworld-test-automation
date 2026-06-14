import { Task } from '@serenity-js/core';
import { Click, Enter, Navigate } from '@serenity-js/web';

import { AuthForm } from '@screenplay/questions/web/AuthForm';

const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';

export interface LoginFormData {
  email: string;
  password: string;
}

// The app uses hash routing; the Login button has no type="submit",
// so target it by its primary-button class scoped to the form.
export class Login {
  static as(credentials: LoginFormData): Task {
    return Task.where('#actor logs in via the UI',
      Navigate.to(`${ frontendUrl }/#/login`),
      Enter.theValue(credentials.email).into(AuthForm.emailField()),
      Enter.theValue(credentials.password).into(AuthForm.passwordField()),
      Click.on(AuthForm.submitButton())
    );
  }
}
