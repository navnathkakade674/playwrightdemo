# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM.spec.ts >> Verify/group of login functionality >> login with invalid username & password
- Location: tests\OrangeHRM.spec.ts:48:1

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { LoginPage} from '../pages/LoginPage'
  3  | import { DashboardPage } from '../pages/DashboardPage';
  4  | import { readTestData } from '../utilities/testDataReader';
  5  | 
  6  | type LoginCredentials = {
  7  |   username: string;
  8  |   password: string;
  9  |   invalidusername:string;
  10 |   invalidpassword:string;
  11 | };
  12 | 
  13 | const credentials = readTestData<LoginCredentials>('loginCredentials.json');
  14 | 
  15 | test.beforeEach("open the url",async ({page})=>
  16 | {
  17 |   const url="https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
> 18 |   await page.goto(url);
     |              ^ Error: page.goto: Target page, context or browser has been closed
  19 | });
  20 | 
  21 | test.describe("Verify/group of login functionality",async()=>{
  22 | 
  23 | test("login with valid user",async({page})=>
  24 | {
  25 |  const loginPage=new LoginPage(page);
  26 |  const dashboardPage=new DashboardPage(page);
  27 |  await loginPage.userlogin(credentials.username, credentials.password);
  28 |  await expect(dashboardPage.image).toBeVisible();
  29 |   
  30 | });
  31 | 
  32 | test("login with invalid username",async({page})=>
  33 | {
  34 |  const loginPage=new LoginPage(page);
  35 |  await loginPage.userlogin(credentials.invalidusername, credentials.password);
  36 |  await expect(loginPage.invalidcredsmg).toHaveText('Invalid credentials');
  37 |   
  38 | });
  39 | 
  40 | test("login with invalid password",async({page})=>
  41 | {
  42 |  const loginPage=new LoginPage(page);
  43 |  await loginPage.userlogin(credentials.username, credentials.invalidpassword);
  44 |  await expect(loginPage.invalidcredsmg).toHaveText('Invalid credentials');
  45 |   
  46 | });
  47 | 
  48 | test("login with invalid username & password",async({page})=>
  49 | {
  50 |  const loginPage=new LoginPage(page);
  51 |  await loginPage.userlogin(credentials.invalidusername, credentials.invalidpassword);
  52 |  await expect(loginPage.invalidcredsmg).toHaveText('Invalid credentials');
  53 | });
  54 | 
  55 | });
  56 | 
```