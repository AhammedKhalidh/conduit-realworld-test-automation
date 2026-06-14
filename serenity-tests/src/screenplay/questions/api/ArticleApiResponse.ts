import { Question } from '@serenity-js/core';
import { LastResponse } from '@serenity-js/rest';

export const ArticleApiResponse = {
  slug: () =>
    Question.about('articleSlug', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.article.slug as string;
    }),

  title: () =>
    Question.about('articleTitle', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.article.title as string;
    }),

  favorited: () =>
    Question.about('articleFavorited', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.article.favorited as boolean;
    }),

  favoritesCount: () =>
    Question.about('articleFavoritesCount', async actor => {
      const body = await actor.answer(LastResponse.body<any>());
      return body.article.favoritesCount as number;
    }),
};
