# Master Prompts: Daily UPI Expense Tracker

---

## 🚀 Step 1: Initialize the Projects
Run these commands in your terminal to set up the folder structure.

```
# Create the root folder and init Git
mkdir upi-expense-tracker
cd upi-expense-tracker
git init

# Create empty root files
type nul > docker-compose.yml
echo node_modules/ > .gitignore
echo .env >> .gitignore
echo dist/ >> .gitignore

# Setup Frontend (React + Vite)
npm create vite@latest expense-frontend -- --template react
cd expense-frontend
npm install
npm install axios
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
cd ..

# Setup Backend (NestJS)
npx @nestjs/cli new expense-backend --skip-git --package-manager npm
cd expense-backend
npm install @nestjs/typeorm typeorm pg class-validator class-transformer
npm install @nestjs/swagger swagger-ui-express
cd ..
```

---

## 🗺️ Step 2A: Planning Prompt (Paste First — Get the Sprint Plan)
Paste this **before** the build prompt. The AI will read your project and produce a numbered plan. Walk through it on screen before any code is generated.

> "I have a React (Vite) frontend in `/expense-frontend` and a NestJS backend in `/expense-backend`, and an empty `docker-compose.yml` in the root. Before writing any code:
>
> 1. Read the existing folder structure and key files.
> 2. Create a clear **numbered implementation plan** — each item is one distinct phase of work (e.g. Phase 1: Docker + DB, Phase 2: NestJS entity + CRUD module, Phase 3: Swagger setup, Phase 4: React UI). List what files will be created or modified in each phase.
> 3. Do NOT write any code yet. Just output the plan.
>
> Wait for my confirmation before proceeding."



---

## ⚡ Step 2B: The One-Shot Build Prompt
After confirming the plan, paste this to execute all phases in one shot:

> "I have a React (Vite) frontend in `/expense-frontend` and a NestJS backend in `/expense-backend`, and an empty `docker-compose.yml` in the root.
>
> Build a **Daily UPI Expense Tracker** for Indian users.
>
> 1. **docker-compose.yml**: PostgreSQL with `db: expense_db`, `user: postgres`, `password: password123`, `port: 5433`.
>
> 2. **Backend (NestJS)**:
>    - `Expense` entity: `id` (uuid), `label` (string), `amount` (decimal), `category` (string: 'Food'|'Travel'|'Recharge'|'Other'), `createdAt` (timestamp, auto).
>    - `ExpensesModule` with full CRUD:
>      - `POST /expenses` — create expense
>      - `GET /expenses` — get all (latest first)
>      - `DELETE /expenses/:id` — delete one
>    - Enable CORS. Connect TypeORM to the DB with `synchronize: true`.
>    - **Enable Swagger** in `main.ts` using `@nestjs/swagger` — set title to 'UPI Expense Tracker API', description 'Expense CRUD API', version '1.0'. Mount at `/api`. Add `@ApiProperty()` to all fields on the `Expense` entity and `@ApiResponse()` on each controller method so Swagger shows full request/response schemas.
>
> 3. **Frontend (React + Tailwind)**:
>    - Dark theme, mobile-first layout.
>    - A **total ₹ balance** header (sum of all amounts).
>    - A **form** with: text input (label), number input (amount), category dropdown.
>    - A **list** of expenses: label, category badge, amount in ₹, delete button.
>    - API base URL: `http://localhost:3000`.
>
> Give me all the code and the final run commands."

---

## ▶️ Step 3: Start the App
After the AI writes the code, run:

```
# 1. Start Database
docker-compose up -d

# 2. Start Backend
cd expense-backend && npm run start:dev

# 3. Start Frontend
cd expense-frontend && npm run dev
```

---


## ✨ Enhancement — Export to CSV

> "Add a **CSV export button** to the React expense tracker:
> - Backend: Add `GET /expenses/export/csv` that returns all expenses as a CSV file with headers: Date, Label, Category, Amount (₹). Set response headers: `Content-Type: text/csv`, `Content-Disposition: attachment; filename='expenses.csv'`.
> - Frontend: Add an 'Export CSV' button next to the total header. On click, call the endpoint and trigger a file download.
>
> Give me the updated backend controller method and the React button component."

