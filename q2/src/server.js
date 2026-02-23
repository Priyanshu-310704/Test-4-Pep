const express = require("express");
const app = express();
app.use(express.json());

let products = [];

function logger(req, res, next) {
  console.log("Middleware called");
  
  console.log(`Api Info: ${req.method} ${req.url}`);
  next();
}

function validateUser(req, res, next) {
  const { item, price } = req.body;
  if (!item || !price) {
    return res.status(400).json({ message: "item and price required" });
  }
  next();
}

app.use(logger);

app.post("/products", validateUser, (req, res) => {
  products.push(req.body);
  res.status(201).json({ message: "User added", data: req.body });
});

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(3000);