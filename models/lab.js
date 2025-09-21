const mongoose = require('mongoose');
require('dotenv').config();

const LabSchema = new mongoose.Schema({
    labNumber: {
        type: Number,
        required: [true, 'Lab number is required'],
        min: [1, 'Lab number must be at least 1'],
        max: [1000, 'Lab number cannot exceed 1000'],
        trim: true,
        unique: true,
    },
    capacity: {
        type: Number,
        required: [true, 'Lab capacity is required'],
        min: [1, 'Lab capacity must be at least 1'],
        max: [100, 'Lab capacity cannot exceed 100']
    },
    equipment: {
        type: [String],
        required: false,
        enum: ['Computers', 'Projectors', '3D Printers', 'Microscopes', 'VR Headsets', 'Robotics Kits']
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

module.exports = mongoose.model('Lab', LabSchema);