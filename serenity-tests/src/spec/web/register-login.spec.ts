import { actorCalled } from '@serenity-js/core';
import { Ensure, includes } from '@serenity-js/assertions';
import { isVisible } from '@serenity-js/web';

import { Login } from '@screenplay/tasks/web/authentication/Login';
import { Register } from '@screenplay/tasks/web/authentication/Register';
import { Logout } from '@screenplay/tasks/web/authentication/Logout';
import { AuthPage } from '@screenplay/questions/web/AuthPage';
import { HomeFeedDisplays } from '@screenplay/questions/web/HomeFeedDisplays';
import { NavbarDisplays } from '@screenplay/questions/web/NavbarDisplays';
import { UniqueData } from '@support/helpers/UniqueData';
import { prepareRegisteredWebUser } from '@support/helpers/WebScenario';

describe('Register and Login Web Flow', () => {

  it('registers a new account and lands in authenticated navigation', async () => {
    const user = UniqueData.user('uiregister');

    await actorCalled('Wendy').attemptsTo(
      Register.as(user),
      Ensure.that(NavbarDisplays.newArticleLink(), isVisible()),
      Ensure.that(NavbarDisplays.username(), includes(user.username)),
      Logout.now(),
      Login.as({ email: user.email, password: user.password }),
      Ensure.that(NavbarDisplays.username(), includes(user.username)),
      Ensure.that(HomeFeedDisplays.yourFeedButton(), isVisible())
    );
  });

  it('lets an existing account owner log in and see authenticated navigation', async () => {
    const user = await prepareRegisteredWebUser('uilogin');

    await actorCalled('Wendy').attemptsTo(
      Login.as({ email: user.email, password: user.password }),
      Ensure.that(NavbarDisplays.newArticleLink(), isVisible()),
      Ensure.that(NavbarDisplays.username(), includes(user.username))
    );
  });

  it('shows an error when login credentials are incorrect', async () => {
    await actorCalled('Wendy').attemptsTo(
      Login.as({ email: 'invalid@example.com', password: 'Wrong@123' }),
      Ensure.that(AuthPage.errorMessages(), isVisible()),
      Ensure.that(NavbarDisplays.loginLink(), isVisible())
    );
  });
});
