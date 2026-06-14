import { actorCalled } from '@serenity-js/core';
import { Ensure, equals, isPresent } from '@serenity-js/assertions';

import { LoginViaApi } from '@screenplay/tasks/api/authentication/LoginViaApi';
import { RegisterViaApi } from '@screenplay/tasks/api/authentication/RegisterViaApi';
import { ApiResponseStatus } from '@screenplay/questions/api/ApiResponseStatus';
import { UserApiResponse } from '@screenplay/questions/api/UserApiResponse';
import { GetCurrentUserViaApi } from '@screenplay/tasks/api/user/GetCurrentUserViaApi';
import { authenticatedApiActor, registerAndAuthenticate } from '@support/helpers/ApiScenario';
import { UniqueData } from '@support/helpers/UniqueData';

describe('Authentication API', () => {

  it('allows a new user to create an account', async () => {
    const user = UniqueData.user('authregister');

    await actorCalled('Ava').attemptsTo(
      RegisterViaApi.as(user),
      Ensure.that(ApiResponseStatus.is('registration succeeded', 201), equals(true)),
      Ensure.that(UserApiResponse.token(), isPresent())
    );
  });

  it('rejects registration when the email is already in use', async () => {
    const user = UniqueData.user('authduplicate');

    await actorCalled('Ava').attemptsTo(
      RegisterViaApi.as(user),
      Ensure.that(ApiResponseStatus.is('first registration succeeded', 201), equals(true))
    );

    await actorCalled('Ava').attemptsTo(
      RegisterViaApi.as(user),
      Ensure.that(ApiResponseStatus.is('duplicate email rejected', 422), equals(true))
    );
  });

  it('allows a registered user to sign in and see their profile', async () => {
    const authenticated = await registerAndAuthenticate('Ava', 'authlogin');
    const authenticatedUser = authenticatedApiActor('Noah', authenticated.token);

    await authenticatedUser.attemptsTo(
      GetCurrentUserViaApi.details(),
      Ensure.that(ApiResponseStatus.is('current user retrieved', 200), equals(true)),
      Ensure.that(UserApiResponse.email(), equals(authenticated.user.email))
    );
  });

  it('blocks current-user lookup when the request is not authenticated', async () => {
    await actorCalled('Ava').attemptsTo(
      GetCurrentUserViaApi.details(),
      Ensure.that(ApiResponseStatus.is('unauthenticated request rejected', 401), equals(true))
    );
  });

  it('rejects sign in when the password is incorrect', async () => {
    const user = UniqueData.user('authwrongpass');

    await actorCalled('Ava').attemptsTo(
      RegisterViaApi.as(user),
      Ensure.that(ApiResponseStatus.is('registration succeeded', 201), equals(true)),
      LoginViaApi.as({ email: user.email, password: `${user.password}-wrong` }),
      Ensure.that(ApiResponseStatus.is('wrong password rejected', 422), equals(true))
    );
  });
});
