// backend/server.js
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const cors = require('cors');

const app = express();
app.use(cors());

// In-memory product list
let products = [
  { id: '1', name: 'Laptop', price: 1200 },
  { id: '2', name: 'Wireless Mouse', price: 25 },
];

// GraphQL Schema
const schema = buildSchema(`
  type Product {
    id: ID!
    name: String!
    price: Float!
  }

  type Query {
    products: [Product]
  }

  type Mutation {
    addProduct(name: String!, price: Float!): Product
  }
`);

// Resolvers
const root = {
  products: () => products,
  addProduct: ({ name, price }) => {
    const newProduct = {
      id: String(products.length + 1),
      name,
      price,
    };
    products.push(newProduct);
    return newProduct;
  },
};

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true, // Enables GraphiQL UI in browser
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});