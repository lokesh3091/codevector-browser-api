const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/products");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "CodeVector Product Browser API"
  });
});

app.use("/products", productRoutes);

module.exports = app;