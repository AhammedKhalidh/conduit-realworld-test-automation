import { Task, Wait } from '@serenity-js/core';
import { contain, not } from '@serenity-js/assertions';
import { Click, ModalDialog } from '@serenity-js/web';

import { ArticlePage } from '@screenplay/questions/web/ArticlePage';
import { CommentSection } from '@screenplay/questions/web/CommentSection';

// Deletes the first comment and waits until it disappears from the list.
// Accepts the native window.confirm() before clicking delete.
export class DeleteComment {
  static theFirstComment(commentBody: string): Task {
    return Task.where('#actor deletes the first comment on the article',
      ModalDialog.acceptNext(),
      Click.on(CommentSection.firstDeleteButton()),
      Wait.until(ArticlePage.commentBodies(), not(contain(commentBody)))
    );
  }
}
