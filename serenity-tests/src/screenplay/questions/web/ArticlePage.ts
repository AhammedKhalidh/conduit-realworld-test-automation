import { Answerable, Question } from '@serenity-js/core';
import { By, CssClasses, PageElement, PageElements, Text } from '@serenity-js/web';

// Observable state of the article detail page. The article meta block renders
// twice (banner + below the body), so social buttons are scoped to the banner.
export const ArticlePage = {
  // Follow/Unfollow toggle button for the article's author.
  followButton: () =>
    PageElement.located(By.xpath('//div[contains(@class,"article-actions")]//div[contains(@class,"article-meta")]//button[contains(normalize-space(.),"Follow") or contains(normalize-space(.),"Unfollow")]'))
      .describedAs('follow button'),

  // Favorite/Unfavorite (heart) toggle button. Gains the `active` class when favorited.
  favoriteButton: () =>
    PageElement.located(By.xpath('//div[contains(@class,"article-actions")]//div[contains(@class,"article-meta")]//button[contains(@class,"btn-outline-primary")]'))
      .describedAs('favorite button'),

  // Bodies of all posted comments. The comment form is also a `.card` but has
  // no `.card-text`, so this matches only real comments.
  commentBodies: (): Answerable<string[]> =>
    Text.ofAll(PageElements.located(By.css('.card .card-text')))
      .describedAs('comment bodies'),

  articleBody: () =>
    Text.of(PageElement.located(By.css('.article-page .article-content p')))
      .describedAs('article body text'),

  primaryTag: () =>
    Text.of(PageElement.located(By.css('.article-page .tag-list .tag-pill')))
      .describedAs('primary article tag'),

  followActionLabel: () =>
    Text.of(ArticlePage.followButton()).describedAs('follow action label'),

  favoriteButtonClasses: () =>
    CssClasses.of(ArticlePage.favoriteButton()).describedAs('favorite button css classes'),

  favoriteButtonIsActive: () =>
    Question.about('favorite button is active', async actor => {
      const classes = await actor.answer(ArticlePage.favoriteButtonClasses());
      return classes.includes('active');
    }),
};
