import { Task, Wait } from '@serenity-js/core';
import { contain, equals } from '@serenity-js/assertions';
import { Click, Enter, Navigate, Value } from '@serenity-js/web';

import { ArticlePage } from '@screenplay/questions/web/ArticlePage';
import { CommentSection } from '@screenplay/questions/web/CommentSection';

const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';

// Navigates to an article, posts a comment, and waits until the comment appears
// in the list so callers do not need a Wait.until after this task.
export class AddComment {
  static toArticle(slug: string, body: string): Task {
    return Task.where(`#actor adds a comment to article ${slug}`,
      Navigate.to(`${ frontendUrl }/#/article/${ slug }`),
      Enter.theValue(body).into(CommentSection.commentField()),
      Wait.until(Value.of(CommentSection.commentField()), equals(body)),
      Click.on(CommentSection.postCommentButton()),
      Wait.until(ArticlePage.commentBodies(), contain(body))
    );
  }
}
