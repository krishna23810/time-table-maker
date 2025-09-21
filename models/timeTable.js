const mongoose = require('mongoose');
require('dotenv').config();

const TimeTableSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: [true, 'Course name is required'],
        trim: true,
        minlength: [2, 'Course name must be at least 2 characters long'],
        maxlength: [100, 'Course name cannot exceed 100 characters']
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: false
    },
    shift: {
        type: String,
        required: [true, 'Shift is required'],
        enum: ['Morning', 'Afternoon'],
        message: 'Shift must be either Morning or Afternoon'
    },
    noOfLectures: {
        type: Number,
        required: [true, 'Number of lectures is required'],
        min: [1, 'There must be at least 1 lecture'],
        max: [10, 'Number of lectures cannot exceed 10']
    },
    courseId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    lectures: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lecture',
        required: false,
    }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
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
module.exports = mongoose.model('TimeTable', TimeTableSchema);