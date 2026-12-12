# OrangeHRM Manual QA Test Plan

## Application Overview

Manual QA test plan for OrangeHRM OS 5.9 demo. Explored live UI on 2026-11-25 using the public demo administrator account. Scope: Login, Dashboard, Admin, PIM/Employee Management, Leave Management, My Info, and Logout. Each test is independent and assumes a fresh state unless its preconditions explicitly establish a role or test data. No automation scripts are included.

## Test Scenarios

### 1. Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. LGN-001 - Successful administrator login [High]

**File:** `tests/login/LGN-001-successful-login.spec.ts`

**Steps:**
  1. Preconditions: Fresh browser session at the OrangeHRM login page; valid demo credentials are available: Admin / admin123.
    - expect: Login page displays Username, Password, Login, Forgot your password?, branding, and footer.
  2. Enter Admin in Username and admin123 in Password, then click Login.
    - expect: Authentication succeeds and the Dashboard opens.
    - expect: Authenticated navigation is visible.
  3. Observe the URL, page title, user menu, and primary navigation.
    - expect: URL is the dashboard route, title is OrangeHRM, and the logged-in user is shown.

#### 1.2. LGN-002 - Required-field validation [High]

**File:** `tests/login/LGN-002-required-validation.spec.ts`

**Steps:**
  1. Preconditions: Fresh browser session at login page.
    - expect: Username and Password are empty.
  2. Click Login with both fields blank.
    - expect: Required validation is shown for both fields and no authenticated page is opened.
  3. Enter a valid username only and click Login; repeat with a valid password only.
    - expect: The missing field is identified as required and credentials are not submitted.

#### 1.3. LGN-003 - Invalid and boundary credentials [High]

**File:** `tests/login/LGN-003-invalid-boundary-credentials.spec.ts`

**Steps:**
  1. Preconditions: Fresh browser session.
    - expect: Login page is displayed.
  2. Try an incorrect password, an unknown username, and a case-variant username.
    - expect: A consistent authentication error is shown; no sensitive account detail is disclosed.
  3. Try leading/trailing spaces, blank spaces, a very long username/password, and special characters.
    - expect: Inputs are handled safely, validation is clear, and no crash or unintended login occurs.

#### 1.4. LGN-004 - Login UI, keyboard, password masking, and navigation [Medium]

**File:** `tests/login/LGN-004-login-ui-accessibility.spec.ts`

**Steps:**
  1. Preconditions: Fresh browser session.
    - expect: Labels, focus states, button styling, spacing, and responsive layout are usable and not clipped.
  2. Type a password and inspect the field; submit using keyboard Tab/Enter navigation.
    - expect: Password characters are masked; logical focus order is maintained; Enter submits the form.
  3. Select Forgot your password? and use browser Back to return.
    - expect: Forgot-password route/page opens; Back returns to login without stale credential exposure.

#### 1.5. LGN-005 - Authenticated session and direct-route protection [High]

**File:** `tests/login/LGN-005-session-protection.spec.ts`

**Steps:**
  1. Preconditions: Fresh session.
    - expect: No authenticated session exists.
  2. Open a protected dashboard or Admin URL directly without logging in.
    - expect: User is redirected to login and protected content is not displayed.
  3. Log in successfully, reload, and open a protected route in a new tab.
    - expect: Session remains valid according to product policy and authorized content loads.

### 2. Dashboard

**Seed:** `tests/seed.spec.ts`

#### 2.1. DSH-001 - Dashboard loads with widgets and navigation [High]

**File:** `tests/dashboard/DSH-001-dashboard-load.spec.ts`

**Steps:**
  1. Preconditions: Fresh session; log in as Admin.
    - expect: Dashboard loads with header, side navigation, user menu, footer, and no blocking error.
  2. Inspect Time at Work, My Actions, Quick Launch, Buzz Latest Posts, Employees on Leave Today, and distribution widgets.
    - expect: Each visible widget has a title, readable content, consistent card layout, and appropriate empty/data state.

#### 2.2. DSH-002 - Quick Launch and widget links [High]

**File:** `tests/dashboard/DSH-002-quick-launch.spec.ts`

