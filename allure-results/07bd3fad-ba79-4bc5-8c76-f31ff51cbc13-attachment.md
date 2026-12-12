# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM.spec.ts >> login with valid user
- Location: tests\OrangeHRM.spec.ts:11:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('input[name=\'username\']')

```

# Test source

```ts
  1  | import {Page, Locator} from '@playwright/test'
  2  | 
  3  |  export class LoginPage{
  4  |     // make locator as readonly
  5  |     readonly usernametextbox:Locator;
  6  |     readonly passwordtextbox:Locator;
  7  |     readonly loginbt:Locator;
  8  |     readonly forgotpassbt:Locator;
  9  | 
  10 |     // assign the locator value by using constructor
  11 |     constructor(page:Page)
  12 |     {
  13 |      this.usernametextbox=page.locator("input[name='username']");
  14 |      this.passwordtextbox=page.locator("input[name='password']");
  15 |      this.loginbt=page.locator("button[type='submit']");
  16 |      this.forgotpassbt=page.getByText("Forgot your password?");
  17 |     }
  18 | 
  19 |     // create the actions/methods
  20 | 
  21 |     async userlogin(username:string, password:string):Promise<void>
  22 |     {
> 23 |         await this.usernametextbox.fill(username);
     |                                    ^ Error: locator.fill: Target page, context or browser has been closed
  24 |         await this.passwordtextbox.fill(username);
  25 |         await this.loginbt.click();
  26 |     }
  27 | 
  28 |     async forgotpasswordValidation():Promise<void>
  29 |     {
  30 |       await this.forgotpassbt.click();
  31 |     }
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 | }
  38 | 
  39 | 
```