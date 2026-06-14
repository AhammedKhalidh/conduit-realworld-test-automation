import { By, PageElement } from '@serenity-js/web';

// On authenticated home, the feed toggler renders a "Your Feed" button.
export const HomeFeedDisplays = {
  yourFeedButton: () =>
    PageElement.located(By.xpath('//div[contains(@class,"feed-toggle")]//button[contains(normalize-space(.),"Your Feed")]'))
      .describedAs('Your Feed button'),
};
