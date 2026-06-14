# Implementation and Test Scope Summary

This is a short summary of implementation choices, current test scope, known gaps, and next steps.


## 1) Which implementation I chose and why

I chose the full-stack Conduit RealWorld project:
- https://github.com/TonyMckes/conduit-realworld-example-app

Reason:
- Architecture is straightforward and easy to build and automate.

System shape:
- Frontend: React
- Backend API: Node + Express
- Database: SQLite via Sequelize

Testing stack choice:
- Serenity/JS framework was chosen because it has built-in reporting and supports a unified approach for API and UI automation.
- TypeScript was chosen because it aligns with the project ecosystem and keeps app and test packages compatible for CI/CD setup.

## 2) What I tested vs what I deliberately left out

### A) What is currently tested

API coverage (high-level):
- Authentication:
  - Register success
  - Duplicate registration rejection
  - Login success
  - Wrong password rejection
  - Current-user endpoint auth checks
- Articles:
  - Create, read, update, delete flow
  - Unauthenticated create blocked
  - Non-owner update/delete blocked
- Comments:
  - Add and delete own comment
  - Unauthenticated comment add blocked
  - Non-owner delete blocked
- Social:
  - Favorite/unfavorite flow and idempotency
  - Unauthenticated favorite blocked
  - Follow/unfollow profile
  - Unauthenticated follow blocked

Web coverage (high-level):
- Register, login, logout navigation
- Login negative path (invalid credentials)
- Publish article and verify detail page content
- Add comment and delete same comment
- Follow/unfollow author
- Favorite/unfavorite article

### B) What is deliberately left out (for now)

- Multi-environment test execution is not configured in Serenity config yet.
- Cross browser testing is not configured
- Feed/filter/search style journeys are not covered deeply (global feed variants, tag filters, pagination edge behavior).
- Settings page update flows are not covered.
- User profile page variants and article list filtering by profile are not covered.
- Rich validation matrix for article editor inputs is not fully covered.

### C) Negative scenarios still left to add

API negatives still pending:
- Empty/malformed request body combinations across article/comment endpoints
- Boundary length checks for title/description/body/comment
- Invalid slug/comment id format handling
- Token format corruption and expired token handling matrix

Web negatives still pending:
- Empty field validation and inline error message assertions for each auth/article form field
- Unauthorized navigation guard checks for protected routes
- Session-expiry behavior and recovery UX
- Multi-comment ordering and delete-target robustness under mixed comment lists

## 3) Bugs found (current note)

*Scenario: rejects deleting a comment when the article slug does not match the comment article (known defect)*

This scenario can be run as part of test by changing xit block to it block

- Comment deletion flow uses comment id but does not validate slug-to-comment relationship before delete.
- Impact: A request path with a mismatched article slug may still delete a comment if the id is valid and owned.
- Recommendation: Validate that comment.articleId matches the article resolved from slug before allowing deletion.


Exploratory testing notes:
- TODO: exploratory testing to find and log more bugs.
- I will continue reporting functional issues from manual exploratory passes.

## 4) What I would do with more time

1. Configure environment variables and Serenity runtime for multi-environment execution.
2. Add a self-healing locator strategy for resilient UI selector maintenance.
3. Add unit and component-level testing alongside end-to-end and API flows.
4. Expand test coverage across remaining high-value features and deeper negative scenarios.
5. More exploratory testing

