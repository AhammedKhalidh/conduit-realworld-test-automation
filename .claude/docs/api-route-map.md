# API Route Map (Conduit Backend)

Base URL: http://localhost:3001

## Auth

- POST /api/users: register
- POST /api/users/login: login
- GET /api/user: current user (auth)
- PUT /api/user: update user (auth)

Behavior notes:
- Required auth format: Authorization: Token <jwt>
- Missing required field: 422
- Duplicate email/username: 422
- Wrong login credentials: typically 422 in this app

## Articles

- GET /api/articles (optional auth): supports author, tag, favorited, limit, offset
- POST /api/articles (auth): create article
- GET /api/articles/feed (auth): followed users feed
- GET /api/articles/:slug (optional auth): fetch one article
- PUT /api/articles/:slug (auth, owner): update article
- DELETE /api/articles/:slug (auth, owner): delete article

Behavior notes:
- Slug comes from slugify(title)
- Duplicate title can produce 422
- Updating title can change slug
- Tags shorter than 3 chars are ignored

## Comments

- GET /api/articles/:slug/comments (optional auth)
- POST /api/articles/:slug/comments (auth)
- DELETE /api/articles/:slug/comments/:commentId (auth, comment owner)

Behavior notes:
- Deleting another user's comment: 403

## Favorites

- POST /api/articles/:slug/favorite (auth)
- DELETE /api/articles/:slug/favorite (auth)

Expected state:
- favorited true/false toggles
- favoritesCount increments/decrements idempotently

## Profiles

- GET /api/profiles/:username (optional auth)
- POST /api/profiles/:username/follow (auth)
- DELETE /api/profiles/:username/follow (auth)

## Tags

- GET /api/tags
