import { Task, Wait } from '@serenity-js/core';
import { includes } from '@serenity-js/assertions';
import { Click, Enter, Navigate } from '@serenity-js/web';

import { ArticleEditorPage } from '@screenplay/questions/web/ArticleEditorPage';

const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';

export interface PublishArticleData {
  title: string;
  description: string;
  body: string;
  tags?: string;
}

// Publishes an article via the editor form and waits until the detail page
// renders the title, so callers do not need a Wait.until after this task.
export class PublishArticle {
  static withData(article: PublishArticleData): Task {
    return Task.where(`#actor publishes article ${article.title}`,
      Navigate.to(`${ frontendUrl }/#/editor`),
      Enter.theValue(article.title).into(ArticleEditorPage.titleField()),
      Enter.theValue(article.description).into(ArticleEditorPage.descriptionField()),
      Enter.theValue(article.body).into(ArticleEditorPage.bodyField()),
      Enter.theValue(article.tags ?? '').into(ArticleEditorPage.tagsField()),
      Click.on(ArticleEditorPage.publishButton()),
      Wait.until(ArticleEditorPage.titleHeadingText(), includes(article.title))
    );
  }
}
