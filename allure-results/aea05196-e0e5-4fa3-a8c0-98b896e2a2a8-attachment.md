# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM.spec.ts >> login with valid user
- Location: tests\OrangeHRM.spec.ts:11:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected: "/dashboard/"
Received: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    9 × locator resolved to <html>…</html>
      - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  - Test timeout of 30000ms exceeded.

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