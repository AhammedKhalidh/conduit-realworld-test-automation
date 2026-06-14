# Frontend Route and Selector Map

Base URL: http://localhost:3000

## Routes

- /: home
- /login: login form
- /register: signup form
- /settings: protected settings page
- /editor: create article (protected)
- /editor/:slug: edit article (protected)
- /article/:slug: article detail and comments
- /@username: profile
- /@username/favorites: profile favorites tab

## Stable Selectors

Register:
- input[placeholder="Your Name"]
- input[placeholder="Email"]
- input[placeholder="Password"]
- button.btn-primary

Login:
- input[placeholder="Email"]
- input[placeholder="Password"]
- button.btn-primary

Article editor:
- input[placeholder="Article Title"]
- input[placeholder="What's this article about?"]
- textarea[placeholder="Write your article (in markdown)"]
- input[placeholder="Enter tags"]
- button[type="submit"]

Comments:
- textarea[placeholder="Write a comment..."]
- button.btn-sm.btn-primary

Navbar/auth state:
- a[href="/editor"] exists when authenticated
- a[href="/login"] and a[href="/register"] exist when unauthenticated

## Assertion Guidance

- Prefer visible state assertions over timing assertions.
- Verify post-login state by navbar links and username visibility.
- Avoid brittle nth-child selectors unless no semantic selector exists.
