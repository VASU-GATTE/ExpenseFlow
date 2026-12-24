
# 💰 ExpenseFlow – Personal Expense Management System

<p align="center">
  <b>A Full Stack Personal Finance Management Application</b>
  <br/>
  Track expenses, manage income, organize transactions, and gain insights into your financial activities.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-orange?style=for-the-badge&logo=openjdk" />
  <img src="https://img.shields.io/badge/Spring%20Boot-4.2.0-brightgreen?style=for-the-badge&logo=springboot" />
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/MySQL-8-blue?style=for-the-badge&logo=mysql" />
  <img src="https://img.shields.io/badge/Authentication-JWT-black?style=for-the-badge" />
</p>

---

## Application Screenshots

### Dashboard
![ExpenseFlow Dashboard](assets/screenshots/expenseflow.webp)
## 📌 Overview

A full-stack personal finance management application built with **Java, Spring Boot, React, and MySQL**. ExpenseFlow helps users manage income and expenses, organize transactions, and monitor their financial activity through a centralized dashboard.

## Features

### Authentication and Security
- User registration and login.
- JWT-based authentication.
- Access token and refresh token handling.
- Password hashing.
- Protected API endpoints.
- User-specific financial data access.

### Dashboard
- Income and expense summaries.
- Financial overview.
- Monthly financial insights.
- Category-wise expense analysis.

### Transaction Management
- Add income and expense transactions.
- View transaction records.
- Update existing transactions.
- Delete transactions.
- Associate transactions with categories.

### Category Management
- Organize transactions using categories.
- Separate income and expense categories.
- Filter categories by transaction type.

## Technology Stack

| Layer | Technologies |
|---|---|
| Backend | Java 21, Spring Boot 4.2.0 |
| Frontend | React 19, JavaScript |
| Database | MySQL 8 |
| Security | Spring Security, JWT |
| ORM | Spring Data JPA, Hibernate |
| API Communication | REST APIs, Axios |
| API Documentation | Swagger / OpenAPI |
| UI | Bootstrap 5, CSS |
| Build Tools | Maven, Vite |
| Development Tools | IntelliJ IDEA, VS Code, Postman |

## Application Architecture

```text
React Frontend
      |
      | Axios / REST API
      |
Spring Boot Backend
      |
Spring Security + JWT
      |
Controllers
      |
Services
      |
Repositories
      |
Spring Data JPA / Hibernate
      |
MySQL Database
```

The backend follows a layered architecture:

- **Controller:** Handles HTTP requests and responses.
- **Service:** Contains business logic.
- **Repository:** Handles database operations.
- **Entity:** Represents database entities.
- **DTO:** Transfers structured data.
- **Security:** Handles authentication and authorization.
- **Exception:** Centralizes API error handling.

## Project Structure

```text
ExpenseFlow/
│
├── expenseFlow/              # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── .mvn/
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
│
├── expenseflow-frontend/     # React frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .vscode/
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Java Development Kit 21
- MySQL 8
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/VASU-GATTE/ExpenseFlow.git
cd ExpenseFlow
```

### 2. Create the database

Run this SQL command in MySQL:

```sql
CREATE DATABASE expenseflow;
```

### 3. Configure and run the backend

Open a terminal in the project root:

```powershell
cd expenseFlow
```

Set the required environment variables in PowerShell:

```powershell
$env:MYSQL_PASSWORD="your_mysql_password"
$env:JWT_SECRET="your_base64_encoded_jwt_secret"
```

Start the backend:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

Swagger API documentation:

`http://localhost:8080/swagger-ui/index.html`

### 4. Configure and run the frontend

Open another terminal from the project root:

```powershell
cd expenseflow-frontend
npm install
npm run dev
```

Frontend development URL:

`http://localhost:5173`

## API Overview

| Module | Endpoint | Method |
|---|---|---|
| Authentication | `/api/auth/register` | POST |
| Authentication | `/api/auth/login` | POST |
| Authentication | `/api/auth/refresh` | POST |
| User | `/api/auth/me` | GET |
| Categories | `/api/categories` | GET, POST |
| Transactions | `/api/transactions` | GET, POST |
| Dashboard | `/api/dashboard/total-income` | GET |

Refer to Swagger UI for the complete API documentation.

## Security Implementation

- Stateless JWT-based authentication.
- Spring Security request filtering.
- Password hashing.
- Access and refresh token handling.
- Protected endpoints.
- User-specific resource access.
- Centralized exception handling.

## Key Learning Outcomes

- Developing REST APIs with Spring Boot.
- Implementing authentication and authorization.
- Working with JWT and Spring Security.
- Designing relational databases using MySQL.
- Using Hibernate and Spring Data JPA.
- Applying layered backend architecture.
- Integrating React with Spring Boot.
- Debugging frontend-backend communication.
- Documenting APIs with Swagger/OpenAPI.

## Future Enhancements

- Interactive financial charts.
- Monthly budgets and spending limits.
- Recurring transactions.
- PDF and Excel report exports.
- Email notifications.
- Cloud deployment.
- Automated testing and CI/CD.

## Developer

**Vasu Krishna Gatte**

Java Full Stack Developer | Spring Boot | React | MySQL

- **GitHub:** [VASU-GATTE](https://github.com/VASU-GATTE)
- **Portfolio:** [vasukrishnadev.vercel.app](https://vasukrishnadev.vercel.app/)

---

*ExpenseFlow – Take Control of Your Finances.*
