# Employee Task Management System

Full stack task management app - Node.js + Express + MySQL backend, React + TypeScript + Redux Toolkit frontend.

## Structure

```
task-manager/
  server/     -> Express API + MySQL (Sequelize)
  client/     -> React + TypeScript dashboard
  database/   -> schema.sql (database script)
```

## Setup

### 1. MySQL

Create the database using the provided script:
```
mysql -u root -p < database/schema.sql
```
This creates the `taskmanager` database with `Users`, `Tasks` and `Notifications` tables.

### 2. Backend

```
cd server
npm install
cp .env.example .env
```
Edit `.env` with your MySQL credentials (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME).

```
npm run start
```

Optional - create a default admin account:
```
node seedAdmin.js
```
This creates `admin@example.com` / `Admin123`. You can also just register a new account with role Admin from the frontend.

### 3. Frontend

```
cd client
npm install
npm run dev
```

Runs on http://localhost:5173, API on http://localhost:5000.

## Features Covered

- Register/Login with JWT, Remember Me, password validation (8+ chars, upper, lower, number)
- Role based dashboard (Admin / Employee)
- Employee management (add/edit/delete/search/sort/paginate) - Admin only
- Task management (create/update/delete/view) with due date validation and completed-task lock
- Employees only see their own tasks, admins see all
- Notifications - task assigned, due within 1 day, marked completed
- File upload on tasks (PDF/JPG/PNG, max 5MB)
- Reports (Completed/Pending/Employee-wise) exportable as CSV or Excel

## Database

MySQL with Sequelize ORM. Tables: Users, Tasks, Notifications. See `database/schema.sql` for the full script.

## Testing the app

1. Register once as Admin from the Register page.
2. Add employees from the Employees page.
3. Create tasks and assign them to employees.
4. Log out and log in as an employee to see the restricted view.
