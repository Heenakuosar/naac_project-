const mongoose = require('mongoose');

const dataEntrySchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    department: { type: String, required: true },
    criteria: { type: String, required: true },
    dataText: { type: String, required: true },
    submittedOn: { type: Date, default: Date.now },
    verified: { type: Boolean, default: false },
    comments: { type: String }
});

module.exports = mongoose.model('DataEntry', dataEntrySchema);