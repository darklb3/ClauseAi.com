const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        // Check if admin exists
        const adminExists = await User.findOne({ username: 'dark' });
        if (adminExists) {
            console.log('Admin already exists');
            process.exit();
        }

        const user = new User({
            username: 'dark',
            password: 'darklb55', // In real app, hash this!
            role: 'admin'
        });

        await user.save();
        console.log('Admin user created');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedAdmin();
