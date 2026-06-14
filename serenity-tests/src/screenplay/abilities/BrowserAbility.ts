import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { chromium } from '@playwright/test';

export async function browserAbility() {
  const browser = await chromium.launch({ headless: true });
  return BrowseTheWebWithPlaywright.using(browser);
}
