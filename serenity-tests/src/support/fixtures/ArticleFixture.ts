export interface ArticleFixtureData {
  title: string;
  description: string;
  body: string;
  tagList: string[];
}

export class ArticleFixture {
  private data: ArticleFixtureData = {
    title: 'Default Title',
    description: 'Default description',
    body: 'Default body',
    tagList: [],
  };

  withTitle(title: string): this {
    this.data.title = title;
    return this;
  }

  withDescription(description: string): this {
    this.data.description = description;
    return this;
  }

  withBody(body: string): this {
    this.data.body = body;
    return this;
  }

  withTags(...tags: string[]): this {
    this.data.tagList = tags;
    return this;
  }

  build(): ArticleFixtureData {
    return { ...this.data };
  }

  static builder(): ArticleFixture {
    return new ArticleFixture();
  }
}
