# Project Fixes: Changes, Reasons and Outcomes

This document records the fixes applied to the PlaywrightWithTypescript project, why each was needed, and what the project can do now. The `Archives/` folder was intentionally left untouched.

## Summary of what was achieved

| Before                                                                            | After                                                                 |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `SECRET_KEY` and other env values were never loaded, so `CommonUtil` always threw | Env files are loaded automatically per environment (`dev` / `demo`)   |
| HTML report opened with `open: 'always'`, which hangs CI                          | Report opens only on failure locally and never on CI                  |
| Test had no assertion and hardcoded URL and credentials                           | Test reads config from env and asserts the dashboard is reached       |
| Wrong/unused dependency (`cross`), empty `scripts`                                | Clean dependencies and ready-to-use npm scripts                       |
| Env files not ignored by git, no example file                                     | Secrets ignored, `.env.example` documents required variables          |
| No `tsconfig.json`, no type checking                                              | Strict TypeScript config; `tsc --noEmit` passes with zero errors      |
| CI had no way to receive `SECRET_KEY`                                             | CI passes `SECRET_KEY` from GitHub secrets and selects the `demo` env |

## Changes by file

### `package.json`

- **Removed** the `cross` dependency. **Why:** it is an unrelated package, almost certainly a typo for `cross-env`.
- **Moved** `cross-env` to `devDependencies`. **Why:** it is only a build/test tool.
- **Added** `dotenv` and `typescript` as dev dependencies. **Why:** `dotenv` loads the env files; `typescript` enables `tsc` type checking.
- **Added scripts** `test`, `test:dev`, `test:demo`. **Why:** the scripts section was empty; `cross-env` sets `ENV` in a way that works on Windows and Linux.

### `playwright.config.ts`

- **Loads `env-files/.env.<ENV>`** (defaults to `dev`) with `dotenv`. **Why:** nothing loaded the env files, so `SECRET_KEY`, `BASE_URL` and credentials were never available. Variables already set in the shell or CI take precedence.
- **`baseURL: process.env.BASE_URL`**. **Why:** removes hardcoded URLs from page objects and lets one test run against several environments.
- **Reporter `open` set to `process.env.CI ? 'never' : 'on-failure'`**. **Why:** `'always'` starts a report server that blocks the CI job until timeout.
- **`fullyParallel: true`**. **Why:** three browser projects ran slowly in serial; tests are independent.
- **Removed** `/// <reference types="node" />` and the duplicate commented `dotenv` import. **Why:** `@types/node` is installed, so they were noise.

### `env-files/.env.dev`, `.env.demo`

- **Fixed** the `PASSWORDD` typo to `PASSWORD` and tidied the quoting and spacing. **Why:** the misspelled key would never match `process.env.PASSWORD`.

### `env-files/.env.example` (new)

- Lists every variable the project needs (`BASE_URL`, `USER_NAME`, `PASSWORD`, `SECRET_KEY`) with placeholder values. **Why:** new team members can see what to configure without seeing real secrets.

### `.gitignore`

- **Added** `.env`, `env-files/.env.*`, and an exception for `.env.example`. **Why:** prevents real credentials and `SECRET_KEY` from being committed.

### `tsconfig.json` (new)

- Strict mode, CommonJS modules, Node types, and includes `tests`, `pages`, `fixtures`, `utils` and the config. **Why:** gives editors and `tsc` proper checking. `moduleResolution` is omitted because TypeScript 7 removed the `node` option.

### `.github/workflows/playwright.yml`

- **Added** `ENV: demo` and `SECRET_KEY: ${{ secrets.SECRET_KEY }}` to the test step. **Why:** CI needs to know which env file to use and must supply the secret that `CommonUtil` requires.

### `utils/commonutils.ts` renamed to `utils/CommonUtil.ts`

- **Renamed** to match the class name and the `LoginPage.ts` convention.
- **Removed** `console.log(encryptedData)`. **Why:** it printed encrypted output into test logs.
- **Removed** the commented-out `?? this.secretKey` line. **Why:** dead code that would have silently left the key undefined.
- **`decryptData` now throws** on an empty result. **Why:** a wrong key or corrupt input previously returned `''` silently, which surfaced later as confusing empty values.

### `fixtures/common-fixture.ts`

- **Added** the missing `await` on `use(new CommonUtil())`. **Why:** without it, fixture teardown can run before the test finishes.
- **Updated** the import to `CommonUtil` and renamed the type to `CommonFixtureType`.

### `pages/LoginPage.ts`

- **`goto` uses a relative path** (`/web/index.php/auth/login`). **Why:** the host now comes from `baseURL`, so the page object works for any environment.

### `tests/temp-test.spec.ts` renamed to `tests/login.spec.ts`

- **Removed** the invalid `import commonUtils from "../fixtures/common-fixture"`. **Why:** that file has no default export, and the import was unused. It only worked because Playwright does not type-check.
- **Reads** `USER_NAME` and `PASSWORD` from env and fails with a clear message if they are missing. **Why:** removes hardcoded credentials.
- **Added** `await expect(page).toHaveURL(/dashboard/)`. **Why:** the test previously passed even when login failed.
- **Renamed** from `temp-test`. **Why:** it is a real test, not a temporary one.

## Verification performed

- `npx tsc --noEmit` completes with exit code 0.
- `npx playwright test --list --project=chromium` lists `login.spec.ts` and reports that the `.env.dev` variables were injected.
- The browser tests themselves were **not** run, so the login flow is untested.

## Follow-up actions

1. **Add the GitHub secret** `SECRET_KEY` (Settings, then Secrets and variables, then Actions). Without it, CI fails as soon as `CommonUtil` is used.
2. **Check `.env.dev`.** `BASE_URL` points to `opensource-dev.orangehrmlive.com`, which may not exist. Use `npm run test:demo` if it does not.
3. **Decide on password storage.** The env files still contain plaintext passwords. `CommonUtil` could store them encrypted and decrypt at runtime.
4. **Run `git init`.** This folder is not a git repository, so the `.gitignore` rules take effect only after that.
5. **`Archives/` still has broken specs** (undeclared `page`, an impossible title assertion, an empty test). They are not run because `testDir` is `./tests`, but they should be fixed or deleted before being moved into `tests/`.

## How to run

```powershell
npm run test:demo   # uses env-files/.env.demo
npm run test:dev    # uses env-files/.env.dev
npm test            # defaults to the dev env
```
