# Employee Management Dashboard

A frontend Employee Management Dashboard built with **Angular** (standalone components, zoneless mode) and backed by a local **JSON Server** mock REST API for full CRUD operations.

---

## Features Implemented

- **Employee Listing & Display:** Fetches and renders employee records (`name`, `email`, `department`, `designation`, `status`) in a clean, responsive table.
- **Add & Edit Employees (Reusable Form):** Single `EmployeeFormComponent` handling both `/employees/add` and `/employees/edit/:id` routes with template-driven form validation (required fields, minimum name length, valid email format).
- **Delete Employees:** Removes records from the backend with a confirmation prompt and immediate UI update.
- **Real-Time Search & Filtering:** Presentational `SearchFilterComponent` using two-way data binding (`[(ngModel)]`) to filter employees by name, department, and status via Angular **Signals** and `computed()`.
- **Custom Attribute Directive:** `HighlightRowDirective` (`[appHighlightRow]`) highlights table rows on hover.
- **Pipes & Styling:** Uses `titlecase` pipe for employee names and dynamic status badges (`[ngClass]`) for `Active` / `Inactive` states.
- **Routing & Navigation:** Sticky responsive navbar with active route indicators across `/employees`, `/employees/add`, and `/employees/edit/:id`.
- **Service Layer & Error Handling:** `EmployeeService` centralizes all `HttpClient` CRUD requests, synchronizes state with an RxJS `BehaviorSubject`, and handles API/network errors with `catchError` and a retry banner in the UI.
- **Zoneless Compatibility:** Configured without `Zone.js`, using Signals for reactive state and `ChangeDetectorRef.markForCheck()` when populating the edit form asynchronously.

---

## Project Structure

```text
employee-dashboard/
├── angular.json                                    # Angular CLI workspace configuration
├── db.json                                         # Mock database for JSON Server
├── package.json                                    # Project dependencies and scripts
├── README.md                                       # Project documentation and setup guide
├── tsconfig.json                                   # TypeScript compiler configuration
└── src/
    ├── index.html                                  # Root HTML document
    ├── main.ts                                     # Application bootstrap entry point
    ├── styles.css                                  # Global styles
    └── app/
        ├── app.config.ts                           # Router & HttpClient providers
        ├── app.routes.ts                           # Application route definitions
        ├── app.ts                                  # Root shell component logic
        ├── app.html                                # Navigation bar & router outlet
        ├── app.css                                 # Root shell styles
        ├── models/
        │   └── employee.model.ts                   # Employee TypeScript interface
        ├── services/
        │   └── employee.service.ts                 # HttpClient CRUD & RxJS service
        ├── directives/
        │   └── highlight-row.directive.ts          # Custom row-hover attribute directive
        └── components/
            ├── employee-list/
            │   ├── employee-list.component.ts      # List, delete, and signal-based filtering
            │   ├── employee-list.component.html    # Employee table, badges, and actions
            │   └── employee-list.component.css     # Table and banner styles
            ├── search-filter/
            │   ├── search-filter.component.ts      # Filter criteria state & emitter
            │   ├── search-filter.component.html    # Search input, dropdowns, reset button
            │   └── search-filter.component.css     # Filter bar styles
            └── employee-form/
                ├── employee-form.component.ts      # Reusable Add/Edit form logic
                ├── employee-form.component.html    # Template-driven form & validation
                └── employee-form.component.css     # Form card styles
```

---

## Assumptions Made

- **Frontend-Only Scope with Mock Backend:** Data persistence is handled locally by `json-server` reading/writing `db.json` on `http://localhost:3000/employees`. No authentication, authorization, or production database is included.
- **String IDs:** Employee IDs are treated as strings (`id?: string`) to match `json-server` v1's auto-generated string IDs (e.g., `"A9KegqzKswo"`) and initial seed records (`"1"`, `"2"`, etc.).
- **`$schema` Property:** `json-server` v1 automatically inserts `"$schema": "./node_modules/json-server/schema.json"` into `db.json` for editor validation; this is harmless and expected.
- **Fixed Enumerations:** Departments are predefined as `Engineering`, `HR`, `Marketing`, `Finance`, and `Sales`. Status values are limited to `Active` and `Inactive`.
- **Zoneless Angular Environment:** The project uses a modern Angular CLI setup without `Zone.js` installed, relying on Signals and explicit `ChangeDetectorRef` notifications for async form updates.
- **Component Naming:** Uses Angular's modern root file convention (`app.ts`, `app.html`, `app.css`) where referenced by `main.ts`.

---

## Setup Instructions

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **Angular CLI** (install globally if needed):
  ```bash
  npm install -g @angular/cli
  ```

### 1. Install Dependencies
Navigate to the project directory and install all required packages:

```bash
cd employee-dashboard
npm install
```

*(If `json-server` is not yet listed in `devDependencies`, install it with `npm install -D json-server`.)*

### 2. Start the Mock Backend (JSON Server)
Open a terminal in the project root and run:

```bash
npx json-server --watch db.json --port 3000
```

Verify it is running by visiting:
- `http://localhost:3000/employees`

### 3. Start the Angular Development Server
Open a **second terminal** in the project root and run:

```bash
ng serve
```

### 4. Open the Application
Visit `http://localhost:4200` in your browser. It will automatically redirect to `/employees`.

---

## Quick Verification Checklist

- [ ] Employee list loads from `http://localhost:3000/employees` and rows highlight on hover.
- [ ] Search by name, filter by department/status, and **Reset** work in real time.
- [ ] **+ Add Employee** validates required fields/email and persists new records to `db.json`.
- [ ] **Edit** immediately populates existing employee details and updates the record.
- [ ] **Delete** prompts for confirmation and removes the record from `db.json`.
- [ ] Stopping `json-server` and refreshing displays a connection error banner with a **Retry** button.