import { registerAndAuthenticate, registerUser, createArticleAs } from '@support/helpers/ApiScenario';

export interface WebUserCredentials {
  username: string;
  email: string;
  password: string;
}

export interface CommentingScenario {
  articleSlug: string;
  commenter: WebUserCredentials;
}

export interface SocialScenario {
  articleSlug: string;
  reader: WebUserCredentials;
}

export async function prepareRegisteredWebUser(prefix: string): Promise<WebUserCredentials> {
  const { user } = await registerUser('Alex', prefix);
  return user;
}

export async function prepareCommentingScenario(): Promise<CommentingScenario> {
  const author = await registerAndAuthenticate('Sam the author', 'commenter');
  const article = await createArticleAs('Sam the author', author.token, 'Commentable');

  return {
    articleSlug: article.slug,
    commenter: author.user,
  };
}

export async function prepareSocialScenario(): Promise<SocialScenario> {
  const author = await registerAndAuthenticate('Sam the author', 'author');
  const article = await createArticleAs('Sam the author', author.token, 'Followable');
  const reader = await prepareRegisteredWebUser('reader');

  return {
    articleSlug: article.slug,
    reader,
  };
}
