import { Task } from '@serenity-js/core';
import { DeleteRequest, Send } from '@serenity-js/rest';

export class UnfavoriteArticleViaApi {
  static at(slug: string): Task {
    return Task.where(`#actor unfavorites article ${slug}`,
      Send.a(DeleteRequest.to(`/api/articles/${slug}/favorite`))
    );
  }
}
