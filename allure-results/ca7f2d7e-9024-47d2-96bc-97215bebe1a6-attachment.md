# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM.spec.ts >> login with valid user
- Location: tests\OrangeHRM.spec.ts:12:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByText('Dashboard')
Expected: "Dashboard"
Error: strict mode violation: getByText('Dashboard') resolved to 2 elements:
    1) <span data-v-7b563373="" data-v-6475d26d="" class="oxd-text oxd-text--span oxd-main-menu-item--name">Dashboard</span> aka getByRole('link', { name: 'Dashboard' })
    2) <h6 data-v-7b563373="" data-v-c286b6e5="" class="oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module">Dashboard</h6> aka getByRole('heading', { name: 'Dashboard' })

Call log:
  - Expect "toHaveText" getByText('Dashboard') with timeout 10000ms
  - waiting for getByText('Dashboard')

```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - generic:
    - complementary [ref=f1e4]:
      - navigation "Sidepanel" [ref=f1e5]:
        - generic [ref=f1e6]:
          - link [ref=f1e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f1e9]
          - text: 
        - generic [ref=f1e10]:
          - generic [ref=f1e11]:
            - generic [ref=f1e12]:
              - textbox "Search" [ref=f1e15]
              - button "" [ref=f1e16] [cursor=pointer]
            - separator [ref=f1e18]
          - list [ref=f1e19]:
            - listitem [ref=f1e20]:
              - link "Admin" [ref=f1e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f1e25]:
              - link "PIM" [ref=f1e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f1e41]:
              - link "Leave" [ref=f1e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f1e46]:
              - link "Time" [ref=f1e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f1e54]:
              - link "Recruitment" [ref=f1e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f1e62]:
              - link "My Info" [ref=f1e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f1e70]:
              - link "Performance" [ref=f1e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f1e80]:
              - link "Dashboard" [ref=f1e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
            - listitem [ref=f1e85]:
              - link "Directory" [ref=f1e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f1e90]:
              - link "Maintenance" [ref=f1e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f1e96]:
              - link "Claim" [ref=f1e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f1e105]:
              - link "Buzz" [ref=f1e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f1e110]:
      - generic [ref=f1e111]:
        - generic [ref=f1e112]:
          - text: 
          - heading "Dashboard" [level=6] [ref=f1e114]
        - link [ref=f1e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f1e117] [cursor=pointer]
        - list [ref=f1e123]:
          - listitem [ref=f1e124]:
            - generic [ref=f1e125] [cursor=pointer]:
              - img "profile picture" [ref=f1e126]
              - paragraph [ref=f1e127]: san Doe
              - generic [ref=f1e128]: 
      - navigation "Topbar Menu" [ref=f1e130]:
        - list [ref=f1e131]:
          - button "" [ref=f1e133] [cursor=pointer]
  - generic [ref=f1e135]:
    - generic [ref=f1e137]:
      - generic [ref=f1e139]:
        - generic [ref=f1e141]:
          - generic [ref=f1e142]: 
          - paragraph [ref=f1e143]: Time at Work
        - separator [ref=f1e144]
        - generic [ref=f1e146]:
          - generic [ref=f1e147]:
            - img "profile picture" [ref=f1e149]
            - generic [ref=f1e150]:
              - paragraph [ref=f1e151]: Punched Out
              - paragraph [ref=f1e152]: "Punched Out: Today at 07:29 AM (GMT -8)"
          - generic [ref=f1e153]:
            - generic [ref=f1e154]: 0h 0m Today
            - button "" [ref=f1e155] [cursor=pointer]
          - separator [ref=f1e157]
          - generic [ref=f1e158]:
            - generic [ref=f1e159]:
              - paragraph [ref=f1e160]: This Week
              - paragraph [ref=f1e161]: Nov 23 - Nov 29
            - generic [ref=f1e162]:
              - generic [ref=f1e163]: 
              - paragraph [ref=f1e164]: 0h 0m
      - generic [ref=f1e168]:
        - generic [ref=f1e170]:
          - generic [ref=f1e171]: 
          - paragraph [ref=f1e172]: My Actions
        - separator [ref=f1e173]
        - generic [ref=f1e176]:
          - button [ref=f1e177] [cursor=pointer]
          - paragraph [ref=f1e183] [cursor=pointer]: (1) Pending Self Review
      - generic [ref=f1e185]:
        - generic [ref=f1e187]:
          - generic [ref=f1e188]: 
          - paragraph [ref=f1e189]: Quick Launch
        - separator [ref=f1e190]
        - generic [ref=f1e192]:
          - generic [ref=f1e193]:
            - button "Assign Leave" [ref=f1e194] [cursor=pointer]
            - generic "Assign Leave" [ref=f1e197]:
              - paragraph [ref=f1e198]: Assign Leave
          - generic [ref=f1e199]:
            - button "Leave List" [ref=f1e200] [cursor=pointer]
            - generic "Leave List" [ref=f1e207]:
              - paragraph [ref=f1e208]: Leave List
          - generic [ref=f1e209]:
            - button "Timesheets" [ref=f1e210] [cursor=pointer]
            - generic "Timesheets" [ref=f1e216]:
              - paragraph [ref=f1e217]: Timesheets
          - generic [ref=f1e218]:
            - button "Apply Leave" [ref=f1e219] [cursor=pointer]
            - generic "Apply Leave" [ref=f1e222]:
              - paragraph [ref=f1e223]: Apply Leave
          - generic [ref=f1e224]:
            - button "My Leave" [ref=f1e225] [cursor=pointer]
            - generic "My Leave" [ref=f1e230]:
              - paragraph [ref=f1e231]: My Leave
          - generic [ref=f1e232]:
            - button "My Timesheet" [ref=f1e233] [cursor=pointer]
            - generic "My Timesheet" [ref=f1e236]:
              - paragraph [ref=f1e237]: My Timesheet
      - generic [ref=f1e239]:
        - generic [ref=f1e241]:
          - generic [ref=f1e242]: 
          - paragraph [ref=f1e243]: Buzz Latest Posts
        - separator [ref=f1e244]
        - generic [ref=f1e246]:
          - img "No Content" [ref=f1e247]
          - paragraph [ref=f1e248]: No Posts Added
      - generic [ref=f1e250]:
        - generic [ref=f1e251]:
          - paragraph [ref=f1e256]: Employees on Leave Today
          - generic [ref=f1e257] [cursor=pointer]: 
        - separator [ref=f1e258]
        - generic [ref=f1e260]:
          - img "No Content" [ref=f1e261]
          - paragraph [ref=f1e262]: No Employees are on Leave Today
      - generic [ref=f1e264]:
        - generic [ref=f1e266]:
          - generic [ref=f1e267]: 
          - paragraph [ref=f1e268]: Employee Distribution by Sub Unit
        - separator [ref=f1e269]
        - list [ref=f1e274]:
          - listitem [ref=f1e275] [cursor=pointer]:
            - generic "Engineering" [ref=f1e277]
          - listitem [ref=f1e278] [cursor=pointer]:
            - generic "Human Resources" [ref=f1e280]
          - listitem [ref=f1e281] [cursor=pointer]:
            - generic "Unassigned" [ref=f1e283]
      - generic [ref=f1e285]:
        - generic [ref=f1e287]:
          - generic [ref=f1e288]: 
          - paragraph [ref=f1e289]: Employee Distribution by Location
        - separator [ref=f1e290]
        - list [ref=f1e295]:
          - listitem [ref=f1e296] [cursor=pointer]:
            - generic "HQ - CA, USA" [ref=f1e298]
          - listitem [ref=f1e299] [cursor=pointer]:
            - generic "Texas R&D" [ref=f1e301]
          - listitem [ref=f1e302] [cursor=pointer]:
            - generic "Unassigned" [ref=f1e304]
    - generic [ref=f1e305]:
      - paragraph [ref=f1e306]: OrangeHRM OS 5.9
      - paragraph [ref=f1e307]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f1e308] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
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
  8  |   await page.goto(url);
  9  | });
  10 | 
  11 | 
  12 | test("login with valid user",async({page})=>
  13 | {
  14 |  const loginPage=new LoginPage(page);
  15 |  const dashboardPage=new DashboardPage(page);
  16 |  await loginPage.userlogin('Admin','admin123');
> 17 |  await expect(dashboardPage.Dashboard).toHaveText('Dashboard');
     |                                        ^ Error: expect(locator).toHaveText(expected) failed
  18 |   
  19 | } );
  20 | 
```