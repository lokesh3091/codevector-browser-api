# CodeVector Product Browser API

## Overview

This project is a backend service built for the CodeVector Internship Take-Home Task.

The application allows users to browse a large product catalog containing 200,000 products, filter products by category, and paginate through results efficiently.

The system is designed to handle changing data while users are browsing, ensuring that products are not duplicated or skipped when new products are added or existing products are updated.

---

## Features

* Browse products sorted by newest first
* Filter products by category
* Cursor-based (keyset) pagination
* Handles large datasets efficiently
* Prevents duplicate and missing records during pagination
* PostgreSQL database with indexing
* Seed script for generating 200,000 products

---

## Tech Stack

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL (Neon)

### ORM

* Prisma

### Deployment

* Render

---

## Database Schema

### Product

| Field     | Type     |
| --------- | -------- |
| id        | String   |
| name      | String   |
| category  | String   |
| price     | Float    |
| createdAt | DateTime |
| updatedAt | DateTime |

### Index

A composite index is created on:

```sql
(updatedAt, id)
```

This improves sorting and pagination performance.

---

## Why Cursor Pagination?

Traditional OFFSET pagination can become slow on large datasets and may produce duplicate or missing records when new products are inserted or updated while a user is browsing.

Example:

1. User loads Page 1.
2. New products are added.
3. User requests Page 2 using OFFSET.
4. Records may shift positions, causing duplicates or skipped records.

To solve this, this project uses cursor-based (keyset) pagination.

Products are ordered by:

```sql
ORDER BY updatedAt DESC, id DESC
```

The last product from the current page becomes the cursor for the next page.

This ensures stable and efficient pagination even when data changes.

---

## API Endpoints

### Health Check

```http
GET /
```

Response:

```json
{
  "status": "ok",
  "message": "Product Browser API"
}
```

---

### Get Products

```http
GET /products
```

Returns the first page of products.

---

### Filter by Category

```http
GET /products?category=Books
```

Returns products belonging to a specific category.

---

### Pagination

```http
GET /products?cursorUpdatedAt=2026-06-24T10:00:00.000Z&cursorId=abc123
```

Returns the next page of results.

---

### Limit Results

```http
GET /products?limit=50
```

Returns up to 50 products.

---

### Get Categories

```http
GET /products/categories
```

Returns available product categories.

---

## Project Structure

```text
codevector-product-browser/
│
├── prisma/
│   ├── schema.prisma
│   └── seed.js
│
├── src/
│   ├── db/
│   │   └── prisma.js
│   │
│   ├── routes/
│   │   └── products.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd codevector-product-browser
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file:

```env
DATABASE_URL=your_neon_database_url
PORT=5000
```

---

## Database Setup

Push schema to database:

```bash
npx prisma db push
```

Generate Prisma Client:

```bash
npx prisma generate
```

---

## Generate Sample Data

Generate 200,000 products:

```bash
node prisma/seed.js
```

---

## Run the Application

Development:

```bash
npm start
```

Server will run on:

```text
http://localhost:5000
```

---

## Deployment

### Backend

Render

### Database

Neon PostgreSQL

---

## Future Improvements

* Automated testing
* API documentation using Swagger
* Redis caching
* Rate limiting
* Monitoring and logging
* Frontend UI for browsing products

---

## AI Usage

AI tools were used to assist with:

* Boilerplate code generation
* Reviewing implementation approaches
* Documentation drafting

All generated code was reviewed, tested, and modified manually before submission.

---

## Author

Lokesh

CodeVector Internship Assignment Submission
