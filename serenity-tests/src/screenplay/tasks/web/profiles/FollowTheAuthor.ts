import { Task, Wait } from '@serenity-js/core';
import { includes } from '@serenity-js/assertions';
import { Click, isVisible } from '@serenity-js/web';

import { ArticlePage } from '@screenplay/questions/web/ArticlePage';

// Follows the article author and waits until the button confirms following state.
// Post-action synchronisation is kept inside the task so specs only assert.
export class FollowTheAuthor {
  static onTheCurrentArticle(): Task {
    return Task.where('#actor follows the article author',
      Wait.until(ArticlePage.followButton(), isVisible()),
      Click.on(ArticlePage.followButton()),
      Wait.until(ArticlePage.followActionLabel(), includes('Unfollow'))
    );
  }
}
