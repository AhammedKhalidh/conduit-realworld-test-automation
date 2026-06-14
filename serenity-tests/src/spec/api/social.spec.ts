import { actorCalled } from '@serenity-js/core';
import { Ensure, equals } from '@serenity-js/assertions';
import { LastResponse } from '@serenity-js/rest';

import { RegisterViaApi } from '@screenplay/tasks/api/authentication/RegisterViaApi';
import { CreateArticleViaApi } from '@screenplay/tasks/api/articles/CreateArticleViaApi';
import { DeleteArticleViaApi } from '@screenplay/tasks/api/articles/DeleteArticleViaApi';
import { FavoriteArticleViaApi } from '@screenplay/tasks/api/articles/FavoriteArticleViaApi';
import { UnfavoriteArticleViaApi } from '@screenplay/tasks/api/articles/UnfavoriteArticleViaApi';
import { FollowProfileViaApi } from '@screenplay/tasks/api/profiles/FollowProfileViaApi';
import { UnfollowProfileViaApi } from '@screenplay/tasks/api/profiles/UnfollowProfileViaApi';
import { ApiResponseStatus } from '@screenplay/questions/api/ApiResponseStatus';
import { ArticleApiResponse } from '@screenplay/questions/api/ArticleApiResponse';
import { ProfileApiResponse } from '@screenplay/questions/api/ProfileApiResponse';
import { authenticatedApiActor, registerAndAuthenticate } from '@support/helpers/ApiScenario';
import { UniqueData } from '@support/helpers/UniqueData';

describe('Favorites and Follows API', () => {

  it('allows an authenticated reader to favorite and unfavorite an article idempotently', async () => {
    const author = await registerAndAuthenticate('Ava the author', 'favoriteauthor');
    const reader = await registerAndAuthenticate('Noah the reader', 'favoritereader');
    const authorApi = authenticatedApiActor('Ava the author', author.token);
    const readerApi = authenticatedApiActor('Noah the reader', reader.token);
    const article = UniqueData.article('Favorite Article');

    await authorApi.attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('article created', 201), equals(true))
    );

    const articleSlug = await authorApi.answer(ArticleApiResponse.slug()) as string;

    await readerApi.attemptsTo(
      FavoriteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article favorited', 200), equals(true)),
      Ensure.that(ArticleApiResponse.favorited(), equals(true)),
      Ensure.that(ArticleApiResponse.favoritesCount(), equals(1)),
      FavoriteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('duplicate favorite is idempotent', 200), equals(true)),
      Ensure.that(ArticleApiResponse.favoritesCount(), equals(1)),
      UnfavoriteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article unfavorited', 200), equals(true)),
      Ensure.that(ArticleApiResponse.favorited(), equals(false)),
      Ensure.that(ArticleApiResponse.favoritesCount(), equals(0))
    );

    await authorApi.attemptsTo(
      DeleteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article deleted', 200), equals(true))
    );
  });

  it('blocks article favorite when the request is not authenticated', async () => {
    const author = await registerAndAuthenticate('Ava the author', 'favoriteunauthauthor');
    const authorApi = authenticatedApiActor('Ava the author', author.token);
    const article = UniqueData.article('Favorite Without Auth');

    await authorApi.attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('article created', 201), equals(true))
    );

    const articleSlug = await authorApi.answer(ArticleApiResponse.slug()) as string;

    await actorCalled('Guest').attemptsTo(
      FavoriteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('unauthenticated favorite rejected', 401), equals(true))
    );

    await authorApi.attemptsTo(
      DeleteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article deleted', 200), equals(true))
    );
  });

  it('allows an authenticated user to follow and unfollow another profile', async () => {
    const target = await registerAndAuthenticate('Ava the author', 'followtarget');
    const follower = await registerAndAuthenticate('Noah the follower', 'follower');
    const followerApi = authenticatedApiActor('Noah the follower', follower.token);

    await followerApi.attemptsTo(
      FollowProfileViaApi.named(target.user.username),
      Ensure.that(ApiResponseStatus.is('profile followed', 200), equals(true)),
      Ensure.that(ProfileApiResponse.username(), equals(target.user.username)),
      Ensure.that(ProfileApiResponse.following(), equals(true)),
      UnfollowProfileViaApi.named(target.user.username),
      Ensure.that(ApiResponseStatus.is('profile unfollowed', 200), equals(true)),
      Ensure.that(ProfileApiResponse.following(), equals(false))
    );
  });

  it('blocks profile follow when the request is not authenticated', async () => {
    const target = UniqueData.user('followunauth');

    await actorCalled('Ava').attemptsTo(
      RegisterViaApi.as(target),
      Ensure.that(ApiResponseStatus.is('registration succeeded', 201), equals(true))
    );

    await actorCalled('Guest').attemptsTo(
      FollowProfileViaApi.named(target.username),
      Ensure.that(ApiResponseStatus.is('unauthenticated follow rejected', 401), equals(true))
    );
  });
});
