# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM.spec.ts >> Verify/group of login functionality >> login with invalid password
- Location: tests\OrangeHRM.spec.ts:40:1

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Test source

```ts
  1  | import {Page, Locator} from '@playwright/test'
  2  | 
  3  |  export class LoginPage{
  4  |     // make locator as readonly
  5  |     readonly page:Page;
  6  |     readonly usernametextbox:Locator;
  7  |     readonly passwordtextbox:Locator;
  8  |     readonly loginbt:Locator;
  9  |     readonly forgotpassbt:Locator;
  10 |     readonly invalidcredsmg:Locator;
  11 | 
  12 |     // assign the locator value by using constructor
  13 |     constructor(page:Page)
  14 |     {
  15 |      this.page=page;
  16 |      this.usernametextbox=page.locator("input[name='username']");
  17 |      this.passwordtextbox=page.locator("input[name='password']");
  18 |      this.loginbt=page.locator("button[type='submit']");
  19 |      this.forgotpassbt=page.getByText("Forgot your password?");
  20 |      this.invalidcredsmg=page.getByText("Invalid credentials");
  21 |     }
  22 | 
  23 |     // create the actions/methods
  24 | 
  25 |     async userlogin(username:string, password:string):Promise<void>
  26 |     {
> 27 |         await this.usernametextbox.fill(username);
     |                                    ^ Error: locator.fill: value: expected string, got undefined
  28 |         await this.passwordtextbox.fill(password);
  29 |         await this.loginbt.click();
  30 |     }
  31 | 
  32 |     async forgotpasswordValidation():Promise<void>
  33 |     {
  34 |       await this.forgotpassbt.click();
  35 |     }
  36 | 
  37 | 
  38 | 
  39 | 
  40 | 
  41 | 
  42 | }
  43 | 
  44 | 
```