import { Task, Wait } from '@serenity-js/core';
import { Click, isVisible } from '@serenity-js/web';

import { NavbarDisplays, NavbarElements } from '@screenplay/questions/web/NavbarDisplays';

// Logout is in a dropdown menu in the navbar. The menu opens by clicking the
// dropdown toggle, then selecting the Logout item.
// Waits for the login link to re-appear so callers do not need Wait.until.
export class Logout {
  static now(): Task {
    return Task.where('#actor logs out via the UI',
      Click.on(NavbarElements.userMenuToggle()),
      Click.on(NavbarElements.logoutMenuItem()),
      Wait.until(NavbarDisplays.loginLink(), isVisible())
    );
  }
}
