const request = require("supertest");
const fs = require("fs");
const path = require("path");
const app = require("../src/app");

const filePath = path.join(__dirname, "../src/expenses.json");

beforeEach(() => {
    fs.writeFileSync(filePath, "[]");
});

describe("Smart Expense Tracker API", () => {

    test("GET / should return welcome message", async () => {
        const res = await request(app).get("/");

        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("Smart Expense Tracker API");
    });

    test("POST /expenses should add an expense", async () => {

        const expense = {
            title: "Groceries",
            amount: 1200,
            category: "Food",
            date: "2026-08-01"
        };

        const res = await request(app)
            .post("/expenses")
            .send(expense);

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe(expense.title);
    });

    test("GET /expenses should return all expenses", async () => {

        await request(app).post("/expenses").send({
            title: "Milk",
            amount: 100,
            category: "Food",
            date: "2026-08-01"
        });

        const res = await request(app).get("/expenses");

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
    });

    test("GET /expenses?category=Food should filter expenses", async () => {

        await request(app).post("/expenses").send({
            title: "Pizza",
            amount: 500,
            category: "Food",
            date: "2026-08-01"
        });

        await request(app).post("/expenses").send({
            title: "Petrol",
            amount: 1000,
            category: "Transport",
            date: "2026-08-01"
        });

        const res = await request(app)
            .get("/expenses?category=Food");

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].category).toBe("Food");
    });

    test("GET /expenses/total should return total amount", async () => {

        await request(app).post("/expenses").send({
            title: "A",
            amount: 100,
            category: "Food",
            date: "2026-08-01"
        });

        await request(app).post("/expenses").send({
            title: "B",
            amount: 300,
            category: "Travel",
            date: "2026-08-01"
        });

        const res = await request(app)
            .get("/expenses/total");

        expect(res.statusCode).toBe(200);
        expect(res.body.total).toBe(400);
    });

    test("DELETE /expenses/:id should delete expense", async () => {

        const add = await request(app)
            .post("/expenses")
            .send({
                title: "Book",
                amount: 500,
                category: "Education",
                date: "2026-08-01"
            });

        const id = add.body.id;

        const res = await request(app)
            .delete(`/expenses/${id}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.message)
            .toBe("Expense deleted successfully.");
    });

});