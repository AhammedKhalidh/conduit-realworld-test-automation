import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';

export interface UserRegistrationData {
  username: string;
  email: string;
  password: string;
}

export class RegisterViaApi {
  static as(user: UserRegistrationData): Task {
    return Task.where(`#actor registers as ${user.username}`,
      Send.a(
        PostRequest.to('/api/users').with({
          user: {
            username: user.username,
            email: user.email,
            password: user.password,
          },
        })
      )
    );
  }
}
