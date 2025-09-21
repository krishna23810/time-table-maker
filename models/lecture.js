const mongoose = require('mongoose');
require('dotenv').config();

const LectureSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Lecture title is required'],
        trim: true,
        minlength: [2, 'Lecture title must be at least 2 characters long'],
        maxlength: [100, 'Lecture title cannot exceed 100 characters']
    },
    timeTableId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TimeTable',
        required: true
    },
    duration: {
        type: Number,
        required: [true, 'Lecture duration is required'],
        min: [1, 'Lecture duration must be at least 1 hour'],
        max: [8, 'Lecture duration cannot exceed 8 hours']
    },
    teacher: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    scheduledAt: {
        type: String,
        required: [true, 'Scheduled time is required'],
        match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Please enter a valid time in HH:MM format']
    },
    day: {
        type: String,
        required: [true, 'Day is required'],
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        message: 'Day must be a valid day of the week'
    },
    leactureType: {
        type: String,
        required: [true, 'Lecture type is required'],
        enum: ['Classroom', 'Lab'],
        message: 'Lecture type must be either Classroom or Lab'
    },
    classroom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Classroom',
        required: false
    },
    lab: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lab',
        required: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('Lecture', LectureSchema);


