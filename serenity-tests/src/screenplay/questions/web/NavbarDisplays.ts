import { By, PageElement, Text } from '@serenity-js/web';

// Authenticated state is conveyed by the navbar: the "New Article" link and a
// user dropdown whose toggle shows the username. Logged-out state shows the
// Login and Sign up links instead. (The app uses hash routing.)
export const NavbarElements = {
  userMenuToggle: () =>
    PageElement.located(By.css('.nav-item.dropdown .dropdown-toggle'))
      .describedAs('user menu toggle'),

  logoutMenuItem: () =>
    PageElement.located(
      By.xpath('//div[contains(@class,"dropdown-menu")]//a[contains(@class,"dropdown-item") and contains(normalize-space(.),"Logout")]')
    ).describedAs('logout menu item'),

  newArticleLink: () =>
    PageElement.located(By.css('nav a[href="#/editor"]')).describedAs('new article link'),

  loginLink: () =>
    PageElement.located(By.css('nav a[href="#/login"]')).describedAs('login link'),

  registerLink: () =>
    PageElement.located(By.css('nav a[href="#/register"]')).describedAs('sign up link'),
};

export const NavbarDisplays = {
  username: () =>
    Text.of(NavbarElements.userMenuToggle())
      .describedAs('navbar username'),

  newArticleLink: NavbarElements.newArticleLink,

  loginLink: NavbarElements.loginLink,

  registerLink: NavbarElements.registerLink,
};
