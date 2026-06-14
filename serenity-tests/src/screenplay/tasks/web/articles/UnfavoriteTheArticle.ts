import { Task, Wait } from '@serenity-js/core';
import { equals } from '@serenity-js/assertions';
import { Click, isVisible } from '@serenity-js/web';

import { ArticlePage } from '@screenplay/questions/web/ArticlePage';

// Unfavorites the article and waits until the button confirms the unfavorited state.
// Post-action synchronisation is kept inside the task so specs only assert.
export class UnfavoriteTheArticle {
  static onTheCurrentArticle(): Task {
    return Task.where('#actor unfavorites the article',
      Wait.until(ArticlePage.favoriteButton(), isVisible()),
      Click.on(ArticlePage.favoriteButton()),
      Wait.until(ArticlePage.favoriteButtonIsActive(), equals(false))
    );
  }
}
