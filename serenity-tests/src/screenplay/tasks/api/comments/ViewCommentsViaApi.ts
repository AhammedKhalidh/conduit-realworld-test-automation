import { Task } from '@serenity-js/core';
import { GetRequest, Send } from '@serenity-js/rest';

export class ViewCommentsViaApi {
  static forArticle(slug: string): Task {
    return Task.where(`#actor views comments for ${slug}`,
      Send.a(GetRequest.to(`/api/articles/${slug}/comments`))
    );
  }
}
