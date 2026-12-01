# QA Assignment – SauceDemo and reqres.in

![Tests](https://github.com/chhaya3/QA-assignment/actions/workflows/tests.yml/badge.svg)

| Part | What | Where |
|---|---|---|
| 1 | Test plan and 31 manual test cases | `TestPlan.docx`, `TestCases.xlsx` |
| 2 | 5 bug reports | [Issues](https://github.com/chhaya3/QA-assignment/issues), [Project board](https://github.com/chhaya3/QA-assignment/projects), text in `bug_reports.md` |
| 3 | UI automation (Playwright) | `tests/*.spec.js` |
| 4 | API tests for https://reqres.in (Playwright) | `tests/api/reqres.spec.js` |
| Bonus | GitHub Actions runs everything on every push | `.github/workflows/tests.yml` |

## How to run

Requirements: Node.js 18 or newer.

```bash
npm install
npm test
```

`npm install` also downloads the Chromium browser. Open the HTML report afterwards with `npm run report`.

### reqres.in API key

reqres.in now needs a free API key. Create one at https://app.reqres.in, then set it before running:

```powershell
# Windows PowerShell
$env:REQRES_API_KEY="your_key_here"
npm test
```
```bash
# macOS / Linux
REQRES_API_KEY=your_key_here npm test
```

In GitHub Actions the key is read from the repository secret `REQRES_API_KEY`
(Settings → Secrets and variables → Actions).

Run only one part:
```bash
npx playwright test tests/login.spec.js      # UI login tests
npx playwright test tests/api                # API tests
```

## Part 3 – UI tests (https://www.saucedemo.com)

**`tests/login.spec.js`**
| Test | Covers |
|---|---|
| TC-01 | Valid login opens Products page with 6 items |
| TC-02 | Wrong password shows error |
| TC-03 | Wrong username shows error |
| TC-04 | Empty username and password shows "Username is required" |
| TC-05 | Empty password shows "Password is required" |
| TC-06 | locked_out_user is blocked |
| TC-07 | Password field is masked |
| TC-09 | Username is case sensitive |
| TC-10 | Logout returns to login page |

**`tests/products-cart.spec.js`**
| Test | Covers |
|---|---|
| TC-13 | All four sort options |
| TC-14 | Add to cart updates badge and button |
| TC-15 | Cart shows correct name, price, quantity |
| TC-16 | Remove from cart |
| TC-17 | Continue Shopping returns to Products |

**`tests/checkout.spec.js`**
| Test | Covers |
|---|---|
| TC-19..24 | Full order flow, item total / tax / total, confirmation, cart emptied |
| TC-26 | Empty First Name error |
| TC-28 | Missing postal code error |
| Special characters | `<script>`, quotes and symbols in form fields do not crash the app |

**`tests/known-bugs.spec.js`** – one test per bug found (BUG-01 to BUG-05). Each asserts the *correct* behaviour and is marked `test.fail()`, so the suite stays green while the bug exists. When a bug gets fixed its test starts passing, Playwright reports it, and the marker can be removed.

## Part 4 – API tests (https://reqres.in)

Every test asserts the status code **and** the response body (fields, types, values).

| Test | Request | Checks |
|---|---|---|
| List users | `GET /api/users?page=2` | 200, JSON, page/per_page/total, 6 users each with id, email, first_name, last_name, avatar |
| Single user | `GET /api/users/2` | 200, id, email, name, avatar |
| Create user | `POST /api/users` | 201, name and job echoed, id is a string, valid createdAt |
| Update user | `PUT /api/users/2` | 200, updated fields, valid updatedAt |
| Delete user | `DELETE /api/users/2` | 204 and empty body |
| Login success | `POST /api/login` | 200, token is a non-empty string |
| Login, no password | `POST /api/login` | 400, `error: "Missing password"`, no token |
| Register, no password | `POST /api/register` | 400, `error: "Missing password"`, no id |
| Register, empty body | `POST /api/register` | 400, error message present |
| User not found | `GET /api/users/23` | 404, empty object |
| Resource not found | `GET /api/unknown/23` | 404, empty object |

## Structure
```
tests/helpers.js            shared UI helpers
tests/*.spec.js             UI tests
tests/api/reqres.spec.js    API tests
playwright.config.js        base URL, browser, reporters
.github/workflows/tests.yml CI workflow
```
