# Questions and Fixtures

## Questions

- Prefer LastResponse.status() and LastResponse.body<T>() for API checks
- Use web Questions for reusable UI facts (for example navbar username)

## Fixtures and unique data

- Use timestamp suffix based generators for user/article uniqueness
- Keep builder fixtures deterministic and fluent
- Never reuse hardcoded usernames/emails across test runs
