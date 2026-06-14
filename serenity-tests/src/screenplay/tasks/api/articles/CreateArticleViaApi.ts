import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';

export interface ArticleData {
  title: string;
  description: string;
  body: string;
  tagList?: string[];
}

export class CreateArticleViaApi {
  static withData(article: ArticleData): Task {
    return Task.where(`#actor creates article ${article.title}`,
      Send.a(
        PostRequest.to('/api/articles').with({
          article,
        })
      )
    );
  }
}
