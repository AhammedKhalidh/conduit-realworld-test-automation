import { By, PageElement } from '@serenity-js/web';

export const AuthPage = {
  errorMessages: () =>
    PageElement.located(By.css('ul.error-messages')).describedAs('authentication error messages'),
};