**Steps:**
  1. Preconditions: Logged in as Admin on Dashboard.
    - expect: Quick Launch options are visible, including Assign Leave, Leave List, Timesheets, Apply Leave, My Leave, and My Timesheet where permitted.
  2. Open each available quick-launch item one at a time and return to Dashboard.
    - expect: Each item routes to the correct module/page; Back or Dashboard returns without losing session.

#### 2.3. DSH-003 - Dashboard refresh, responsive UI, and data consistency [Medium]

**File:** `tests/dashboard/DSH-003-dashboard-ui-refresh.spec.ts`

**Steps:**
  1. Preconditions: Logged in as Admin; dashboard has loaded.
    - expect: Widgets are aligned, text is readable, icons/tooltips do not overlap, and scrolling is usable.
  2. Reload the page and resize to narrow and wide viewport sizes.
    - expect: Dashboard reloads without duplicate cards or console-facing error; layout adapts without clipped controls.
  3. Compare displayed user/date/time data before and after refresh.
    - expect: Values remain internally consistent with the active user and current application data.

#### 2.4. DSH-004 - Role-based dashboard visibility [High]

**File:** `tests/dashboard/DSH-004-role-dashboard-access.spec.ts`

**Steps:**
  1. Preconditions: A valid ESS user exists; log in as ESS in a fresh session.
    - expect: ESS dashboard opens successfully.
  2. Compare visible navigation, widgets, quick launches, and action controls with Admin.
    - expect: Only role-authorized modules/actions are visible; Admin-only controls are absent or disabled.
  3. Attempt a direct Admin route as ESS.
    - expect: Access is denied or redirected and no unauthorized Admin data/action is exposed.

### 3. Admin

**Seed:** `tests/seed.spec.ts`

#### 3.1. ADM-001 - Search, reset, and list UI for system users [High]

**File:** `tests/admin/ADM-001-user-search-reset.spec.ts`

**Steps:**
  1. Preconditions: Log in as Admin and open Admin > User Management > System Users.
    - expect: System Users page shows filters for Username, User Role, Employee Name, Status, Reset, Search, Add, and a results table.
  2. Search for an existing username, an existing role/status, a partial value, and a value with no matches.
    - expect: Matching rows are returned accurately; no-match state is clear; no stale rows remain.
  3. Click Reset.
    - expect: All filters clear and the default list is restored.

#### 3.2. ADM-002 - Add system user mandatory and field validation [High]

**File:** `tests/admin/ADM-002-add-user-validation.spec.ts`

**Steps:**
  1. Preconditions: Admin role; open Add System User.
    - expect: Add form displays required markers and controls for User Role, Employee Name, Username, Status, Password, and Confirm Password.
  2. Submit blank form, then submit with each required field omitted in turn.
    - expect: Each missing mandatory field is identified; record is not created.
  3. Enter mismatched passwords, invalid/short password, duplicate username, and an employee name that cannot be selected.
    - expect: Specific validation appears; duplicate/invalid record is rejected without partial save.
  4. Enter valid unique values and save.
    - expect: Success feedback appears and the new user is searchable with the selected role/status.

#### 3.3. ADM-003 - User search boundary and input safety [Medium]

**File:** `tests/admin/ADM-003-user-search-boundaries.spec.ts`

**Steps:**
  1. Preconditions: Admin on System Users.
    - expect: Search filters are available.
  2. Use minimum/maximum practical lengths, whitespace-only input, mixed case, special characters, and an SQL/script-like string in text filters.
    - expect: Input is safely handled, normalized per specification, and cannot execute code or break the page.
  3. Search with all filters populated with mutually inconsistent values.
    - expect: No incorrect broad result is returned; no-match state and Reset remain usable.

#### 3.4. ADM-004 - Role-based Admin access and UI permissions [High]

**File:** `tests/admin/ADM-004-admin-role-access.spec.ts`

**Steps:**
  1. Preconditions: Valid Admin and ESS accounts; start separate fresh sessions.
    - expect: Admin can see Admin menu and user-management actions.
  2. As ESS, inspect navigation and directly open Admin user-management routes.
    - expect: Admin menu/actions and protected data are unavailable; direct access is blocked.
  3. As Admin, verify Add/Edit/Delete controls and as a restricted role verify controls are read-only/absent.
    - expect: Permission enforcement is consistent in UI and server response; unauthorized mutation cannot occur.

