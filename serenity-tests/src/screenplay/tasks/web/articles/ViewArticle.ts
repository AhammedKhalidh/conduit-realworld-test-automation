import { Task } from '@serenity-js/core';
import { Navigate } from '@serenity-js/web';

const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';

// Navigates the actor to the article detail page for the given slug.
// Keeps raw Navigate out of spec files so scenarios read as business goals.
export class ViewArticle {
  static at(slug: string): Task {
    return Task.where(`#actor views article ${ slug }`,
      Navigate.to(`${ frontendUrl }/#/article/${ slug }`)
    );
  }
}
