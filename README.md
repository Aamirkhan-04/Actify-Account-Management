# Actify Account Management System

A full-stack Account Management application built as part of the Actify INC Java Developer Intern assignment. The application provides a dashboard for business insights and an account management module with complete CRUD functionality.

## Features

### Dashboard
- Total accounts overview
- Active and inactive account statistics
- Industry-wise account statistics
- Recent accounts
- Dynamic dashboard data from the backend

### Account Management
- Create new accounts
- View all accounts
- Update existing account details
- Delete accounts
- Search accounts by name, email, phone, or industry
- Active and inactive account status
- Clickable website links

## Tech Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST APIs

### Frontend
- React
- Vite
- JavaScript
- Axios
- React Router DOM
- Lucide React
- CSS

## Project Structure

```text
ActifyAccountManagement/
│
├── Actify-Account-Management/
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── Actify_Account_Management-Front-End/
│   └── frontend/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── ...
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Java 17
- Maven
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Aamirkhan-04/Actify-Account-Management.git
cd Actify-Account-Management
```

### 2. Backend Setup

Open the backend project:

```bash
cd Actify-Account-Management
```

Configure your MySQL database in:

`src/main/resources/application.properties`

Create the database:

```sql
CREATE DATABASE actify_account_management;
```

Update your database username, password, and connection settings in `application.properties`.

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 3. Frontend Setup

Open a new terminal from the repository root:

```bash
cd Actify_Account_Management-Front-End/frontend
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

## API Endpoints

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/accounts` | Get all accounts |
| GET | `/api/accounts/{id}` | Get account by ID |
| POST | `/api/accounts` | Create account |
| PUT | `/api/accounts/{id}` | Update account |
| DELETE | `/api/accounts/{id}` | Delete account |
| GET | `/api/accounts/search?keyword={keyword}` | Search accounts |
| GET | `/api/dashboard` | Get dashboard data |

## Database

Database: `actify_account_management`

The application uses MySQL for storing account information and Spring Data JPA/Hibernate for database operations.

## Author

**Mohammad Aamir**

GitHub: [Aamirkhan-04](https://github.com/Aamirkhan-04)

---

Developed as part of the Actify INC Java Developer Intern assignment.
