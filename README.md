# QA Assignment – SauceDemo

Target site: https://www.saucedemo.com/

## Contents

| Part | What | Where |
|---|---|---|
| 1 | Test plan and 31 manual test cases | `docs/` (`TestCases.xlsx`, test plan) |
| 2 | Bug reports (5 bugs) | [GitHub Issues](../../issues) and the [Project board](../../projects) |
| 3 | UI automation with Playwright | `tests/` |
| 4 | API tests (reqres.in) | _coming soon_ |

## Part 3 – UI automation (Playwright)

### Requirements
- Node.js 18 or newer

### Run
```bash
npm install
npm test
```
`npm install` also downloads the Chromium browser automatically. After a run, open the HTML report with `npm run report`.

### What each test covers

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
| TC-13 | All four sort options (A-Z, Z-A, price low-high, high-low) |
| TC-14 | Add to cart updates badge and button |
| TC-15 | Cart shows correct name, price and quantity |
| TC-16 | Remove from cart |
| TC-17 | Continue Shopping returns to Products |

**`tests/checkout.spec.js`**
| Test | Covers |
|---|---|
| TC-19..24 | Full order flow, item total / tax / total values, confirmation message, cart empty afterwards |
| TC-26 | Empty First Name error |
| TC-28 | Missing postal code error |
| Special characters | `<script>`, quotes and symbols in form fields do not crash the app |

**`tests/known-bugs.spec.js`** – one test per bug found (BUG-01 to BUG-05). Each asserts the *correct* behaviour and is marked with `test.fail()`, so the suite stays green while the bug exists. When a bug is fixed, its test starts passing and Playwright reports it, so the marker can be removed.

### Structure
```
tests/helpers.js          shared login / sort helpers
tests/*.spec.js           test files
playwright.config.js      base URL, browser, reporters
```
