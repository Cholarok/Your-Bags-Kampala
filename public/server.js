const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/products", (req, res) => {
  const data = fs.readFileSync("./products.json");
  res.json(JSON.parse(data));
});

app.post("/api/products", (req, res) => {
  const products = JSON.parse(fs.readFileSync("./products.json"));
  products.push(req.body);
  fs.writeFileSync("./products.json", JSON.stringify(products, null, 2));
  res.status(201).send();
});

app.delete("/api/products/:index", (req, res) => {
  let products = JSON.parse(fs.readFileSync("./products.json"));
  products.splice(req.params.index, 1);
  fs.writeFileSync("./products.json", JSON.stringify(products, null, 2));
  res.status(200).send();
});

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));

// ADD REVIEW TO A PRODUCT
app.post("/api/products/:index/review", (req, res) => {
  const products = JSON.parse(fs.readFileSync("./products.json"));
  const index = req.params.index;

  // Create reviews array if it doesn't exist
  if (!products[index].reviews) {
    products[index].reviews = [];
  }

  products[index].reviews.push(req.body); // req.body contains {user, rating, comment}
  fs.writeFileSync("./products.json", JSON.stringify(products, null, 2));
  res.status(200).send();
});
