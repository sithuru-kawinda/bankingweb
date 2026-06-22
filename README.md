# FDS Bank — Microservices Banking Platform

[![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.1.0-6DB33F?style=flat-square&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](https://openjdk.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://neon.tech)
[![Spring Cloud](https://img.shields.io/badge/Spring_Cloud-2025.1.2-6DB33F?style=flat-square&logo=spring&logoColor=white)](https://spring.io/projects/spring-cloud)

A full-stack microservices banking platform. Six independently deployable Spring Boot services coordinate through a Eureka service registry and Spring Cloud Gateway to deliver account management, fund transfers, and real-time email notifications — all consumed by a single React dashboard.

---

## Architecture

```
┌────────────────────────────────────────┐
│         React Frontend  :3000          │
│   Vite proxy (/auth, /api) → Gateway   │
└─────────────────┬──────────────────────┘
                  │
┌─────────────────▼──────────────────────┐
│       API Gateway (Getway)  :8080      │
│   Spring Cloud Gateway WebMVC          │
└──┬─────────┬───────────┬────────────┬──┘
   │         │           │            │
┌──▼──┐  ┌───▼───┐  ┌────▼────┐  ┌───▼──────────┐
│Auth │  │Account│  │Transact-│  │Notification  │
│8081 │  │ 8082  │  │ion 8083 │  │    8084      │
└─────┘  └───────┘  └────┬────┘  └──────────────┘
                          │ Feign (debit / credit)
                     ┌────▼───┐
                     │Account │
                     │  8082  │
                     └────────┘

All 5 services register with Eureka  :8761
All services → PostgreSQL on Neon cloud (shared instance)
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18.2, Vite 5, React Router 6, Recharts 3, Axios |
| **Backend** | Spring Boot 4.1.0, Java 21 |
| **Service Mesh** | Spring Cloud 2025.1.2 — Eureka, Gateway WebMVC, OpenFeign |
| **Security** | Spring Security + BCrypt (Auth-service only) |
| **Database** | PostgreSQL on Neon (shared cloud instance, Hibernate auto-DDL) |
| **Email** | Spring Mail — Gmail SMTP |

---

## Services

| Service | Port | DB Table | Purpose |
|---|---|---|---|
| `backweb` | 8761 | — | Eureka service registry |
| `Getway` | 8080 | — | API Gateway; all route rules in `application.properties` |
| `Auth-service` | 8081 | `neondb.users` | Registration, login (BCrypt). Spring Security enabled here only. |
| `Account-service` | 8082 | `neondb.accounts` | Account creation, balance read/write |
| `Transaction-service` | 8083 | `neondb.transactions` | Double-entry transfers, debits, credits, history |
| `notification-service` | 8084 | — | Gmail SMTP delivery (fire-and-forget, never blocks callers) |
| `frontend` | 3000 | — | React SPA — Dashboard, Login, Register |

---

## Prerequisites

- **Java 21** with `JAVA_HOME` set
- **Node.js 18+**
- **No local database** — all services connect to a hosted PostgreSQL instance on Neon. Credentials are in each service's `application.properties`.

---

## Getting Started

```bash
git clone https://github.com/sithurukawinda/TCCR.git
cd TCCR
```

Open one terminal per service and start them **in this order** — each depends on the one before:

```bash
# 1 — Service registry (must be first)
cd backweb && ./mvnw spring-boot:run

# 2 — Core services (start all four, order among these doesn't matter)
cd Auth-service        && ./mvnw spring-boot:run
cd Account-service     && ./mvnw spring-boot:run
cd Transaction-service && ./mvnw spring-boot:run
cd notification-service && ./mvnw spring-boot:run

# 3 — Gateway (only after all four services appear at http://localhost:8761)
cd Getway && ./mvnw spring-boot:run

# 4 — Frontend
cd frontend && npm install && npm run dev
```

App is at **http://localhost:3000**

---

## Build & Test

```bash
# Any backend service directory
./mvnw clean package
./mvnw test
./mvnw test -Dtest=ClassName    # single test class

# Frontend
npm run build     # production bundle
npm run preview   # serve the production build locally
```

---

## Gateway Routes

Routes are defined in `Getway/src/main/resources/application.properties`. Add a new route here whenever you add a new endpoint.

| Prefix | Upstream service |
|---|---|
| `/auth/**` | `Auth-service` |
| `/api/v1/account/**`, `/api/v1/accountcreate/**`, `/api/v1/balance/**` | `Account-service` |
| `/api/v1/transaction/**` | `Transaction-service` |
| `/api/v1/notification/**` | `notification-service` |

---

## API Reference

All endpoints are available through the Gateway on `:8080`. The frontend reaches them via the Vite proxy.

### Authentication

```http
POST /auth/register
Body: { name, email, password, role, nic }

POST /auth/login
Body: { email, password }
Response: { userId, name, email, role, message }
```

### Account

```http
POST /api/v1/accountcreate
Body: { userId, username, balance, userEmail }

GET  /api/v1/account/{userId}
GET  /api/v1/balance/{userId}
PUT  /api/v1/balance/{userId}
Body: { balance }
```

### Transaction

```http
POST /api/v1/transaction/transfer
Body: { fromUserId, toUserId, amount, description }

POST /api/v1/transaction/debit
Body: { userId, amount, description }

POST /api/v1/transaction/credit
Body: { userId, amount, description }

GET  /api/v1/transaction/history/{userId}
```

### Notification

```http
POST /api/v1/notification/send
Body: { subject, message, recipientName?, recipientEmail? }
```

---

## Project Structure

```
TCCR/
├── backweb/                    # Eureka Server
├── Getway/                     # Spring Cloud Gateway
│   └── src/main/resources/
│       └── application.properties    ← all route definitions live here
├── Auth-service/               # Login & registration; Spring Security config here
├── Account-service/            # Account entity, balance operations
├── Transaction-service/        # Transactions; calls Account-service via Feign
├── notification-service/       # Email delivery only; no persistence
└── frontend/
    ├── src/
    │   ├── api/api.js               # Axios wrappers (relative paths through proxy)
    │   ├── context/AuthContext.jsx  # Session → localStorage key: "bankUser"
    │   ├── pages/                   # Login.jsx, Register.jsx, Dashboard.jsx
    │   └── components/              # Sidebar, Overview, TransactionHistory,
    │                                # TransferPanel, AccountSummary, CreateAccount
    └── vite.config.js               # Proxy: /auth and /api → http://localhost:8080
```

---

## Key Design Decisions

**No JWT.** Login returns `{ userId, name, email, role }` which is stored in `localStorage` under the key `bankUser`. Every subsequent request sends `userId` in the request body or URL.

**Security boundary at Auth-service.** Spring Security is enabled only on Auth-service — `/auth/register` and `/auth/login` are public; all other paths on that service require authentication. Account, Transaction, and Notification services have no security filter; they are only reachable through the Gateway.

**Double-entry transfers.** Transaction-service calls Account-service twice via OpenFeign: first to debit the sender's account, then to credit the receiver's.

**Fire-and-forget notifications.** All Feign calls to notification-service are wrapped in `try-catch`. Exceptions are logged and swallowed — a failed email never causes a transaction to fail.

**Shared PostgreSQL instance.** All services point to a single PostgreSQL host on Neon cloud. Hibernate `ddl-auto=update` creates and migrates tables automatically — no manual schema setup is needed.

---

## Git Workflow

```bash
# Start a feature
git checkout -b feature/your-feature-name

# Stage and commit
git add <specific files>
git commit -m "feat: short description of what and why"

# Push and open a pull request into main
git push origin feature/your-feature-name
```

| Prefix | When to use |
|---|---|
| `feat:` | New capability or endpoint |
| `fix:` | Bug fix |
| `refactor:` | Internal change, no behaviour change |
| `chore:` | Config, dependencies, tooling |
| `docs:` | Documentation only |

Active branch: **`kawinda`** — base branch for pull requests: **`main`**

Repository: [https://github.com/sithurukawinda/TCCR](https://github.com/sithurukawinda/TCCR)

---

## License

MIT
