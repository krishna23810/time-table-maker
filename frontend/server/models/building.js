const mongoose = require('mongoose');
require('dotenv').config();

const buildingSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Building name is required'],
        trim: true,
        minlength: [2, 'Building name must be at least 2 characters long'],
        maxlength: [100, 'Building name cannot exceed 100 characters']
    },
    numberOfFloors: {
        type: Number,
        required: [true, 'Number of floors is required'],
        min: [1, 'Building must have at least 1 floor'],
        max: [100, 'Building cannot have more than 100 floors']
    },
    numberOfClassrooms: {
        type: Number,
        required: [true, 'Number of classrooms is required'],
        min: [1, 'Building must have at least 1 classroom'],
        max: [500, 'Building cannot have more than 500 classrooms']
    },
    numberOfLabs: {
        type: Number,
        required: [true, 'Number of labs is required'],
        min: [0, 'Building cannot have negative number of labs'],
        max: [200, 'Building cannot have more than 200 labs']
    },
    Classrooms: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Classroom',
        required: false
    }],
    Labs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lab',
        required: false
    }]
});

module.exports = mongoose.model('Building', buildingSchema);