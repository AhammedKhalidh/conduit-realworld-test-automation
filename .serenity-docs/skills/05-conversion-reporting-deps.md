# Conversion, Reporting, and Dependencies

## Playwright raw script conversion

Map raw actions to Screenplay interactions:

- page.goto(url) -> Navigate.to(url)
- page.click(selector) -> Click.on(PageElement.located(By.css(selector)))
- page.fill(selector, value) -> Enter.theValue(value).into(...)
- response.status() -> LastResponse.status()
- response.json() -> LastResponse.body<T>()

Wrap converted steps in Task.where(...).

## Reporting

Use Serenity BDD reporter and artifact archiver in crew configuration.

Jasmine bootstrap requirements in this project:

- jasmine-bootstrap.js loads ts-node/register and tsconfig-paths/register
- jasmine-bootstrap.js registers @serenity-js/jasmine reporter programmatically
- jasmine-bootstrap.js applies crew from serenity.conf.ts via configure({ crew })

Without this bootstrap wiring, `serenity-bdd run` can show 0 tests executed even when Jasmine ran specs.

Commands:

```bash
npx tsc --noEmit
npx jasmine --config=jasmine.json
npx serenity-bdd run
```

## Dependencies

Use Serenity/JS 3.43.3 family with Jasmine 5.13+.

If web tests fail with:

`browserType.launch: Executable doesn't exist`

install Playwright browser binaries from `serenity-tests`:

```bash
npx playwright install chromium
```

or install all browsers:

```bash
npx playwright install
```
