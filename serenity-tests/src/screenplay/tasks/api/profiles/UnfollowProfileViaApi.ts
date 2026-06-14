import { Task } from '@serenity-js/core';
import { DeleteRequest, Send } from '@serenity-js/rest';

export class UnfollowProfileViaApi {
  static named(username: string): Task {
    return Task.where(`#actor unfollows ${username}`,
      Send.a(DeleteRequest.to(`/api/profiles/${username}/follow`))
    );
  }
}
