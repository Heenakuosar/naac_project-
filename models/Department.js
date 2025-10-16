const mongoose = require("mongoose");

const DepartmentSchema = new mongoose.Schema({
  DepartmentID: { type: Number, required: true, unique: true },
  DepartmentName: { type: String, required: true }
});

module.exports = mongoose.model("Department", DepartmentSchema);