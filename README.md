# React User Management CRUD
A simple and responsive React application for managing users, built with schema-driven forms for easy extensibility and manual validation.

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/AsthaVed/ReactCRUD.git
   cd ReactCRUD
Install dependencies:

npm install
Start the mock API using JSON Server:

npx json-server --watch db.json --port 3001
Run the React application:

npm run dev
Open http://localhost:5173 in your browser.

**Adding New Fields**
Open src/schema/user.schema.js

Add a new field in the fields array. Example:

{ name: "dob", label: "Date of Birth", type: "date", required: false }
The form and table will automatically include the new field—no component changes required.

**Assumptions & Design Decisions**
JSON Server is used for local development as a mock API.

Manual validation is handled with handleChange (no external libraries like Yup/Formik).

Tailwind CSS is used for clean and responsive UI design.

Schema-driven design ensures that adding new fields requires minimal code changes.
