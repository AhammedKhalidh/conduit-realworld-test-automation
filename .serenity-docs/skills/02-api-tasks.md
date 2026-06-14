# API Task Skills

## Required API task set

- RegisterViaApi: POST /api/users
- LoginViaApi: POST /api/users/login and store token in notes()
- CreateArticleViaApi: POST /api/articles and store slug
- DeleteArticleViaApi: DELETE /api/articles/:slug
- PostCommentViaApi: POST /api/articles/:slug/comments
- FavoriteArticleViaApi: POST/DELETE favorite endpoint
- FollowUserViaApi: POST/DELETE follow endpoint

## Task design rules

- Expose static factory methods (as/withData/withSlug)
- Use Task.where with business-readable labels
- Keep transport creation out of tasks
- Use notes() for runtime values (token, slug, ids)
