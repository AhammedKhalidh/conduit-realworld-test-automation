import { Task } from '@serenity-js/core';
import { GetRequest, Send } from '@serenity-js/rest';

export class GetCurrentUserViaApi {
  static details(): Task {
    return Task.where('#actor requests current user details',
      Send.a(GetRequest.to('/api/user'))
    );
  }
}
