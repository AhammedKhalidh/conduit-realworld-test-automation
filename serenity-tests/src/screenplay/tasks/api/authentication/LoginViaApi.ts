import { Task, notes } from '@serenity-js/core';
import { LastResponse, PostRequest, Send } from '@serenity-js/rest';

export interface LoginData {
  email: string;
  password: string;
}

export class LoginViaApi {
  static as(credentials: LoginData): Task {
    return Task.where(`#actor logs in as ${credentials.email}`,
      Send.a(
        PostRequest.to('/api/users/login').with({
          user: {
            email: credentials.email,
            password: credentials.password,
          },
        })
      ),
      notes().set('token', LastResponse.body<any>().user.token)
    );
  }
}
