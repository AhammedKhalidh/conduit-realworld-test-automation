import { By, PageElement, Text } from '@serenity-js/web';

export const ArticleEditorPage = {
  titleField: () =>
    PageElement.located(By.css('input[name="title"]')).describedAs('article title field'),

  descriptionField: () =>
    PageElement.located(By.css('input[name="description"]')).describedAs('article description field'),

  bodyField: () =>
    PageElement.located(By.css('textarea[name="body"]')).describedAs('article body field'),

  tagsField: () =>
    PageElement.located(By.css('input[name="tags"]')).describedAs('article tags field'),

  publishButton: () =>
    PageElement.located(By.css('.editor-page button[type="submit"]')).describedAs('publish article button'),

  titleHeadingText: () =>
    Text.of(PageElement.located(By.css('.article-page h1')).describedAs('article title heading')),
};
