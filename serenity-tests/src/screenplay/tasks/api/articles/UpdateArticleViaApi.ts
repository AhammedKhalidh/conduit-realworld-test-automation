import { Task } from '@serenity-js/core';
import { PutRequest, Send } from '@serenity-js/rest';

export interface UpdateArticleData {
  title?: string;
  description?: string;
  body?: string;
}

export class UpdateArticleViaApi {
  static at(slug: string, article: UpdateArticleData): Task {
    return Task.where(`#actor updates article ${slug}`,
      Send.a(
        PutRequest.to(`/api/articles/${slug}`).with({
          article,
        })
      )
    );
  }
}
