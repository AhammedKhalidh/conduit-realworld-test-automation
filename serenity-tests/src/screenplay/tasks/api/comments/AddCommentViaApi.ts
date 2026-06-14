import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';

export class AddCommentViaApi {
  static toArticle(slug: string, body: string): Task {
    return Task.where(`#actor adds a comment to ${slug}`,
      Send.a(
        PostRequest.to(`/api/articles/${slug}/comments`).with({
          comment: {
            body,
          },
        })
      )
    );
  }
}
