const jsonServer = require("json-server");
const cors = require("cors");
const express = require("express");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Routers for different JSON files
const userRouter = jsonServer.router(path.join(__dirname, "users.json"));
const orderRouter = jsonServer.router(path.join(__dirname, "orders.json"));
const dbRouter = jsonServer.router(path.join(__dirname, "db.json"));

app.use("/users", userRouter);      // user registration/login
app.use("/orders", orderRouter);    // orders
app.use("/", dbRouter);             // hotels/menu/etc

app.listen(5000, () => console.log("Server running at http://localhost:5000"));
