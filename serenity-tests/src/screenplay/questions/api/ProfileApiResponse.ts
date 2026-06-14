import { Question } from '@serenity-js/core';
import { LastResponse } from '@serenity-js/rest';

export const ProfileApiResponse = {
  username: () =>
    Question.about('profileUsername', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.profile.username as string;
    }),

  following: () =>
    Question.about('profileFollowing', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.profile.following as boolean;
    }),
};
