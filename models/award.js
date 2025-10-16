const mongoose = require("mongoose");

const AwardSchema = new mongoose.Schema({
  DepartmentID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department"
  },
  Name: {
    type: String,
    required: true
  },
  AwardingBody: {
    type: String
  },
  RecipientUserID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  Year: {
    type: Number
  },
  DocumentLink: {
    type: String
  }
});

module.exports = mongoose.model("Award", AwardSchema);
