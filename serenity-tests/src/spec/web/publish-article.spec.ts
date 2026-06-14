import { actorCalled } from '@serenity-js/core';
import { Ensure, includes } from '@serenity-js/assertions';
import { isVisible } from '@serenity-js/web';

import { Login } from '@screenplay/tasks/web/authentication/Login';
import { PublishArticle } from '@screenplay/tasks/web/articles/PublishArticle';
import { ArticlePage } from '@screenplay/questions/web/ArticlePage';
import { NavbarDisplays } from '@screenplay/questions/web/NavbarDisplays';
import { UniqueData } from '@support/helpers/UniqueData';
import { prepareRegisteredWebUser } from '@support/helpers/WebScenario';

describe('Publish Article Web Flow', () => {

  it('publishes an article and shows it on the article detail page', async () => {
    const user = await prepareRegisteredWebUser('publisher');
    const article = UniqueData.article('Published');

    await actorCalled('Paula').attemptsTo(
      Login.as({ email: user.email, password: user.password }),
      Ensure.that(NavbarDisplays.newArticleLink(), isVisible()),
      PublishArticle.withData({
        title: article.title,
        description: article.description,
        body: article.body,
        tags: 'serenity',
      }),
      Ensure.that(ArticlePage.articleBody(), includes(article.body)),
      Ensure.that(ArticlePage.primaryTag(), includes('serenity'))
    );
  });
});
