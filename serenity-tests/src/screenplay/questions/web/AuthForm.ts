import { By, PageElement } from '@serenity-js/web';

export const AuthForm = {
  usernameField: () =>
    PageElement.located(By.css('input[name="username"]')).describedAs('registration username field'),

  emailField: () =>
    PageElement.located(By.css('input[name="email"]')).describedAs('authentication email field'),

  passwordField: () =>
    PageElement.located(By.css('input[name="password"]')).describedAs('authentication password field'),

  submitButton: () =>
    PageElement.located(By.css('.auth-page form button.btn-primary')).describedAs('authentication form submit button'),
};
