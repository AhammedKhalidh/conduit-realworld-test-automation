import { Question } from '@serenity-js/core';
import { LastResponse } from '@serenity-js/rest';

export const ApiResponseStatus = {
  /** Generic status code — useful in tasks/helpers where there is no business context. */
  code: () =>
    Question.about('responseStatusCode', async actor =>
      actor.answer(LastResponse.status())
    ),

  /**
   * Business-labeled status check.
   * `ApiResponseStatus.is('article created', 201)` produces a Question described as
   * "article created (status 201)" that resolves to true when the last response has that code.
   *
   * Report line: "ensures that article created (status 201) does equal true"
   */
  is: (description: string, expectedCode: number) =>
    Question.about(`${description} (status ${expectedCode})`, async actor => {
      const actual = await actor.answer(LastResponse.status());
      return actual === expectedCode;
    }),
};
