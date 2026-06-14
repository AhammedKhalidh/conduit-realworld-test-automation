import { Question } from '@serenity-js/core';
import { LastResponse } from '@serenity-js/rest';

export const UserApiResponse = {
  email: () =>
    Question.about('userEmail', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.user.email as string;
    }),

  token: () =>
    Question.about('userToken', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.user.token as string;
    }),
};
