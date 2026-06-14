import { Task } from '@serenity-js/core';
import { Click, Enter, Navigate } from '@serenity-js/web';

import { AuthForm } from '@screenplay/questions/web/AuthForm';

const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';

export interface RegistrationFormData {
  username: string;
  email: string;
  password: string;
}

// The app uses hash routing; the Sign up button has no type="submit",
// so target it by its primary-button class scoped to the form.
export class Register {
  static as(user: RegistrationFormData): Task {
    return Task.where(`#actor registers via UI as ${user.username}`,
      Navigate.to(`${ frontendUrl }/#/register`),
      Enter.theValue(user.username).into(AuthForm.usernameField()),
      Enter.theValue(user.email).into(AuthForm.emailField()),
      Enter.theValue(user.password).into(AuthForm.passwordField()),
      Click.on(AuthForm.submitButton())
    );
  }
}
