# FDS Bank — Smart Digital Banking System

> **A full-stack microservices banking platform built with Spring Boot 4.1 and React 18.**

FDS Bank is a modern digital banking web application that simulates a real-world online banking experience. The system is designed using a **microservices architecture**, where each core banking function runs as an independent service — authentication, account management, transactions, notifications, and API routing — all connected through a Netflix Eureka service registry and a Spring Cloud API Gateway.

The frontend delivers a clean, responsive dashboard built with React and Recharts. Users can register, create a bank account, transfer money between accounts, view their full transaction history, check their live balance, and receive automatic email notifications for every banking action — all from a single, mobile-friendly interface.

This project demonstrates real-world backend patterns including **service discovery**, **inter-service communication via Feign**, **JWT-free stateless auth**, **event-driven email notifications**, and **microservice orchestration** — paired with a production-grade React frontend featuring live data charts, form validation, session management, and full responsive design.

---

## Key Highlights

- **6 independent Spring Boot microservices** communicating over Eureka + Feign
- **API Gateway** routes all frontend requests to the correct backend service
- **One account per user** — enforced at both frontend and backend
- **Automatic Gmail SMTP notifications** triggered on every transaction
- **Real-time balance charts** — area chart, pie breakdown, daily flow bar chart
- **Fully responsive** — desktop, tablet, and mobile with hamburger sidebar
- **Secure session management** — login returns structured JSON with userId, persisted in context

---

## Tech Stack

### Backend
| Service | Port | Framework |
|---------|------|-----------|
| Eureka Registry (backweb) | 8761 | Spring Boot 4.1 + Netflix Eureka |
| API Gateway (Getway) | 8080 | Spring Cloud Gateway WebMVC |
| Auth-service | 8081 | Spring Boot + Spring Security + MySQL |
| Account-service | 8082 | Spring Boot + JPA + MySQL |
| Transaction-service | 8083 | Spring Boot + JPA + MySQL + OpenFeign |
| notification-service | 8084 | Spring Boot + JavaMailSender (Gmail SMTP) |

### Frontend
- **React 18** + **Vite 5** — fast dev server with HMR
- **Recharts** — AreaChart, PieChart, BarChart
- **React Router v6** — client-side navigation
- **Axios** — HTTP client with Vite proxy
- **Arvo + Roboto Slab** — Google Fonts typography

### Database
- **MySQL 8** — `banking_auth` (users & accounts) + `transaction_db` (transactions)

---

## Architecture

```
React Frontend (Vite — port 3000)
        │  Vite proxy → port 8080
        ▼
┌─────────────────────────────────┐
│    API Gateway  (port 8080)     │  Spring Cloud Gateway WebMVC
│  /auth/**  →  Auth-service      │
│  /api/v1/account*  →  Account   │
│  /api/v1/transaction*  →  Tx    │
│  /api/v1/notification*  →  Ntf  │
└────────────┬────────────────────┘
             │  lb:// via Eureka
     ┌───────┴────────────────────┐
     │   Eureka Registry (8761)   │
     └─┬──────┬──────┬────────┬──┘
       │      │      │        │
  Auth  Account  Tx   Notification
  8081   8082  8083     8084
   │       │     │        │
  MySQL  MySQL  MySQL    Gmail
```

---

## Features

### User Authentication
- Register with name, email, password, NIC and role
- Login returns `{ userId, name, email, role }` — used for all subsequent API calls
- Session persisted in localStorage, validated on every dashboard load

### Bank Account Management
- Each user can open **one** bank account (enforced — Open Account is disabled after creation)
- Account summary shows holder name, user ID, account ID, balance, and active status
- Balance updated in real time after every transaction

### Transactions
- **Fund Transfer** — send money to another user by their user ID
- **Debit** — withdraw funds from your account
- **Credit** — deposit funds to your account
- Balance validation before all outgoing transactions
- Full history with transaction type, amount, from/to IDs, timestamp, and status

### Dashboard
- Personalised welcome banner with greeting ("Good morning, akila") and today's date
- Quick-action buttons: Transfer, Credit, Debit — accessible from the dashboard banner
- 4 live metric cards: Current Balance, Total In, Total Out, Transaction Count
- **Balance History** — area chart with running balance over last 7 days
- **By Type** — donut chart showing CREDIT / DEBIT / TRANSFER breakdown
- **Daily Flow** — bar chart comparing money-in vs money-out per day

### Email Notifications
Every banking action triggers an automatic email to the configured recipient:
- User registration → Welcome email
- Account creation → Account created confirmation
- Balance check → Balance inquiry alert
- Transfer, Debit, Credit → Transaction alerts with amounts

### Responsive UI
- Desktop: full sidebar, 4-column dashboard grid
- Tablet: collapsible sidebar, 2×2 grid
- Mobile: hamburger menu, single-column stacked layout

---

## Getting Started

### 1. Database
```sql
CREATE DATABASE banking_auth;
CREATE DATABASE transaction_db;
```

### 2. Backend — start in this order
```bash
# Eureka first
cd backweb && ./mvnw spring-boot:run

# Then services (any order after Eureka is up)
cd Auth-service        && ./mvnw spring-boot:run
cd Account-service     && ./mvnw spring-boot:run
cd Transaction-service && ./mvnw spring-boot:run
cd notification-service && ./mvnw spring-boot:run

# Gateway last
cd Getway && ./mvnw spring-boot:run
```

Verify all 6 services registered: `http://localhost:8761`

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
# Opens at http://localhost:3000
```

---

## API Reference (via Gateway — port 8080)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Create user account |
| POST | `/auth/login` | Login — returns userId + name |
| POST | `/api/v1/accountcreate` | Open bank account |
| GET  | `/api/v1/account/{userId}` | Get account details |
| GET  | `/api/v1/balance/{userId}` | Get current balance |
| PUT  | `/api/v1/balance/{userId}` | Update balance |
| POST | `/api/v1/transaction/transfer` | Transfer between users |
| POST | `/api/v1/transaction/debit` | Debit account |
| POST | `/api/v1/transaction/credit` | Credit account |
| GET  | `/api/v1/transaction/history/{userId}` | Transaction history |
| POST | `/api/v1/notification/send` | Send email notification |

---

## Project Structure

```
IdeaProjects/
├── backweb/               Eureka Service Registry
├── Getway/                API Gateway + routing rules
├── Auth-service/          User auth, registration, login
├── Account-service/       Account CRUD + balance management
├── Transaction-service/   Transfers, debits, credits, history
├── notification-service/  Gmail SMTP email service
└── frontend/              React + Vite dashboard
    └── src/
        ├── api/           Axios API functions
        ├── components/    Dashboard widgets, charts, forms
        ├── context/       Auth session context
        └── pages/         Login, Register, Dashboard
```

---

## License

This project is developed for educational and internship purposes.

---

*FDS Bank — Your Trusted Digital Bank*
