import { Actor, actorCalled, TakeNotes } from '@serenity-js/core';
import { Ensure, equals } from '@serenity-js/assertions';
import { LastResponse } from '@serenity-js/rest';

import { callApiAs } from '@screenplay/abilities/ApiAbility';
import { LoginViaApi } from '@screenplay/tasks/api/authentication/LoginViaApi';
import { RegisterViaApi, UserRegistrationData } from '@screenplay/tasks/api/authentication/RegisterViaApi';
import { CreateArticleViaApi } from '@screenplay/tasks/api/articles/CreateArticleViaApi';
import { ApiResponseStatus } from '@screenplay/questions/api/ApiResponseStatus';
import { UniqueData } from '@support/helpers/UniqueData';

export interface RegisteredApiUser {
  user: UserRegistrationData;
  token: string;
}

export interface AuthenticatedApiUser {
  user: UserRegistrationData;
  token: string;
}

export interface PublishedArticleContext {
  actor: Actor;
  slug: string;
  article: {
    title: string;
    description: string;
    body: string;
    tagList: string[];
  };
}

export async function registerUser(actorName: string, prefix: string): Promise<RegisteredApiUser> {
  const user = UniqueData.user(prefix);
  const actor = actorCalled(actorName);

  await actor.attemptsTo(
    RegisterViaApi.as(user),
    Ensure.that(ApiResponseStatus.is('registration succeeded', 201), equals(true))
  );

  const token = await actor.answer(LastResponse.body<any>().user.token) as string;
  return { user, token };
}

export async function registerAndAuthenticate(actorName: string, prefix: string): Promise<AuthenticatedApiUser> {
  const user = UniqueData.user(prefix);
  const actor = actorCalled(actorName);

  await actor.attemptsTo(
    RegisterViaApi.as(user),
    Ensure.that(ApiResponseStatus.is('registration succeeded', 201), equals(true)),
    LoginViaApi.as({ email: user.email, password: user.password }),
    Ensure.that(ApiResponseStatus.is('login succeeded', 200), equals(true))
  );

  const token = await actor.answer(LastResponse.body<any>().user.token) as string;
  return { user, token };
}

export function authenticatedApiActor(name: string, token: string): Actor {
  return actorCalled(name).whoCan(callApiAs(token), TakeNotes.usingAnEmptyNotepad());
}

export async function createArticleAs(
  actorName: string,
  token: string,
  titlePrefix: string,
): Promise<PublishedArticleContext> {
  const actor = authenticatedApiActor(actorName, token);
  const article = UniqueData.article(titlePrefix);

  await actor.attemptsTo(
    CreateArticleViaApi.withData(article),
    Ensure.that(ApiResponseStatus.is('article created', 201), equals(true))
  );

  const slug = await actor.answer(LastResponse.body<any>().article.slug) as string;

  return {
    actor,
    slug,
    article,
  };
}
