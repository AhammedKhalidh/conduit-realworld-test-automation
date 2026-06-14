# API Prompt Pack

## Auth spec

"Generate src/spec/api/auth.spec.ts using Serenity/JS + Jasmine. Cover register/login/current-user happy path plus duplicate/missing-field/unauthorized negatives. Use Ensure.that and LastResponse only."

## Articles/comments/favorites/follows

"Generate focused API specs for articles, comments, favorites/follows with ownership checks and boundary cases. Use notes() for token/slug/comment IDs and clean up created data."

## Boundary spec

"Generate src/spec/api/boundary.spec.ts with malformed token, missing auth header, non-existent slug/comment/profile, and validation edge cases."