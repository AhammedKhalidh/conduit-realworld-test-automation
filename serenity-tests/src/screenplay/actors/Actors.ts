import { Actor, Cast, TakeNotes } from '@serenity-js/core';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { Browser } from '@playwright/test';
import { chromium } from '@playwright/test';
import { apiAbility } from '../abilities/ApiAbility';

// Names of actors that interact via the browser.
// All other actors receive CallAnApi ability only.
// API actors are role-qualified personas: 'Ava the author', 'Noah the reader', etc.
const WEB_ACTOR_NAMES = new Set(['Wendy', 'Rita', 'Paula', 'Cara']);

// Central Cast for the Conduit test suite.
// Specs call actorCalled('X') with no ability wiring; Cast handles the rest.
export class ConduitCast implements Cast {
  constructor(private readonly browser: Browser) {}

  prepare(actor: Actor): Actor {
    if (WEB_ACTOR_NAMES.has(actor.name)) {
      return actor.whoCan(
        BrowseTheWebWithPlaywright.using(this.browser),
        TakeNotes.usingAnEmptyNotepad()
      );
    }
    return actor.whoCan(
      apiAbility(),
      TakeNotes.usingAnEmptyNotepad()
    );
  }

  // Call this once before test run and pass the result to configure({ actors }).
  static async launch(): Promise<ConduitCast> {
    const browser = await chromium.launch({
      headless: process.env.HEADLESS !== 'false',
    });
    return new ConduitCast(browser);
  }
}
