# 💰 ExpenseFlow – Personal Expense Management System

\<p align="center">   \<b>A Full Stack Personal Finance Management Application\</b>   \<br/>   Track expenses, manage income, organize transactions, and gain insights into your financial activities. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Java-21-orange?style=for-the-badge&logo=openjdk](https://img.shields.io/badge/Java-21-orange?style=for-the-badge\&logo=openjdk)" />   \<img src="[https://img.shields.io/badge/Spring%20Boot-4.x-brightgreen?style=for-the-badge&logo=springboot](https://img.shields.io/badge/Spring%20Boot-4.x-brightgreen?style=for-the-badge\&logo=springboot)" />   \<img src="[https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react](https://img.shields.io/badge/React-19-blue?style=for-the-badge\&logo=react)" />   \<img src="[https://img.shields.io/badge/MySQL-8-blue?style=for-the-badge&logo=mysql](https://img.shields.io/badge/MySQL-8-blue?style=for-the-badge\&logo=mysql)" />   \<img src="[https://img.shields.io/badge/Authentication-JWT-black?style=for-the-badge](https://img.shields.io/badge/Authentication-JWT-black?style=for-the-badge)" /> \</p>

---

## 📌 Overview

**ExpenseFlow** is a full-stack personal finance management application designed to help users track their daily income and expenses efficiently.

The application provides a centralized platform where users can manage financial transactions, organize categories, monitor monthly spending, and understand their financial activities through a dashboard.

Built using **Java, Spring Boot, React.js, and MySQL**, the project follows a layered backend architecture and RESTful API communication between the frontend and backend.

## 🎯 Project Objectives

- Simplify personal income and expense tracking.
- Provide a centralized financial management platform.
- Organize transactions using customizable categories.
- Display financial summaries for better financial awareness.
- Implement secure user authentication and authorization.
- Build a scalable application using modern full-stack technologies.

## ✨ Key Features

### 🔐 Authentication & Security

- User registration and login.
- JWT-based authentication.
- Access token and refresh token management.
- Password encryption.
- Protected API endpoints.
- User-specific financial data access.

### 📊 Dashboard

- Total income overview.
- Total expense overview.
- Financial summary.
- Monthly financial insights.
- Category-wise expense analysis.

### 💸 Transaction Management

- Add and manage income transactions.
- Record daily expenses.
- Update existing transactions.
- Delete transactions.
- Associate transactions with categories.

### 📂 Category Management

- Create custom transaction categories.
- Separate income and expense categories.
- Update category details.
- Delete unused categories.
- Filter categories by type.

### 👤 User Management

- Individual user accounts.
- Profile information management.
- User-specific transaction management.

## 🛠️ Technology Stack

| Layer               | Technologies                      |
| ------------------- | --------------------------------- |
| Frontend            | React.js, JavaScript, HTML5, CSS3 |
| UI Framework        | Bootstrap 5, Bootstrap Icons      |
| Backend             | Java 21, Spring Boot              |
| Security            | Spring Security, JWT              |
| ORM                 | Spring Data JPA, Hibernate        |
| Database            | MySQL 8                           |
| API Communication   | REST APIs, Axios                  |
| API Documentation   | Swagger / OpenAPI                 |
| Build Tool          | Maven                             |
| Development Tools   | IntelliJ IDEA, VS Code, Postman   |
| Frontend Build Tool | Vite                              |

## 🏗️ Application Architecture

ExpenseFlow follows a layered architecture that separates frontend responsibilities, backend business logic, data access, and database operations.

```text
             React Frontend
                   |
                   | Axios / REST API
                   |
             Spring Boot
                   |
          Spring Security + JWT
                   |
              Controllers
                   |
                Services
                   |
              Repositories
                   |
             Spring Data JPA
                   |
                Hibernate
                   |
               MySQL DB
```

### Backend Layers

- **Controller Layer:** Handles incoming HTTP requests and API responses.
- **Service Layer:** Contains application business logic.
- **Repository Layer:** Handles database operations.
- **Entity Layer:** Represents database tables.
- **DTO Layer:** Transfers structured data between application layers.
- **Security Layer:** Handles JWT authentication and request authorization.
- **Exception Layer:** Provides centralized exception handling and structured API error responses.

## 📁 Project Structure

```text
ExpenseFlow/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/org/expenseflow/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── entity/
│   │   │   │   ├── exception/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   └── service/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure the following tools are installed:

- Java 21
- Maven
- Node.js and npm
- MySQL 8
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ExpenseFlow.git

cd ExpenseFlow
```

### 2. Database Configuration

Open MySQL and execute:

```sql
CREATE DATABASE expenseflow;
```

Configure the database credentials in the backend environment.

### 3. Backend Configuration

Navigate to the backend directory:

```bash
cd backend
```

Set the following environment variables before starting the application:

**Windows PowerShell:**

```powershell
$env:MYSQL_PASSWORD="your_mysql_password"

$env:JWT_SECRET="your_secure_base64_encoded_secret"
```

The JWT secret must be sufficiently long and compatible with the signing algorithm configured in the application.

Start the Spring Boot application:

```bash
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

Swagger API documentation:

`http://localhost:8080/swagger-ui/index.html`

### 4. Frontend Configuration

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔌 API Overview

| Module         | Endpoint                      | Method     |
| -------------- | ----------------------------- | ---------- |
| Authentication | `/api/auth/register`          | POST       |
| Authentication | `/api/auth/login`             | POST       |
| Authentication | `/api/auth/refresh`           | POST       |
| User           | `/api/auth/me`                | GET        |
| Categories     | `/api/categories`             | GET        |
| Categories     | `/api/categories`             | POST       |
| Transactions   | `/api/transactions`           | GET / POST |
| Dashboard      | `/api/dashboard/total-income` | GET        |

*Refer to Swagger UI for the complete API documentation and available request parameters.*

## 🔒 Security Implementation

Security is an important part of ExpenseFlow.

- JWT-based stateless authentication.
- Spring Security request filtering.
- Password hashing.
- Access and refresh token handling.
- Authorization of protected endpoints.
- User-specific resource access.
- Centralized API exception handling.

## 🚀 Learning Outcomes

Developing ExpenseFlow provided practical experience with:

- Building RESTful APIs using Spring Boot.
- Implementing JWT authentication and Spring Security.
- Designing relational databases using MySQL.
- Working with Hibernate and Spring Data JPA.
- Implementing layered application architecture.
- Connecting React frontend applications with backend APIs.
- Managing application state and API responses.
- Debugging authentication, authorization, and integration issues.
- Documenting APIs using Swagger/OpenAPI.

## 🔮 Future Enhancements

- Interactive financial charts and visual reports.
- Monthly budgets and spending limits.
- Recurring transaction management.
- Export financial reports to PDF and Excel.
- Email notifications and reminders.
- Cloud deployment.
- Automated testing and CI/CD integration.

## 👨‍💻 Developer

**Vasu Krishna**

Aspiring Java Full Stack Developer | Spring Boot | React.js | MySQL

- GitHub: [VASU-GATTE](https://github.com/VASU-GATTE)
- Portfolio: [My Portfolio](https://vasukrishnadev.vercel.app/)

---

\<p align="center">
&#x20; \<b>Built with ❤️ using Java, Spring Boot, React, and MySQL.\</b>
&#x20; \<br/>
&#x20; \<i>ExpenseFlow – Take Control of Your Finances.\</i>
\</p>
