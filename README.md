# GraphQL Product Manager (React + Node.js)

This is the final task for **SED-312 Lab 7**. It connects a React frontend to an Express + GraphQL backend to view and add products through a single `/graphql` endpoint.

## What It Does
- Displays a list of products (`id`, `name`, `price`) using a GraphQL **Query**.
- Lets you add new products using a GraphQL **Mutation**.
- Includes the built-in **GraphiQL** playground at `/graphql` for testing queries directly in the browser.

## Folder Structure
- `backend/` – Express + GraphQL server running on port `4000` (uses an in-memory array for products).
- `frontend/` – React app running on port `3000` (uses `fetch` to send GraphQL queries and mutations).

## How to Run
Open two terminals:

1. **Start the backend:**
   ```bash
   cd backend
   npm install
   node server.js
