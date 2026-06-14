import { actorCalled } from '@serenity-js/core';
import { Ensure, equals, isPresent } from '@serenity-js/assertions';

import { CreateArticleViaApi } from '@screenplay/tasks/api/articles/CreateArticleViaApi';
import { DeleteArticleViaApi } from '@screenplay/tasks/api/articles/DeleteArticleViaApi';
import { UpdateArticleViaApi } from '@screenplay/tasks/api/articles/UpdateArticleViaApi';
import { ViewArticleViaApi } from '@screenplay/tasks/api/articles/ViewArticleViaApi';
import { ApiResponseStatus } from '@screenplay/questions/api/ApiResponseStatus';
import { ArticleApiResponse } from '@screenplay/questions/api/ArticleApiResponse';
import { authenticatedApiActor, registerAndAuthenticate } from '@support/helpers/ApiScenario';
import { UniqueData } from '@support/helpers/UniqueData';

describe('Articles API', () => {

  it('allows an authenticated author to create, update, and delete an article', async () => {
    const author = await registerAndAuthenticate('Ava the author', 'articleauthor');
    const authorApi = authenticatedApiActor('Ava the author', author.token);
    const article = UniqueData.article('API CRUD Article');

    await authorApi.attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('article created', 201), equals(true)),
      Ensure.that(ArticleApiResponse.slug(), isPresent())
    );

    const articleSlug = await authorApi.answer(ArticleApiResponse.slug()) as string;

    await authorApi.attemptsTo(
      ViewArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article retrieved', 200), equals(true)),
      Ensure.that(ArticleApiResponse.title(), equals(article.title))
    );

    const updatedTitle = `${article.title} Updated`;

    await authorApi.attemptsTo(
      UpdateArticleViaApi.at(articleSlug, {
        title: updatedTitle,
        description: article.description,
        body: article.body,
      }),
      Ensure.that(ApiResponseStatus.is('article updated', 200), equals(true)),
      Ensure.that(ArticleApiResponse.title(), equals(updatedTitle))
    );

    const updatedArticleSlug = await authorApi.answer(ArticleApiResponse.slug()) as string;

    await authorApi.attemptsTo(
      DeleteArticleViaApi.at(updatedArticleSlug),
      Ensure.that(ApiResponseStatus.is('article deleted', 200), equals(true))
    );

    await actorCalled('Noah the visitor').attemptsTo(
      ViewArticleViaApi.at(updatedArticleSlug),
      Ensure.that(ApiResponseStatus.is('article not found after deletion', 404), equals(true))
    );
  });

  it('blocks article creation when the request is not authenticated', async () => {
    const article = UniqueData.article('Unauthenticated Create');

    await actorCalled('Guest').attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('unauthenticated request rejected', 401), equals(true))
    );
  });

  it('prevents a non-owner from updating or deleting another author article', async () => {
    const owner = await registerAndAuthenticate('Ava the owner', 'articleowner');
    const nonOwner = await registerAndAuthenticate('Blake the non-owner', 'articleintruder');
    const ownerApi = authenticatedApiActor('Ava the owner', owner.token);
    const nonOwnerApi = authenticatedApiActor('Blake the non-owner', nonOwner.token);
    const article = UniqueData.article('Owner Article');

    await ownerApi.attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('article created', 201), equals(true))
    );

    const articleSlug = await ownerApi.answer(ArticleApiResponse.slug()) as string;

    await nonOwnerApi.attemptsTo(
      UpdateArticleViaApi.at(articleSlug, {
        title: `${article.title} Hijacked`,
      }),
      Ensure.that(ApiResponseStatus.is('non-owner update denied', 403), equals(true)),
      DeleteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('non-owner delete denied', 403), equals(true))
    );

    await ownerApi.attemptsTo(
      DeleteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article deleted', 200), equals(true))
    );
  });
});
