# Smart Expense Tracker API

## Project Description

Smart Expense Tracker API is a RESTful API built using **Node.js** and **Express.js** to manage personal expenses.

The API supports:

* Add a new expense
* View all expenses
* Filter expenses by category
* Calculate total expenses
* Delete an expense

Expense data is stored in a local JSON file (`src/expenses.json`). No database is used.

---

# Technologies Used

* Node.js
* Express.js
* Jest
* Supertest

---

# Project Structure

```text
your-repo/
│
├── README.md
├── AI_NOTES.md
├── package.json
│
├── src/
│   ├── app.js
│   └── expenses.json
│
└── tests/
    └── expenses.test.js
```

---

# Installation

Clone the repository and install dependencies.

```bash
npm install
```

---

# Start the Server

```bash
npm start
```

Server runs at:

```
http://localhost:5000
```

---

# Run Tests

```bash
npm test
```

---

# API Endpoints

## 1. Home

### Request

```
GET /
```

### Response

```json
{
  "message": "Smart Expense Tracker API"
}
```

---

## 2. Add Expense

### Request

```
POST /expenses
```

Body

```json
{
  "title": "Groceries",
  "amount": 1200,
  "category": "Food",
  "date": "2026-08-01"
}
```

---

## 3. View All Expenses

```
GET /expenses
```

---

## 4. Filter Expenses

```
GET /expenses?category=Food
```

---

## 5. Total Expenses

```
GET /expenses/total
```

---

## 6. Total By Category

```
GET /expenses/total?category=Food
```

---

## 7. Delete Expense

```
DELETE /expenses/:id
```

Example

```
DELETE /expenses/1754025642135
```

---

# Example Response

```json
{
  "id": 1754025642135,
  "title": "Groceries",
  "amount": 1200,
  "category": "Food",
  "date": "2026-08-01"
}
```

---

# Validation

The API returns **400 Bad Request** if any required field is missing.

Example:

```json
{
  "error": "All fields are required."
}
```

---

# Testing

The project uses **Jest** and **Supertest**.

To execute all tests:

```bash
npm test
```

---

# Author

Vansh Jain