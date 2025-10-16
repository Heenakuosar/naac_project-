const DataEntry = require('../models/DataEntry');

// Submit Data
exports.submitData = async (req, res) => {
    try {
        const { department, criteria, dataText } = req.body;
        const entry = new DataEntry({
            user: req.userId,
            department,
            criteria,
            dataText
        });
        await entry.save();
        res.json({ message: "Data submitted successfully" });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

// Get all data for logged-in user
exports.getUserData = async (req, res) => {
    try {
        const data = await DataEntry.find({ user: req.userId });
        res.json(data);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};