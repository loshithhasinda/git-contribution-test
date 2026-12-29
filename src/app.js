const express = require("express");

const userController = require("./user-management/userController");
const productController = require("./product-management/productController");

const app = express();

app.use(express.json());

app.post("/api/users", userController.registerUser);
app.get("/api/users", userController.listUsers);

app.post("/api/products", productController.addProduct);
app.get("/api/products", productController.listProducts);

module.exports = app;