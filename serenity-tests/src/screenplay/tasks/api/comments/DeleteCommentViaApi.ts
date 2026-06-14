import { Task } from '@serenity-js/core';
import { DeleteRequest, Send } from '@serenity-js/rest';

export class DeleteCommentViaApi {
  static fromArticle(slug: string, commentId: number): Task {
    return Task.where(`#actor deletes comment ${commentId} from ${slug}`,
      Send.a(DeleteRequest.to(`/api/articles/${slug}/comments/${commentId}`))
    );
  }
}
