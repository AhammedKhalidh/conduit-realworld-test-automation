import { actorCalled } from '@serenity-js/core';
import { Ensure, equals, includes } from '@serenity-js/assertions';
import { isVisible } from '@serenity-js/web';

import { Login } from '@screenplay/tasks/web/authentication/Login';
import { FollowTheAuthor } from '@screenplay/tasks/web/profiles/FollowTheAuthor';
import { UnfollowTheAuthor } from '@screenplay/tasks/web/profiles/UnfollowTheAuthor';
import { FavoriteTheArticle } from '@screenplay/tasks/web/articles/FavoriteTheArticle';
import { UnfavoriteTheArticle } from '@screenplay/tasks/web/articles/UnfavoriteTheArticle';
import { ViewArticle } from '@screenplay/tasks/web/articles/ViewArticle';
import { ArticlePage } from '@screenplay/questions/web/ArticlePage';
import { NavbarDisplays } from '@screenplay/questions/web/NavbarDisplays';
import { prepareSocialScenario } from '@support/helpers/WebScenario';

describe('Social Interactions Web Flow', () => {
  let authorSlug: string;
  let readerEmail: string;
  let readerPassword: string;

  beforeEach(async () => {
    const scenario = await prepareSocialScenario();
    authorSlug = scenario.articleSlug;
    readerEmail = scenario.reader.email;
    readerPassword = scenario.reader.password;
  });

  it('lets a reader follow then unfollow the author', async () => {
    await actorCalled('Rita').attemptsTo(
      Login.as({ email: readerEmail, password: readerPassword }),
      Ensure.that(NavbarDisplays.newArticleLink(), isVisible()),
      ViewArticle.at(authorSlug),
      Ensure.that(ArticlePage.followActionLabel(), includes('Follow')),
      FollowTheAuthor.onTheCurrentArticle(),
      Ensure.that(ArticlePage.followActionLabel(), includes('Unfollow')),
      UnfollowTheAuthor.onTheCurrentArticle(),
      Ensure.that(ArticlePage.followActionLabel(), includes('Follow'))
    );
  });

  it('lets a reader favorite then unfavorite the article', async () => {
    await actorCalled('Rita').attemptsTo(
      Login.as({ email: readerEmail, password: readerPassword }),
      Ensure.that(NavbarDisplays.newArticleLink(), isVisible()),
      ViewArticle.at(authorSlug),
      Ensure.that(ArticlePage.favoriteButtonIsActive(), equals(false)),
      FavoriteTheArticle.onTheCurrentArticle(),
      Ensure.that(ArticlePage.favoriteButtonIsActive(), equals(true)),
      UnfavoriteTheArticle.onTheCurrentArticle(),
      Ensure.that(ArticlePage.favoriteButtonIsActive(), equals(false))
    );
  });
});