#### 3.5. ADM-005 - Admin configuration navigation and UI [Medium]

**File:** `tests/admin/ADM-005-configuration-navigation.spec.ts`

**Steps:**
  1. Preconditions: Admin on Admin module.
    - expect: User Management, Job, Organization, Qualifications, Nationalities, Corporate Branding, Configuration, and System Users navigation is visible as authorized.
  2. Open each available submenu and use browser Back/navigation.
    - expect: Correct page opens, selected menu state is clear, and navigation does not lose context or session.

### 4. PIM - Employee Management

**Seed:** `tests/seed.spec.ts`

#### 4.1. PIM-001 - Employee list search, reset, pagination, and UI [High]

**File:** `tests/pim/PIM-001-employee-list-search.spec.ts`

**Steps:**
  1. Preconditions: Log in as Admin and open PIM > Employee List.
    - expect: Employee Information filters, Reset, Search, Add, record count, table headers, row actions, and pagination are visible.
  2. Search by employee name, ID, job title, status, supervisor, and sub-unit using exact, partial, and no-match values.
    - expect: Results match all active criteria and no-match feedback is clear.
  3. Navigate first, middle, and last available pages, then click Reset.
    - expect: Pagination changes rows correctly; Reset clears filters and restores the default list.

#### 4.2. PIM-002 - Add employee happy path and duplicate protection [High]

**File:** `tests/pim/PIM-002-add-employee.spec.ts`

**Steps:**
  1. Preconditions: Admin with permission to add employees; open PIM > Add Employee.
    - expect: Add Employee form shows first name, middle name, last name, employee ID, photo/upload, Create Login Details option, and Save.
  2. Enter valid names, a unique employee ID, optional photo, and save without login details.
    - expect: Employee is created once, success feedback appears, and the employee details page opens or is searchable.
  3. Repeat with Create Login Details enabled and valid unique credentials.
    - expect: Employee and linked user are created with the selected status/role; credentials are not exposed after save.
  4. Attempt to reuse an existing employee ID or username.
    - expect: Duplicate is rejected with clear validation and no duplicate record is created.

#### 4.3. PIM-003 - Employee field validation and boundaries [High]

**File:** `tests/pim/PIM-003-employee-validation-boundaries.spec.ts`

**Steps:**
  1. Preconditions: Admin on Add Employee.
    - expect: Mandatory name fields are marked according to the UI.
  2. Submit blank form and omit each mandatory field.
    - expect: Required validation is shown and no employee is saved.
  3. Test minimum/maximum allowed name and ID lengths, numeric/alphanumeric ID formats, leading/trailing spaces, Unicode, and special characters.
    - expect: Values are accepted/rejected according to field rules; overflow is prevented or clearly validated.
  4. Upload supported and unsupported file types, zero-byte/oversized files, and a boundary-size image.
    - expect: Only permitted files are accepted; invalid files show actionable validation and do not corrupt the form.

#### 4.4. PIM-004 - Edit employee and persistence [High]

**File:** `tests/pim/PIM-004-edit-persistence.spec.ts`

**Steps:**
  1. Preconditions: Existing employee is searchable; open the employee details page.
    - expect: Current values are populated and editable fields/tabs are visible according to role.
  2. Change a valid name, ID or job-related field, save, refresh, and search again.
    - expect: Success feedback appears and the changed value persists across refresh and list/detail views.
  3. Enter invalid/duplicate value and attempt Save.
    - expect: Validation blocks save and previously persisted data remains unchanged.

#### 4.5. PIM-005 - Employee role-based access and end-to-end identity workflow [High]

**File:** `tests/pim/PIM-005-role-e2e-identity.spec.ts`

**Steps:**
  1. Preconditions: Admin can create employee/user; valid ESS session is available.
    - expect: Admin is authorized for employee management.
  2. Admin creates an employee with an ESS login, then log in as that user.
    - expect: ESS can access My Info for its own profile and cannot browse/edit unauthorized employee records.
  3. As ESS, attempt direct access to PIM employee-list/add/edit routes.
    - expect: Unauthorized routes/actions are blocked or read-only; no other employee data is disclosed.

### 5. Leave Management

**Seed:** `tests/seed.spec.ts`

#### 5.1. LEV-001 - Leave list filters and UI [High]

