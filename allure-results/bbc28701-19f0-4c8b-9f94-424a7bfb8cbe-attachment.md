# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM.spec.ts >> login with valid user
- Location: tests\OrangeHRM.spec.ts:12:1

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { LoginPage} from '../pages/LoginPage'
  3  | import { DashboardPage } from '../pages/DashboardPage';
  4  | 
  5  | test.beforeEach("open the url",async ({page})=>
  6  | {
  7  |   const url="https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
> 8  |   await page.goto(url);
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  9  | });
  10 | 
  11 | 
  12 | test("login with valid user",async({page})=>
  13 | {
  14 |  const loginPage=new LoginPage(page);
  15 |  const dashboardPage=new DashboardPage(page);
  16 |  await loginPage.userlogin('Admin','admin123');
  17 |  await expect(dashboardPage.Dashboard).toHaveText('Dashboard');
  18 |   
  19 | } );
  20 | 
```