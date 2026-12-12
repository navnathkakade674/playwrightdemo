# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM.spec.ts >> login with valid user
- Location: tests\OrangeHRM.spec.ts:11:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "/dashboard/"
Received: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
Timeout:  10000ms

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    - waiting for "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    15 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"

```

```yaml
- img "company-branding"
- heading "Login" [level=5]
- alert:
  - text: 
  - paragraph: Invalid credentials
- paragraph: "Username : Admin"
- paragraph: "Password : admin123"
- text:  Username
- textbox "Username"
- text:  Password
- textbox "Password"
- button "Login"
- paragraph: Forgot your password?
- link:
  - /url: https://www.linkedin.com/company/orangehrm/mycompany/
- link:
  - /url: https://www.facebook.com/OrangeHRM/
- link:
  - /url: https://twitter.com/orangehrm?lang=en
- link:
  - /url: https://www.youtube.com/c/OrangeHRMInc
- paragraph: OrangeHRM OS 5.9
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- img "orangehrm-logo"
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { LoginPage} from '../pages/LoginPage'
  3  | 
  4  | test.beforeEach("open the url",async ({page})=>
  5  | {
  6  |   const url="https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
  7  |   await page.goto(url);
  8  | });
  9  | 
  10 | 
  11 | test("login with valid user",async({page})=>
  12 | {
  13 |  const loginPage=new LoginPage(page);
  14 |  await loginPage.userlogin('Admin','admin123');
> 15 |  await expect(page).toHaveURL('/dashboard/');
     |                     ^ Error: expect(page).toHaveURL(expected) failed
  16 |   
  17 | } );
  18 | 
```