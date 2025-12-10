const mongoose = require("mongoose");

exports.connectDB = async () => {
  try {
    await mongoose
      .connect("mongodb://localhost:27017/CRUD")
      console.log("DB Connected");
  } catch (error) {
    console.log("Error to connect database", error);
  }
};