# Login Application Test Plan

## Application Overview

Validate the login form at https://practice.expandtesting.com/login using isolated, unauthenticated browser sessions. Cover valid credentials, invalid username, invalid password, empty username, empty password, and logout. The practice page publishes the test-only credentials username `practice` and password `SuperSecretPassword!`; no real credentials are involved. The seed test tests/seed.spec.ts opens /login and verifies the username, password, and Login controls are visible. Live exploration confirmed successful login redirects to /secure and shows “You logged into a secure area!”, logout returns to /login and shows “You logged out of the secure area!”, and invalid/empty values remain on /login. Observed discrepancy: an incorrect username with the correct password produced “Your password is invalid!”, although the page's embedded example says “Invalid username.”

## Test Scenarios

### 1. Login and logout flows

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid login with published practice credentials

**File:** `tests/login/valid-login.spec.ts`

**Steps:**
  1. Precondition: Start from a fresh, unauthenticated browser context. Use the seed setup to open https://practice.expandtesting.com/login and verify the Username, Password, and Login controls are visible.
    - expect: The login page is open at /login and the login form controls are visible.
  2. Enter `practice` in Username and `SuperSecretPassword!` in Password.
    - expect: The Username and Password fields contain the published practice credentials.
  3. Click Login.
    - expect: The browser redirects to /secure.
    - expect: A visible success alert reads “You logged into a secure area!”.
    - expect: The secure-area page greets the user with “Hi, practice!” and provides a Logout link.

#### 1.2. Reject an invalid username

**File:** `tests/login/invalid-username.spec.ts`

**Steps:**
  1. Precondition: Start from a fresh, unauthenticated browser context on /login with the login form visible.
    - expect: The browser is on /login and both credential fields are empty.
  2. Enter `wrongUser` in Username and the valid password `SuperSecretPassword!` in Password.
    - expect: The submitted username is invalid and the password matches the published practice password.
  3. Click Login.
    - expect: The browser remains on /login and does not enter /secure.
    - expect: An error alert is displayed. Live exploration showed “Your password is invalid!” for this input; the page's embedded test-case text instead says “Invalid username.” Confirm which message is the intended contract before using an exact-message assertion.

#### 1.3. Reject an invalid password

**File:** `tests/login/invalid-password.spec.ts`

**Steps:**
  1. Precondition: Start from a fresh, unauthenticated browser context on /login with the login form visible.
    - expect: The browser is on /login and both credential fields are empty.
  2. Enter the valid username `practice` and an incorrect password such as `WrongPassword`.
    - expect: The Username field contains the valid practice username and the Password field contains an incorrect value.
  3. Click Login.
    - expect: The browser remains on /login and does not enter /secure.
    - expect: A visible error alert reads “Your password is invalid!”.

#### 1.4. Reject an empty username

**File:** `tests/login/empty-username.spec.ts`

**Steps:**
  1. Precondition: Start from a fresh, unauthenticated browser context on /login with the login form visible.
    - expect: The browser is on /login and both credential fields are empty.
  2. Leave Username empty and enter `SuperSecretPassword!` in Password.
    - expect: Username remains empty and Password contains the valid practice password.
  3. Click Login.
    - expect: The browser remains on /login and does not enter /secure.
    - expect: A visible error alert reads “Your username is invalid!”.

#### 1.5. Reject an empty password

**File:** `tests/login/empty-password.spec.ts`

**Steps:**
  1. Precondition: Start from a fresh, unauthenticated browser context on /login with the login form visible.
    - expect: The browser is on /login and both credential fields are empty.
  2. Enter `practice` in Username and leave Password empty.
    - expect: Username contains the valid practice username and Password remains empty.
  3. Click Login.
    - expect: The browser remains on /login and does not enter /secure.
    - expect: A visible error alert reads “Your password is invalid!”.

#### 1.6. Logout from the secure area

**File:** `tests/login/logout.spec.ts`

**Steps:**
  1. Precondition: Start from a fresh, unauthenticated browser context on /login with the login form visible.
    - expect: The login page is open at /login.
  2. Enter the published practice credentials (`practice` / `SuperSecretPassword!`) and click Login.
    - expect: The browser redirects to /secure.
    - expect: The success alert “You logged into a secure area!” is visible and a Logout link is available.
  3. Click Logout.
    - expect: The browser returns to /login.
    - expect: A visible alert reads “You logged out of the secure area!”.
    - expect: The login form is available again, and the secure-area content is no longer shown.
