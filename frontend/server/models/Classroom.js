const mongoose = require('mongoose');
require('dotenv').config();

const classroomSchema = new mongoose.Schema({
    classroomNumber: {
        type: Number,
        required: [true, 'Classroom number is required'],
        min: [1, 'Classroom number must be at least 1'],
        max: [1000, 'Classroom number cannot exceed 1000']
    },
    capacity: {
        type: Number,
        required: [true, 'Classroom capacity is required'],
        min: [1, 'Classroom capacity must be at least 1'],
        max: [300, 'Classroom capacity cannot exceed 300']
    },
    resources: {
        type: [String],
        required: false,
        enum: ['Projector', 'Whiteboard', 'WiFi', 'Air Conditioning', 'Heating', 'Sound System']
    },
    building: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Building',
        required: true
    },
    floor: {
        type: Number,
        required: [true, 'Floor number is required'],
        min: [1, 'Floor number must be at least 1'],
        max: [100, 'Floor number cannot exceed 100']
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.models.Classroom || mongoose.model('Classroom', classroomSchema);
