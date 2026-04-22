const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
const app = express();
const connection = require("./config/db");
const userRoutes = require("./routes/userRoute");
const cardRoutes = require("./routes/cardRoutes");
connection();
require("dotenv").config();
const port = 5000;
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", userRoutes);
app.use("/api", cardRoutes);

app.listen(port, () => {
  console.log(`The server is running on port http://localhost:${port}`);
});
