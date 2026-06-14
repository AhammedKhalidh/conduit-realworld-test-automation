import { Question } from '@serenity-js/core';
import { LastResponse } from '@serenity-js/rest';

export const CommentApiResponse = {
  id: () =>
    Question.about('comment id', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.comment.id as number;
    }),

  content: () =>
    Question.about('comment content', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.comment.body as string;
    }),

  totalCount: () =>
    Question.about('comments total count', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.comments.length as number;
    }),
};
