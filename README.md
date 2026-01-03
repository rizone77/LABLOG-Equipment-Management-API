# 🛠️ LABLOG – Equipment Management API

LABLOG is a **backend REST API** built with **Node.js, Express, TypeScript, Prisma, and PostgreSQL** for managing **laboratory equipment, users, and equipment usage logs**.

It is designed for **labs, universities, training centers, and institutions** that need to track equipment availability and usage history.

---

## 🚀 Tech Stack

* **Node.js**
* **Express.js**
* **TypeScript**
* **Prisma ORM**
* **PostgreSQL**
* **JWT Authentication**
* **bcrypt** (password hashing)

---

## 📁 Project Structure

```bash
LABLOG/
├── node_modules/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── generated/
│   │   └── prisma/              # Prisma Client (auto-generated, gitignored)
│   │
│   ├── lib/
│   │   └── prisma.ts            # Prisma client instance
│   │
│   ├── middleware/
│   │   └── auth.ts              # JWT authentication middleware
│   │
│   ├── modules/
│   │   ├── equipment/
│   │   │   ├── equipment.controller.ts
│   │   │   └── equipment.route.ts
│   │   │
│   │   ├── usage-log/
│   │   │   ├── log.controller.ts
│   │   │   └── log.route.ts
│   │   │
│   │   └── user/
│   │       ├── user.controller.ts
│   │       ├── user.route.ts
│   │       └── user.service.ts
│   │
│   ├── routes/
│   │   └── index.ts             # Combines all routes
│   │
│   ├── app.ts                   # Express app configuration
│   └── server.ts                # Server bootstrap
│
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🧩 Database Schema (Prisma)

### Enums

```prisma
enum Role {
  Admin
  Student
}

enum EquipmentStatus {
  AVAILABLE
  IN_USE
  MAINTENANCE
}
```

---

### User Model

```prisma
model User {
  id        String   @id @default(uuid())
  name      String
  email     String   @unique
  password  String
  role      Role     @default(Student)
  isActive  Boolean  @default(true)

  usageLogs UsageLog[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

### Equipment Model

```prisma
model Equipment {
  id           String   @id @default(uuid())
  name         String
  serialNumber String   @unique
  status       EquipmentStatus @default(AVAILABLE)
  location     String
  metadata     Json?

  usageLogs    UsageLog[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

### UsageLog Model

```prisma
model UsageLog {
  id          String   @id @default(uuid())
  userId      String
  equipmentId String

  startTime DateTime
  endTime   DateTime?
  purpose   String
  notes     String?

  user      User      @relation(fields: [userId], references: [id])
  equipment Equipment @relation(fields: [equipmentId], references: [id])

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## 🔐 Authentication & Authorization

* JWT-based authentication
* Passwords hashed using **bcrypt**
* Auth middleware attaches authenticated user to `req.user`
* Supports **role-based users** (Admin / Student)

---

## 📌 API Endpoints

### 👤 User APIs

#### Register User

```http
POST /api/users/register
```

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

---

#### Login User

```http
POST /api/users/login
```

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "JWT_TOKEN_HERE"
}
```

---

### 🧰 Equipment APIs

#### Create Equipment

```http
POST /api/equipments
```

```json
{
  "name": "Digital Multimeter",
  "serialNumber": "DM-2024-001",
  "location": "Electrical Lab",
  "metadata": {
    "brand": "Fluke",
    "model": "87V",
    "voltageRange": "0–1000V",
    "condition": "Good",
    "lastCalibration": "2025-01-15"
  }
}
```

---

#### Get All Equipments

```http
GET /api/equipments
```

---

### 📊 Usage Log APIs

#### Create Usage Log (Start Usage)

```http
POST /api/usage-logs
```

```json
{
  "equipmentId": "equipment_uuid_here",
  "startTime": "2026-01-02T09:00:00Z",
  "purpose": "Voltage testing",
  "notes": "Lab experiment"
}
```

> `userId` is automatically taken from the authenticated user.

---

#### Get All Usage Logs

```http
GET /api/usage-logs
```

Returns logs with related **user** and **equipment** information.

---

#### Update Usage Log (End Usage)

```http
PATCH /api/usage-logs/:id
```

Automatically sets:

```ts
endTime: new Date()
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd LABLOG
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Environment Variables

Create a `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/lablog_db"
JWT_SECRET="your_jwt_secret"
```

---

### 4️⃣ Prisma Setup

```bash
npx prisma migrate dev
npx prisma generate
```

---

### 5️⃣ Run Server

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 🔒 .gitignore

```gitignore
node_modules/
.env
.env.*
/src/generated/prisma/
```

---

## ✅ Features

* Secure user authentication
* Role-based users
* Equipment inventory management
* Equipment usage tracking
* Relational data with Prisma
* Clean modular architecture

---

## 🧠 Future Improvements

* Role-based access control (Admin-only actions)
* Auto-update equipment status
* Pagination & filtering
* Input validation (Zod / Joi)
* Swagger / OpenAPI documentation
* Deployment (Docker / Railway / Render)

---

## 🧑‍💻 Author

Built with ❤️ using **Express + Prisma + TypeScript**

This project is ideal for academic, portfolio, and production use.
