# Logistics & Inventory Management Template - Services (Core Engine)

[![Portfolio](https://img.shields.io/badge/Portfolio-BraynerG.vercel.app-blue?style=flat-square)](https://BraynerG.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-BraynerG-black?style=flat-square&logo=github)](https://github.com/BraynerG)

A robust, multi-tenant ready backend engine designed for **Logistics and Inventory Management** systems. Built with **NestJS**, **GraphQL**, and **Prisma**, this template provides a highly adaptable core for distribution, warehousing, and logistics SaaS platforms.

## 🏛️ Template Architectural Principles

- **Modular "Core" Engine:** Designed as a template where entities (Clients, Drivers, Vehicles) can be easily extended or modified for specific logistics logic.
- **SOLID Design:** Controllers handle GraphQL entry, Services manage complex logistics flows, and Repositories handle optimized database operations.
- **High-Performance Data Fetching:** Optimized for complex logistics queries (e.g., retrieving real-time trip item inventory) via **GraphQL**.
- **Adaptable Schema:** A foundational Prisma schema that supports warehouse management (WMS), transport management (TMS), and inventory control.

## 🛠️ Tech Stack

- **Framework:** [NestJS](https://nestjs.com/)
- **API Layer:** [GraphQL](https://graphql.org/) & [Apollo Server](https://www.apollographql.com/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **Validation:** [Class-validator](https://github.com/typestack/class-validator)

## 📊 Logistics Template Models (Prisma)

The core engine provides foundational models for common logistics workflows:

- **Master Data:** Clients, Locations (Warehouses/Plants), Drivers, and Vehicles.
- **Inventory Engine:** Real-time tracking of Items and stock levels across multiple locations.
- **Trip Lifecycle:** Management of transit operations from Pending to Delivered status.
- **Trip Items:** Granular tracking of products being transported within a specific trip.

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [PostgreSQL](https://www.postgresql.org/)
- [npm](https://www.npmjs.com/)

### Installation
```bash
cd Services/masterdata
npm install
```

### Configuration
Create a `.env` file in the root:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/logistic_db?schema=public"
```

### Database Setup
```bash
npx prisma migrate dev --name template-init
```

### Running Locally
```bash
npm run dev
```

## 🧪 API & Business Logic Verification

This backend supports the common logistics workflows. Verify the endpoints using a GraphQL playground (default port 3000):

- **Master Data CRUD:** Test creating and fetching Drivers, Vehicles, and Clients.
- **Trip Management:** Create a Trip and link it to Items and Locations.
- **Inventory Flow:** Update quantity for an Item at a specific Location.

---
*Developed by [BraynerG](https://BraynerG.vercel.app)*