**File:** `tests/leave/LEV-001-leave-list-filters.spec.ts`

**Steps:**
  1. Preconditions: Log in as Admin and open Leave > Leave List.
    - expect: Leave List shows From Date, To Date, status, leave type, employee, sub-unit, Include Past Employees, Reset, Search, table, status, balance, comments, and actions.
  2. Search by date range, status, type, employee, sub-unit, and include-past-employees setting.
    - expect: Only matching leave records are displayed and filters are reflected in results.
  3. Use Reset and verify the default list.
    - expect: All filters clear and the list returns to default state.

#### 5.2. LEV-002 - Apply leave happy path and required validation [High]

**File:** `tests/leave/LEV-002-apply-leave.spec.ts`

**Steps:**
  1. Preconditions: Employee has an available leave balance; log in as that employee and open Leave > Apply.
    - expect: Apply Leave form displays leave type, date range, duration/partial-day options, comments, required indicators, and Apply/Cancel controls.
  2. Select a valid leave type, valid future start/end dates within balance, full-day duration, optional comment, and submit.
    - expect: Leave request is created once with Pending Approval status, correct dates/days, balance impact, and confirmation.
  3. Submit with missing leave type/date or all mandatory fields blank.
    - expect: Required validation appears and no request is created.

#### 5.3. LEV-003 - Leave date, duration, balance, and boundary validation [High]

**File:** `tests/leave/LEV-003-date-balance-boundaries.spec.ts`

**Steps:**
  1. Preconditions: Employee has known balance and leave calendar.
    - expect: Available balance and date controls are visible.
  2. Try end date before start date, same-day leave, past date, weekend/holiday, invalid date format, and the earliest/latest supported date.
    - expect: Invalid ranges/formats are rejected; valid boundary behavior follows configured calendar policy.
  3. Request exactly the remaining balance, one day over balance, zero/negative duration, and partial-day morning/afternoon.
    - expect: Exact balance is handled correctly; over-balance and nonpositive durations are blocked; partial day calculates accurately.

#### 5.4. LEV-004 - Manager/Admin approve, reject, cancel, and audit workflow [High]

**File:** `tests/leave/LEV-004-approval-e2e.spec.ts`

**Steps:**
  1. Preconditions: Employee has submitted a pending request; approver/Admin account is available.
    - expect: Pending request appears to an authorized approver with correct employee, dates, days, balance, and comments.
  2. Approve the request, then verify employee My Leave and Leave List.
    - expect: Status becomes Approved, balance is updated once, and audit/status history is consistent.
  3. Repeat with Reject including a reason, and test employee cancellation before approval.
    - expect: Rejected/cancelled statuses and comments are shown correctly; balance is restored/not deducted according to policy.

#### 5.5. LEV-005 - Leave role-based access and unauthorized mutation [High]

**File:** `tests/leave/LEV-005-role-access.spec.ts`

**Steps:**
  1. Preconditions: Separate ESS, supervisor, and Admin sessions.
    - expect: Each role can log in.
  2. As ESS, access own Apply/My Leave; as supervisor/Admin, access approval/list features; attempt to view another employee's leave.
    - expect: Role-specific menus/data/actions are enforced and cross-employee access is denied where not authorized.
  3. Attempt direct URL access and submit an unauthorized approve/reject action.
    - expect: Server-side authorization blocks the action; UI shows no false success.

### 6. My Info

**Seed:** `tests/seed.spec.ts`

#### 6.1. MYI-001 - Personal details display, tabs, and UI [High]

**File:** `tests/my-info/MYI-001-personal-details-ui.spec.ts`

**Steps:**
  1. Preconditions: Log in as an employee and open My Info.
    - expect: Personal Details page displays employee identity, fields, required markers, Save, Custom Fields, Attachments, and available tabs.
  2. Open Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, and Memberships where role permits.
    - expect: Each tab routes correctly, selected state is clear, data/empty state is readable, and unauthorized tabs are hidden or protected.

#### 6.2. MYI-002 - Update personal details and persistence [High]

**File:** `tests/my-info/MYI-002-update-details.spec.ts`

