const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connection successful");
  })
  .catch((error) => {
    console.log("Database connection failed:", error.message);
  });