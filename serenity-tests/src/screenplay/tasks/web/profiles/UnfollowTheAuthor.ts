import { Task, Wait } from '@serenity-js/core';
import { includes, not } from '@serenity-js/assertions';
import { Click, isVisible } from '@serenity-js/web';

import { ArticlePage } from '@screenplay/questions/web/ArticlePage';

// Unfollows the article author and waits until the button confirms unfollowed state.
// Post-action synchronisation is kept inside the task so specs only assert.
export class UnfollowTheAuthor {
  static onTheCurrentArticle(): Task {
    return Task.where('#actor unfollows the article author',
      Wait.until(ArticlePage.followButton(), isVisible()),
      Click.on(ArticlePage.followButton()),
      Wait.until(ArticlePage.followActionLabel(), not(includes('Unfollow')))
    );
  }
}
