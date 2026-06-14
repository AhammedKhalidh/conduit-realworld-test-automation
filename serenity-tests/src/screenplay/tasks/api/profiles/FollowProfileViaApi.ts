import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';

export class FollowProfileViaApi {
  static named(username: string): Task {
    return Task.where(`#actor follows ${username}`,
      Send.a(PostRequest.to(`/api/profiles/${username}/follow`))
    );
  }
}
