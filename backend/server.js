const express = require("express");
const cors = require("cors");
const orderRoutes = require("./routes/orders");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/orders", orderRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
