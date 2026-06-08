const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["1.1.1.1","8.8.8.8"]);

require("dotenv").config();
const Contact = require("./models/Contact");

const app = express();

app.use(cors());
app.use(express.json());

console.log("Starting application...");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
 .catch((err) => {
  console.error("MongoDB Error:");
  console.error(err);
});

app.get("/", (req, res) => {
  res.send("portfolio backend running");
});
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      message
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: "Contact saved successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});