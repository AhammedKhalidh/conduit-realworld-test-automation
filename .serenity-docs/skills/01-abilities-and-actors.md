# Abilities and Actors

## API ability

- Use CallAnApi from @serenity-js/rest
- Prefer axios client with baseURL http://localhost:3001
- Auth header format: Authorization: Token <value>

## Browser ability

- Use BrowseTheWebWithPlaywright from @serenity-js/playwright
- Launch chromium in headless mode for CI reliability

## Actors seating

- Cast prepares actors with:
  - CallAnApi ability
  - TakeNotes.usingAnEmptyNotepad()
- Add browser ability only for web scenarios
