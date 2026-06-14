import { Task } from '@serenity-js/core';
import { DeleteRequest, Send } from '@serenity-js/rest';

export class DeleteArticleViaApi {
  static at(slug: string): Task {
    return Task.where(`#actor deletes article ${slug}`,
      Send.a(DeleteRequest.to(`/api/articles/${slug}`))
    );
  }
}
