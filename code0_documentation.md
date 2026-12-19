# Code0 Activity Documentation
## Project: ShetiMitra – Connecting Farmers & Workers

### 1. Introduction

Code0, an AI-powered coding extension integrated into VS Code, was used during the development of ShetiMitra, a MERN stack agricultural labour marketplace.

Code0 was primarily used to analyse the application's API handling architecture, identify potential improvements, prepare an implementation plan, and assist with centralized Axios integration.

All suggested and generated changes were reviewed as part of the development process. Some implementation work was completed manually after the AI tool encountered usage limitations.

---

### 2. Activity 1: Complete API Handling Analysis

**Objective:**

Analyse the existing API handling architecture across the entire ShetiMitra application.

**Actual Prompt:**

Requested Code0 to examine:

1. Frontend API calls and Axios implementations.
2. Backend API routes and controllers.
3. Request and response structures.
4. HTTP status codes and error handling.
5. JWT authentication and authorization.
6. Frontend loading, success and error states.
7. Frontend and backend input validation.
8. Network errors and server failure handling.
9. Duplicate or inconsistent API handling logic.

The prompt also instructed Code0 not to modify files during the analysis and to provide exact filenames, potential issues and a prioritised improvement plan.

**Code0 Contribution:**

Code0 explored the project structure and inspected frontend and backend files.

It identified potential improvements involving:

- Centralized Axios configuration.
- JWT token handling.
- Global error handling.
- Shared job validation.
- Consistent API response structures.
- Frontend form validation.
- Toast notifications.
- Network error handling.

**Outcome:**

A detailed API improvement plan was generated, providing a foundation for subsequent development work.

---

### 3. Activity 2: Centralized Axios Implementation Planning

**Objective:**

Prepare a safe implementation plan for centralizing frontend API communication without changing existing application functionality.

**Actual Prompt:**

Requested Code0 to explain exactly how it would implement centralized Axios configuration, identify all files requiring modification, and explain how existing API functionality would be preserved.

No files were to be modified during this planning stage.

**Code0 Contribution:**

Code0 proposed creating:

`client/src/api/axiosInstance.js`

The proposed configuration included:

- Centralized API base URL.
- Environment variable support.
- Request timeout.
- JWT authentication token injection.
- Request and response interceptors.
- Network error handling.

It also identified the frontend pages requiring migration.

**Outcome:**

An implementation plan was prepared before beginning the actual code changes.

---

### 4. Activity 3: Centralized Axios Implementation

**Objective:**

Implement the centralized Axios instance and migrate existing frontend API requests.

**Actual Prompt:**

Requested Code0 to:

- Create the centralized Axios instance.
- Migrate all identified frontend API calls.
- Handle network errors meaningfully.
- Preserve backend error messages and HTTP status codes.
- Handle JWT tokens correctly during login and logout.
- Remove obsolete Axios imports and manual Authorization headers.
- Avoid unnecessary component changes.
- Preserve existing application functionality.
- Avoid modifying backend functionality.

**Code0 Contribution:**

Code0 created:

`client/src/api/axiosInstance.js`

The implementation included:

- Axios instance with a common base URL.
- Ten-second request timeout.
- Request interceptor for JWT token attachment.
- Response interceptor for network error handling.
- Preservation of backend response errors and HTTP status codes.

It also attempted to update:

- `client/src/pages/Login.jsx`
- `client/src/pages/Register.jsx`
- `client/src/pages/CreateJob.jsx`

**Implementation Limitation:**

During implementation, Code0 encountered repeated file-editing errors and eventually reached the OpenRouter daily usage limit.

Consequently, the complete migration was not finished by Code0.

The remaining integration, corrections and verification were completed manually during subsequent development.

**Outcome:**

The centralized Axios implementation was established and subsequently integrated across the frontend application.

---

### 5. Independent Verification and Subsequent Development

Following the Code0-assisted work, the application underwent additional manual development and verification.

The centralized API configuration was extended across the frontend pages.

Additional improvements were also implemented manually:

1. Shared Job Validation.
2. Global Error Handler Middleware.
3. Frontend Form Validation.
4. Toast Notification System.

These improvements were not claimed as Code0-generated activities.

The frontend application was subsequently built and tested to verify that existing workflows continued functioning.

---

### 6. Files Associated with the Code0 Activity

**Primary file created:**

- `client/src/api/axiosInstance.js`

**Frontend files involved in the planned migration:**

- `client/src/pages/Login.jsx`
- `client/src/pages/Register.jsx`
- `client/src/pages/CreateJob.jsx`
- `client/src/pages/EditJob.jsx`
- `client/src/pages/FarmerDashboard.jsx`
- `client/src/pages/LabourerDashboard.jsx`
- `client/src/pages/JobDetails.jsx`

---

### 7. Conclusion

Code0 assisted in analysing the ShetiMitra API architecture and identifying improvements to its frontend API communication.

It also helped establish the initial centralized Axios configuration and assisted with the first frontend integrations.

Due to tool usage limitations, the complete migration was continued manually. The resulting implementation was reviewed, integrated and tested to preserve the application's existing functionality.

This activity demonstrated the use of AI-assisted development for code analysis, implementation planning and frontend integration, alongside independent verification and manual debugging.
Screenshot Evidence

The following screenshots document the Code0-assisted development and subsequent manual improvements:

screenshots/code0-1-api-analysis-prompt.png – Original prompt requesting a complete API handling analysis.

screenshots/code0-2-api-analysis-results.png – Code0's analysis and recommendations.

screenshots/code0-3-axios-implementation-plan.png – Planning the centralized Axios implementation.

screenshots/code0-4-axios-instance-creation.png – Code0's Axios implementation steps.

screenshots/code0-5-manual-improvements.png – Improvements implemented and verified manually after the Code0 activity, including shared job validation, global error handling, frontend form validation, and toast notifications
Application Screenshots

screenshots/Application/homepage.png

screenshots/Application/login.png

screenshots/Application/farmer_dashboard.png

screenshots/Application/Create_job.png

screenshots/Application/Labour_dashboard.png

screenshots/Application/Job_applications.png