**Steps:**
  1. Preconditions: Employee profile is loaded with editable fields.
    - expect: Existing values are populated and Save is available.
  2. Change permitted first/middle/last name, nationality, marital status, DOB, gender, license data, and custom field with valid values; save and reload.
    - expect: Success feedback appears and permitted changes persist; immutable/read-only fields remain protected.
  3. Open the profile in a second fresh session after reload.
    - expect: Saved values are consistent wherever the profile is displayed.

#### 6.3. MYI-003 - Personal details mandatory, format, and boundary validation [High]

**File:** `tests/my-info/MYI-003-validation-boundaries.spec.ts`

**Steps:**
  1. Preconditions: Employee has edit permission on My Info.
    - expect: Required fields are marked and date fields show the expected format.
  2. Clear each mandatory field, enter invalid dates, future DOB, impossible date, license expiry before issue/now, oversized text, and special/Unicode characters.
    - expect: Field-level validation is clear; invalid values cannot be saved; no partial update occurs.
  3. Enter values at minimum and maximum supported lengths and verify Save/Cancel behavior.
    - expect: Boundary values behave according to specification and unsaved changes are not silently persisted.

#### 6.4. MYI-004 - Attachments add, validation, download, and delete [Medium]

**File:** `tests/my-info/MYI-004-attachments.spec.ts`

**Steps:**
  1. Preconditions: My Info Attachments section is available; permitted test files exist.
    - expect: Attachment table shows file name, description, size, type, date, added by, and actions.
  2. Add a supported file with valid description, save, refresh, download/open it, then delete it if permitted.
    - expect: File is stored once, metadata is accurate, download is usable, and deletion removes it after confirmation.
  3. Try unsupported type, oversized/empty file, blank/maximum description, duplicate filename, cancel upload, and dismiss delete confirmation.
    - expect: Invalid uploads are rejected with validation; cancel/dismiss leaves existing data unchanged.

#### 6.5. MYI-005 - My Info role and privacy access [High]

**File:** `tests/my-info/MYI-005-role-privacy.spec.ts`

**Steps:**
  1. Preconditions: ESS and Admin sessions; at least two employees exist.
    - expect: Both roles can authenticate.
  2. As ESS, open My Info and attempt direct routes for another employee's details, salary, and attachments.
    - expect: ESS is limited to own permitted data; private fields/other employee records are protected.
  3. As Admin, verify authorized access and edit controls, then confirm unauthorized direct mutation attempts fail.
    - expect: Admin permissions match policy and backend authorization prevents privilege bypass.

### 7. Logout

**Seed:** `tests/seed.spec.ts`

#### 7.1. OUT-001 - Logout from user menu [High]

**File:** `tests/logout/OUT-001-logout.spec.ts`

**Steps:**
  1. Preconditions: Log in successfully and open any authenticated module.
    - expect: User menu/profile control is visible.
  2. Open the user menu and click Logout.
    - expect: Session ends and the login page is displayed with no authenticated navigation.
  3. Use browser Back and attempt to open a previously visited protected URL.
    - expect: Protected content is not accessible without re-authentication; user is redirected to login or receives an authorization response.

#### 7.2. OUT-002 - Logout session, multi-tab, refresh, and UI behavior [High]

**File:** `tests/logout/OUT-002-session-invalidation.spec.ts`

**Steps:**
  1. Preconditions: Log in and open protected pages in two tabs.
    - expect: Both tabs show an authenticated session.
  2. Log out from one tab, refresh the other, then use Back/Forward and direct protected navigation.
    - expect: Session invalidation is consistent across tabs and history; protected data is not revealed.
  3. Inspect login page after logout and log in again with valid credentials.
    - expect: Login page UI is intact, no stale password is shown, and a new login creates a valid fresh session.

#### 7.3. OUT-003 - End-to-end employee leave and logout workflow [High]

**File:** `tests/logout/OUT-003-e2e-workflow.spec.ts`

**Steps:**
  1. Preconditions: Fresh state with an employee account and available leave balance.
    - expect: Employee can authenticate.
  2. Log in, review Dashboard, open My Info, apply valid leave, verify the pending request in My Leave, and log out.
    - expect: Each transition succeeds, request data remains consistent, and logout ends the session.
  3. Log in as authorized approver, approve the request, verify status/balance, then log out.
    - expect: Approval updates the employee's leave status and balance exactly once; both sessions logout cleanly.
