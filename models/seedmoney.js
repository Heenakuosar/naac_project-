const mongoose = require("mongoose");

const SeedMoneySchema = new mongoose.Schema({
  DepartmentID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department"
  },
  Amount: {
    type: Number,
    required: true
  },
  FundingSource: {
    type: String,
    required: true
  },
  Year: {
    type: Number,
    required: true
  },
  DocumentLink: {
    type: String
  }
});

module.exports = mongoose.model("SeedMoney", SeedMoneySchema);
