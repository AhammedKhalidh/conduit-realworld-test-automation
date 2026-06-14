import { actorCalled } from '@serenity-js/core';
import { Ensure, equals } from '@serenity-js/assertions';

import { CreateArticleViaApi } from '@screenplay/tasks/api/articles/CreateArticleViaApi';
import { DeleteArticleViaApi } from '@screenplay/tasks/api/articles/DeleteArticleViaApi';
import { AddCommentViaApi } from '@screenplay/tasks/api/comments/AddCommentViaApi';
import { DeleteCommentViaApi } from '@screenplay/tasks/api/comments/DeleteCommentViaApi';
import { ViewCommentsViaApi } from '@screenplay/tasks/api/comments/ViewCommentsViaApi';
import { ApiResponseStatus } from '@screenplay/questions/api/ApiResponseStatus';
import { ArticleApiResponse } from '@screenplay/questions/api/ArticleApiResponse';
import { CommentApiResponse } from '@screenplay/questions/api/CommentApiResponse';
import { authenticatedApiActor, registerAndAuthenticate } from '@support/helpers/ApiScenario';
import { UniqueData } from '@support/helpers/UniqueData';

describe('Comments API', () => {

  it('allows an authenticated user to add and delete their own comment', async () => {
    const author = await registerAndAuthenticate('Ava the author', 'commentauthor');
    const commenter = await registerAndAuthenticate('Morgan the commenter', 'commenter');
    const authorApi = authenticatedApiActor('Ava the author', author.token);
    const commenterApi = authenticatedApiActor('Morgan the commenter', commenter.token);
    const article = UniqueData.article('Comments Article');
    const commentBody = `Comment ${UniqueData.suffix()}`;

    await authorApi.attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('article created', 201), equals(true))
    );

    const articleSlug = await authorApi.answer(ArticleApiResponse.slug()) as string;

    await commenterApi.attemptsTo(
      AddCommentViaApi.toArticle(articleSlug, commentBody),
      Ensure.that(ApiResponseStatus.is('comment added', 201), equals(true)),
      Ensure.that(CommentApiResponse.content(), equals(commentBody))
    );

    const commentId = await commenterApi.answer(CommentApiResponse.id()) as number;

    await commenterApi.attemptsTo(
      DeleteCommentViaApi.fromArticle(articleSlug, commentId),
      Ensure.that(ApiResponseStatus.is('comment deleted', 200), equals(true))
    );

    await authorApi.attemptsTo(
      ViewCommentsViaApi.forArticle(articleSlug),
      Ensure.that(ApiResponseStatus.is('comments retrieved', 200), equals(true)),
      Ensure.that(CommentApiResponse.totalCount(), equals(0)),
      DeleteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article deleted', 200), equals(true))
    );
  });

  it('blocks comment creation when the request is not authenticated', async () => {
    const author = await registerAndAuthenticate('Ava the author', 'commentunauthauthor');
    const authorApi = authenticatedApiActor('Ava the author', author.token);
    const article = UniqueData.article('Unauthenticated Comment');

    await authorApi.attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('article created', 201), equals(true))
    );

    const articleSlug = await authorApi.answer(ArticleApiResponse.slug()) as string;

    await actorCalled('Guest').attemptsTo(
      AddCommentViaApi.toArticle(articleSlug, `Anonymous ${UniqueData.suffix()}`),  
      Ensure.that(ApiResponseStatus.is('unauthenticated comment rejected', 401), equals(true))
    );

    await authorApi.attemptsTo(
      DeleteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article deleted', 200), equals(true))
    );
  });

  it('prevents deleting another user comment', async () => {
    const author = await registerAndAuthenticate('Ava the author', 'commentownerauthor');
    const commenter = await registerAndAuthenticate('Morgan the commenter', 'commentownercommenter');
    const nonOwner = await registerAndAuthenticate('Blake the non-owner', 'commentownerintruder');
    const authorApi = authenticatedApiActor('Ava the author', author.token);
    const commenterApi = authenticatedApiActor('Morgan the commenter', commenter.token);
    const nonOwnerApi = authenticatedApiActor('Blake the non-owner', nonOwner.token);
    const article = UniqueData.article('Protected Comment Article');

    await authorApi.attemptsTo(
      CreateArticleViaApi.withData(article),
      Ensure.that(ApiResponseStatus.is('article created', 201), equals(true))
    );

    const articleSlug = await authorApi.answer(ArticleApiResponse.slug()) as string;

    await commenterApi.attemptsTo(
      AddCommentViaApi.toArticle(articleSlug, `Protected ${UniqueData.suffix()}`),
      Ensure.that(ApiResponseStatus.is('comment added', 201), equals(true))
    );

    const commentId = await commenterApi.answer(CommentApiResponse.id()) as number;

    await nonOwnerApi.attemptsTo(
      DeleteCommentViaApi.fromArticle(articleSlug, commentId),
      Ensure.that(ApiResponseStatus.is('non-owner comment delete denied', 403), equals(true))
    );

    await commenterApi.attemptsTo(
      DeleteCommentViaApi.fromArticle(articleSlug, commentId),
      Ensure.that(ApiResponseStatus.is('comment deleted', 200), equals(true))
    );

    await authorApi.attemptsTo(
      DeleteArticleViaApi.at(articleSlug),
      Ensure.that(ApiResponseStatus.is('article deleted', 200), equals(true))
    );
  });

  xit('rejects deleting a comment when the article slug does not match the comment article (known defect)', async () => {
    const owner = await registerAndAuthenticate('Ava the author', 'commentslugowner');
    const ownerApi = authenticatedApiActor('Ava the author', owner.token);
    const articleA = UniqueData.article('Comment Slug Mismatch A');
    const articleB = UniqueData.article('Comment Slug Mismatch B');
    const commentBody = `Slug mismatch ${UniqueData.suffix()}`;

    await ownerApi.attemptsTo(
      CreateArticleViaApi.withData(articleA),
      Ensure.that(ApiResponseStatus.is('article A created', 201), equals(true))
    );
    const slugA = await ownerApi.answer(ArticleApiResponse.slug()) as string;

    await ownerApi.attemptsTo(
      CreateArticleViaApi.withData(articleB),
      Ensure.that(ApiResponseStatus.is('article B created', 201), equals(true))
    );
    const slugB = await ownerApi.answer(ArticleApiResponse.slug()) as string;

    await ownerApi.attemptsTo(
      AddCommentViaApi.toArticle(slugA, commentBody),
      Ensure.that(ApiResponseStatus.is('comment added to article A', 201), equals(true))
    );
    const commentId = await ownerApi.answer(CommentApiResponse.id()) as number;

    // Expected behavior: reject delete when slug does not own the comment id.
    // Current backend behavior: request can succeed (known defect).
    await ownerApi.attemptsTo(
      DeleteCommentViaApi.fromArticle(slugB, commentId),
      Ensure.that(ApiResponseStatus.is('mismatched slug delete rejected', 404), equals(true))
    );
  });
});
