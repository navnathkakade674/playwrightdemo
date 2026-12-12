import {test, expect} from '@playwright/test'
import { LoginPage} from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage';
import { readTestData } from '../utilities/testDataReader';

type LoginCredentials = {
  username: string;
  password: string;
  invalidusername:string;
  invalidpassword:string;
};

const credentials = readTestData<LoginCredentials[]>('loginCredentials.json');

test.beforeEach("open the url",async ({page})=>
{
  const url="https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
  await page.goto(url);
});

test.describe("Verify/group of login functionality",async()=>{

test("login with valid user",async({page})=>
{
 const loginPage=new LoginPage(page);
 const dashboardPage=new DashboardPage(page);
 await loginPage.userlogin(credentials[0].username, credentials[0].password);
 await expect(dashboardPage.image).toBeVisible();
  
});

test("login with invalid username",async({page})=>
{
 const loginPage=new LoginPage(page);
 await loginPage.userlogin(credentials[1].invalidusername, credentials[1].password);
 await expect(loginPage.invalidcredsmg).toHaveText('loginPage.invalidcredsmg');
  
});

test("login with invalid password",async({page})=>
{
 const loginPage=new LoginPage(page);
 await loginPage.userlogin(credentials[2].username, credentials[2].invalidpassword);
 await expect(loginPage.invalidcredsmg).toHaveText('loginPage.invalidcredsmg');
  
});

test("login with invalid username & password",async({page})=>
{
 const loginPage=new LoginPage(page);
 await loginPage.userlogin(credentials[3].invalidusername, credentials[2].invalidpassword);
 await expect(loginPage.invalidcredsmg).toHaveText('loginPage.invalidcredsmg');
});

});
