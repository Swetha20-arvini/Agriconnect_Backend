const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  address: { type: String, required: true },
  role: { type: String, required: true },
  company: String,
  area: String,
  crop: String,
  size: String,
  certificate: String,
});

module.exports = mongoose.model("User", userSchema);
