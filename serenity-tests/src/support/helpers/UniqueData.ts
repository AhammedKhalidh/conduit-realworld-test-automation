import { ArticleFixture } from '@support/fixtures/ArticleFixture';

export class UniqueData {
  static suffix(): string {
    return Date.now().toString().slice(-6);
  }

  static user(base = 'testuser') {
    const suffix = this.suffix();
    return {
      username: `${base}${suffix}`,
      email: `${base}${suffix}@example.com`,
      password: 'Test@1234',
    };
  }

  static article(base = 'Test Article') {
    const suffix = this.suffix();
    return ArticleFixture.builder()
      .withTitle(`${base} ${suffix}`)
      .withDescription(`Description ${suffix}`)
      .withBody(`Body content ${suffix}`)
      .withTags('serenity', 'test')
      .build();
  }
}
