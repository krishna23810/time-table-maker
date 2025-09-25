const mongoose = require('mongoose');
require('dotenv').config();

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        minlength: [3, 'Username must be at least 3 characters long'],
        maxlength: [30, 'Username cannot exceed 30 characters'],
        unique: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long']
    },
    role: {
        type: String,
        enum: {
            values: ['admin', 'user', 'guest'],
            message: 'Role must be admin, user, or guest'
        },
        default: 'user'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    token: {
        type: String,
        required: false
    },
    forgotPasswordToken: {
        type: Date,
        required: false
    },
    lastLogin: {
        type: Date,
        default: null
    },
    TimeTableCreated: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    },
    profilePicture: {
        type: String,
        required: false,
        default: null
    },
});

module.exports = mongoose.model('User', UserSchema);