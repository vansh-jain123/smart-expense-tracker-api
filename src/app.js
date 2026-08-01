const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());

const filePath = path.join(__dirname, "expenses.json");

// Read expenses
function readExpenses() {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

// Write expenses
function writeExpenses(expenses) {
    fs.writeFileSync(filePath, JSON.stringify(expenses, null, 2));
}

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Smart Expense Tracker API is Running!"
    });
});

// Add Expense
app.post("/expenses", (req, res) => {
    const { title, amount, category, date } = req.body;

    if (!title || !amount || !category || !date) {
        return res.status(400).json({
            error: "All fields are required."
        });
    }

    const expenses = readExpenses();

    const newExpense = {
        id: Date.now(),
        title,
        amount: Number(amount),
        category,
        date
    };

    expenses.push(newExpense);
    writeExpenses(expenses);

    res.status(201).json(newExpense);
});

// View All Expenses
app.get("/expenses", (req, res) => {
    let expenses = readExpenses();

    if (req.query.category) {
        expenses = expenses.filter(
            expense =>
                expense.category.toLowerCase() ===
                req.query.category.toLowerCase()
        );
    }

    res.json(expenses);
});

// Total Expenses
app.get("/expenses/total", (req, res) => {
    let expenses = readExpenses();

    if (req.query.category) {
        expenses = expenses.filter(
            expense =>
                expense.category.toLowerCase() ===
                req.query.category.toLowerCase()
        );
    }

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    res.json({ total });
});

// Delete Expense
app.delete("/expenses/:id", (req, res) => {
    const id = Number(req.params.id);

    let expenses = readExpenses();

    const index = expenses.findIndex(expense => expense.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Expense not found."
        });
    }

    expenses.splice(index, 1);
    writeExpenses(expenses);

    res.json({
        message: "Expense deleted successfully."
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;