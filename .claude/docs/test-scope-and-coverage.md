# Test Scope and Coverage

## API Coverage Baseline

Auth:
- register happy path
- register duplicate and missing-field failures
- login happy path and invalid credentials
- current user with and without token

Articles:
- create, read, update, delete for owner
- forbidden operations for non-owner
- list behavior with query params and limit

Comments:
- post/list/delete
- forbidden delete for non-owner
- non-existent slug/comment handling

Favorites and follows:
- favorite/unfavorite toggling
- follow/unfollow profile behavior
- feed reflects follow state

Boundary:
- malformed or missing auth
- non-existent resources
- validation edge cases (whitespace, long title, short tags)

## Web E2E Coverage Baseline

- register and login flow
- publish article and validate detail page
- comment lifecycle (add/remove)
- follow/unfollow and feed changes
- favorite/unfavorite count changes
- protected route behavior (settings/editor)

## Quality Gates

- business-readable spec names and task labels (domain language, not implementation detail)
- deterministic setup/cleanup
- no hardcoded auth tokens
- all assertions in `Ensure.that(...)` inside spec files
- no `Wait.until(...)` in spec files; synchronisation belongs in Tasks
- no actor ability wiring in spec files; actors provided by Cast
- report generation succeeds
