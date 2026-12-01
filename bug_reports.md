# Bug Reports – SauceDemo (https://www.saucedemo.com/)

Environment for all bugs: Windows, Google Chrome. Password for all users: `secret_sauce`.
Each section below = one GitHub Issue. Copy the title into the issue title and the body into the description, then drag & drop the screenshot into the body.

---

## BUG-01

**Issue title:** `BUG-01: Same product image shown for multiple products (problem_user)`

**Issue body:**
```
**Severity:** Medium
**Priority:** High
**Module:** Product Listing
**Test User:** problem_user
**Related Test Case:** TC-11

### Steps to Reproduce
1. Open https://www.saucedemo.com/
2. Login with problem_user / secret_sauce
3. Observe the product images on the Products page
4. Click on different products

### Expected Result
Each product shows its own correct image matching its name.

### Actual Result
The same dog image is displayed for multiple products, although names, descriptions and prices are different.

### Screenshot
(drag & drop screenshot here)
```

---

## BUG-02

**Issue title:** `BUG-02: Product sorting does not work (problem_user)`

**Issue body:**
```
**Severity:** Medium
**Priority:** High
**Module:** Product Listing – Sorting
**Test User:** problem_user
**Related Test Cases:** TC-12, TC-13

### Steps to Reproduce
1. Open https://www.saucedemo.com/
2. Login with problem_user / secret_sauce
3. Click the sort dropdown (top-right)
4. Select Name (Z to A), then Price (low to high), then Price (high to low)
5. Observe the product order

### Expected Result
Products are re-ordered according to the selected sort option.

### Actual Result
The product order does not change according to the selected option, for any of the sort options.

### Screenshot
(drag & drop screenshot here)
```

---

## BUG-03

**Issue title:** `BUG-03: Last Name field does not accept input on checkout (problem_user)`

**Issue body:**
```
**Severity:** High
**Priority:** High
**Module:** Checkout – Your Information
**Test User:** problem_user
**Related Test Case:** TC-25

### Steps to Reproduce
1. Open https://www.saucedemo.com/
2. Login with problem_user / secret_sauce
3. Add any product to the cart, open the cart and click Checkout
4. Enter First Name and Zip/Postal Code
5. Try to type in the Last Name field
6. Click Continue

### Expected Result
Last Name accepts typed text and the user reaches the Checkout: Overview page.

### Actual Result
Nothing is entered in the Last Name field. Clicking Continue shows "Error: Last Name is required", so checkout is blocked.

### Screenshot / Video
(drag & drop screenshot and mp4 here)
```

---

## BUG-04

**Issue title:** `BUG-04: Login is very slow for performance_glitch_user`

**Issue body:**
```
**Severity:** Medium
**Priority:** Medium
**Module:** Login
**Test User:** performance_glitch_user
**Related Test Case:** TC-26

### Steps to Reproduce
1. Open https://www.saucedemo.com/
2. Enter performance_glitch_user / secret_sauce
3. Click Login once and measure the time until the Products page opens

### Expected Result
Products page opens in under 2 seconds.

### Actual Result
Login takes several seconds (measured: ___ seconds) before the Products page appears. Fill in your measured time.

### Screenshot
(drag & drop screenshot here)
```

---

## BUG-05

**Issue title:** `BUG-05: Checkout is allowed with an empty cart`

**Issue body:**
```
**Severity:** Medium
**Priority:** Medium
**Module:** Cart / Checkout
**Test User:** standard_user
**Related Test Case:** TC-29

### Steps to Reproduce
1. Open https://www.saucedemo.com/
2. Login with standard_user / secret_sauce
3. Do not add any product (cart is empty)
4. Click the cart icon
5. Click Checkout

### Expected Result
User is blocked from checking out (Checkout disabled or an error such as "Your cart is empty").

### Actual Result
The application allows the user to proceed to the Checkout Information page with an empty cart.

### Screenshot
(drag & drop screenshot here)
```
