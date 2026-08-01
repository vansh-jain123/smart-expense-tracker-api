# AI_NOTES.md

## AI Usage

I used ChatGPT as a development assistant while building this project.

### 1. Which parts were AI-generated?

ChatGPT helped me with:

 Creating the initial Express.js project structure.
 Implementing the REST API endpoints:
 Add Expense
 View All Expenses
 Filter Expenses by Category
 Calculate Total Expenses
 Delete Expense
 File handling using `fs` to read and write `expenses.json`.
 Creating the Jest and Supertest test cases.
 Preparing the README documentation.
 Explaining how to use Postman and debug API errors.

### 2. What did I write, validate, or change?

I personally:

- Created the project and folder structure.
- Installed all required packages using npm.
- Copied, understood, and integrated the generated code into my project.
- Fixed runtime issues such as:
  - Port already in use (`EADDRINUSE`).
  - Incorrect Postman request configuration.
- Tested every API endpoint using Postman.
- Verified that expenses were correctly stored in `expenses.json`.
- Ran the Jest test suite and confirmed the application worked correctly.
- Made small edits where necessary to ensure the project worked on my local machine.

### 3. AI suggestions not used

I decided not to use some AI suggestions, including:

- MongoDB database integration.
- Separate controller, route, and service folders.
- Authentication and user login.

These were not required because the assignment specifically requested a simple REST API using local JSON file storage.