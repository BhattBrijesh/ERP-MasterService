# 🗂️ ERP Master Service

> Centralized Master Data Microservice for the ERP platform — managing all static and reference data across institutes, branches, academics, employees, students, and fee structures with Redis caching.

## 📑 Table of Contents

- [About the Project](#-about-the-project)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Database Setup](#-database-setup)
- [Running the Server](#-running-the-server)
- [API Documentation](#-api-documentation)
- [Available npm Scripts](#-available-npm-scripts)
- [Testing](#-testing)
- [Project Modules](#-project-modules)
- [Key Features](#-key-features)
- [Contributing](#-contributing)
- [License](#-license)
- [Support & Contact](#-support--contact)

---

## 📖 About the Project

**ERP Master Service** is a dedicated backend microservice designed to centralize and manage all **static and reference (master) data** for the ERP platform. Instead of duplicating core lookup records across multiple services, this service acts as the single source of truth for institutes, branches, academic sessions, classes, students, employees, and fee structures.

It provides secure, validated, and cached REST APIs consumed by the ERP web frontend, backend services, and authentication layers.

**Who is this for?**

- Frontend and backend developers integrating with ERP master data.
- System administrators managing institutional configurations, academic sessions, and staff/student records.
- DevOps engineers deploying modular Node.js microservices.

---

## 🧰 Tech Stack

| Layer                   | Technology                                      | Version / Role                   |
| ----------------------- | ----------------------------------------------- | -------------------------------- |
| **Runtime**             | Node.js                                         | v18+ / v20                       |
| **Framework**           | Express.js                                      | v5                               |
| **Language**            | JavaScript (ES Modules)                         | `@` alias → `./src`              |
| **ORM / Database**      | Prisma + MySQL                                  | Prisma v5, MySQL 5.7 / 8.x       |
| **Cache / Store**       | Redis                                           | Caching & fast lookups           |
| **Authentication**      | JWT (`jsonwebtoken`)                            | RSA public/private key pair      |
| **Password Hashing**    | `bcrypt`                                        | Secure credential hashing        |
| **Validation**          | AJV + `express-validator`                       | Schema & request validation      |
| **API Docs**            | Swagger (`swagger-jsdoc`, `swagger-ui-express`) | OpenAPI documentation            |
| **SMS / Notifications** | Twilio + Azure Communication Services           | OTP & alerts                     |
| **Email**               | Nodemailer                                      | Transactional emails             |
| **Logging**             | Winston                                         | Structured logging               |
| **Security**            | Helmet, CORS, `cookie-parser`                   | HTTP headers & origin protection |
| **Testing**             | Jest + Supertest                                | Unit & integration tests         |
| **Formatting**          | Prettier                                        | Code style enforcement           |
| **Data Handling**       | `csv-parse`, `xlsx`, `uuid`                     | Bulk imports/exports & IDs       |
| **Environment**         | `dotenv`                                        | `.env` configuration             |

---

## 📂 Folder Structure

```text
ERP-MasterService/
├── .env                        # Local environment variables (gitignored)
├── .env.example                # Sample environment template
├── .gitignore
├── .prettierrc                 # Prettier configuration
├── .prettierignore
├── jsconfig.json               # Path alias (@ -> ./src)
├── package.json                # Dependencies & scripts
├── package-lock.json
├── README.md
├── Dockerfile                  # Multi-stage Node 20-alpine build
├── prisma/
│   ├── schema.prisma           # MySQL datasource, enums & master models
│   └── migrations/             # SQL migration history
├── postman/
│   ├── MasterService_APIs.postman_collection.json
│   └── ERP_Environment.postman_environment.json
└── src/
    ├── app.js                  # Express app setup (middleware, routes, swagger)
    ├── server.js               # Entry point (DB + Redis + HTTP server)
    ├── config/
    │   ├── config.json         # App configuration
    │   ├── redisserver.js      # Redis client & cache helpers
    │   └── table.config.js     # Master table configuration
    ├── common/
    │   ├── constants/          # Static constants & enums
    │   ├── middleware/         # Auth, error handling, validation middleware
    │   └── utils/              # Winston logger, helpers
    ├── provider/
    │   └── user.provider.js    # User context provider
    ├── services/
    │   ├── auth.service.js     # Auth helpers
    │   ├── jwt.service.js      # JWT sign/verify (RSA keys)
    │   ├── otp.service.js      # OTP generation/verification
    │   ├── s3.service.js       # AWS S3 / file helpers
    │   ├── response.service.js # Standard API response wrapper
    │   ├── query.service.js    # Prisma query helpers
    │   ├── validation.service.js
    │   ├── authscope.service.js
    │   ├── branch.service.js
    │   └── keys/public.pem     # RSA public key
    ├── module/
    │   ├── institute/          # Institute master CRUD
    │   ├── branch/             # Branch CRUD + immutable field check
    │   ├── class/              # Classes & sections
    │   ├── academicSession/    # Academic session management
    │   ├── student/            # Student master records
    │   ├── employee/           # Employee master records
    │   ├── feeStructure/       # Fee structure definitions
    │   └── studentFeeItem/     # Student fee item mapping
    ├── routes/
    │   └── index.js            # Route aggregator (/api/v1)
    └── validators/
        ├── schema/             # AJV schemas (institute, branch, employee, etc.)
        ├── validator.js        # Express validator middleware
        └── Validationmessages.js
```
