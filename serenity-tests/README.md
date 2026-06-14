# serenity-tests

Serenity/JS 3.43.3 + Jasmine test project scaffold for Conduit RealWorld.

## Quick start

1. Install dependencies

```bash
npm install
```

2. Run typecheck

```bash
npm run typecheck
```

3. Run API and web slices

```bash
npm run test:api:ci
npm run test:web:ci
```

4. Generate Serenity BDD report

```bash
npm run report
```

## Input from Claude Playwright recordings

Drop raw recordings in raw-recordings/ and convert them into Screenplay tasks under src/screenplay/tasks/web.

## Troubleshooting

### Error: Cannot find module tsconfig-paths/register

If Jasmine fails to resolve ts-node or tsconfig-paths from config requires, use the local bootstrap loader:

- jasmine-bootstrap.js
- jasmine.json, jasmine.api.json, and jasmine.web.json should require ./jasmine-bootstrap.js

This project already uses that setup.

### Error: ECONNREFUSED http://localhost:3001

This indicates the backend is not running while API tests execute.

Start backend in a separate terminal from repository root:

```powershell
npm run dev -w backend
```

Then run API tests from serenity-tests:

```powershell
npm run test:api
```

Generate Serenity report after tests:

```powershell
npm run report
```

### Error: browserType.launch: Executable doesn't exist

This means Playwright browser binaries are not installed on the machine yet.

From serenity-tests, install Chromium used by web tests:

```powershell
npx playwright install chromium
```

If you want all Playwright browsers:

```powershell
npx playwright install
```

Then run web tests again:

```powershell
npm run test:web:ci
```
