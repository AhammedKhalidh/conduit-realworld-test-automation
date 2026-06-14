import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';

export class FavoriteArticleViaApi {
  static at(slug: string): Task {
    return Task.where(`#actor favorites article ${slug}`,
      Send.a(PostRequest.to(`/api/articles/${slug}/favorite`))
    );
  }
}
