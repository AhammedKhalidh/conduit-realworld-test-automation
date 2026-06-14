import { Task } from '@serenity-js/core';
import { GetRequest, Send } from '@serenity-js/rest';

export class ViewArticleViaApi {
  static at(slug: string): Task {
    return Task.where(`#actor views article ${slug}`,
      Send.a(GetRequest.to(`/api/articles/${slug}`))
    );
  }
}
