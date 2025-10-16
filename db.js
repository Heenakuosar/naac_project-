const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/naac_manuu', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log('MongoDB connection error:', err));