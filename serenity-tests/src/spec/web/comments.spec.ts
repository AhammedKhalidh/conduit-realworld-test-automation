import { actorCalled } from '@serenity-js/core';
import { contain, Ensure, not } from '@serenity-js/assertions';
import { isVisible } from '@serenity-js/web';

import { Login } from '@screenplay/tasks/web/authentication/Login';
import { AddComment } from '@screenplay/tasks/web/comments/AddComment';
import { DeleteComment } from '@screenplay/tasks/web/comments/DeleteComment';
import { ArticlePage } from '@screenplay/questions/web/ArticlePage';
import { NavbarDisplays } from '@screenplay/questions/web/NavbarDisplays';
import { UniqueData } from '@support/helpers/UniqueData';
import { prepareCommentingScenario } from '@support/helpers/WebScenario';

describe('Comment Web Flow', () => {
  let slug: string;
  let commentBody: string;
  let commenterEmail: string;
  let commenterPassword: string;

  beforeEach(async () => {
    const scenario = await prepareCommentingScenario();

    slug = scenario.articleSlug;
    commenterEmail = scenario.commenter.email;
    commenterPassword = scenario.commenter.password;
    commentBody = `A mapped comment ${ UniqueData.suffix() }`;
  });

  it('lets an author add a comment and then delete it', async () => {
    await actorCalled('Cara').attemptsTo(
      Login.as({ email: commenterEmail, password: commenterPassword }),
      Ensure.that(NavbarDisplays.newArticleLink(), isVisible()),
      AddComment.toArticle(slug, commentBody),
      Ensure.that(ArticlePage.commentBodies(), contain(commentBody)),
      DeleteComment.theFirstComment(commentBody),
      Ensure.that(ArticlePage.commentBodies(), not(contain(commentBody)))
    );
  });
});
