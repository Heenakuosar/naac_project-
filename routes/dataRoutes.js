const express = require('express');
const router = express.Router();
const { submitData, getUserData } = require('../controllers/dataController');
const { verifyToken } = require('../middleware/authMiddleware');

// Submit data (department user)
router.post('/submit', verifyToken, submitData);

// Get own data
router.get('/mydata', verifyToken, getUserData);

module.exports = router;