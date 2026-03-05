# 🚀 Open Source Full-Stack CRUD Application

A modern, open-source full-stack web application built with a premium design and robust architecture. This project uses the **NX Monorepo** pattern to manage a **Next.js** frontend and a **NestJS** backend.

## ✨ Features

-   **NX Monorepo**: Scalable workspace for cross-project code sharing and tooling consistency.
-   **Next.js Frontend**: 
    -   Next.js 15 with App Router.
    -   Premium Dark Theme with Glassmorphism.
    -   Full CRUD routes: Create, Read, Update, Delete.
    -   JWT-based Authentication (Login/Register).
-   **NestJS Backend**:
    -   Modular architecture.
    -   **Prisma ORM** with PostgreSQL support.
    -   JWT Authentication with Passport and bcrypt.
    -   Strict validation with `class-validator`.
-   **Docker Ready**: Multi-stage Dockerfiles and a unified `docker-compose.yml`.

## 📂 Project Structure

```text
my-crud-app/
├── apps/
│   ├── frontend/        # Next.js Application
│   └── api/             # NestJS Application
├── docker-compose.yml   # Orchestration
├── prisma/              # Shared schema (under apps/api)
└── .env                 # Environment variables
```

## 🛠️ Getting Started

### Prerequisites

-   Node.js 20+
-   Docker & Docker Compose
-   npm

### Local Development

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Setup Environment**:
    Copy `.env.example` to `.env` and adjust values.
4.  **Start Database**:
    ```bash
    docker compose up postgres -d
    ```
5.  **Run Migrations**:
    ```bash
    npx prisma migrate dev --schema apps/api/prisma/schema.prisma
    ```
6.  **Start Services**:
    ```bash
    # Start API (http://localhost:3001)
    npx nx serve api
    
    # Start Frontend (http://localhost:3000)
    npx nx serve frontend
    ```

### Docker Production Setup

Run the entire stack in one go:
```bash
docker compose up --build
```

-   **Frontend**: [http://localhost:3000](http://localhost:3000)
-   **API**: [http://localhost:3001/api](http://localhost:3001/api)

## 🧪 Verification

To ensure everything is working correctly, you can run the NX build commands:
```bash
npx nx build api
npx nx build frontend
```

## 📄 License

This project is open-source and available for educational and commercial use.
