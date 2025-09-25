const { response ,request} = require('express');
const User = require('../models/user');
const Building = require('../models/building');
const Classroom = require('../models/Classroom');
const Lecture = require('../models/lecture');

// Create Building Data
exports.createClass = async (request, response) => {
    try {
        const { classroomNumber, capacity, resources, building, floor } = request.body;

        const buildingExists = await Building.findById(building);
        if (!buildingExists) {
            return response.status(400).json({
                success: false,
                message: "Building does not exist"
            });
        }
        //check classroom number unique in building
       const ClassroomExists = await Classroom.findOne({ labNumber: labNumber, building: building });
               if (ClassroomExists) {
                   return response.status(400).json({
                       success: false,
                       message: "Class room number already exists in this building"
                   });
               } 
        // Create Classroom
        const classroom = await Classroom.create({ classroomNumber, capacity, resources, building, floor });

        //add classroom to building's classrooms array
        buildingExists.Classrooms.push(classroom._id);
        await buildingExists.save();

        response.status(201).json({
            success: true,
            data: classroom,
            message: "Classroom created successfully"
        });

    } catch (error) {
        response.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// update Building Data
exports.updateClass = async (request, response) => {
    try {
        const classId = request.params.id;
        const { classroomNumber, capacity, resources, building, floor } = request.body;
        const classroom = await Classroom.findByIdAndUpdate(classId, { classroomNumber, capacity, resources, building, floor }, { new: true });
        if (!classroom){
            return response.status(404).json({
                success: false,
                data: "Not Found",
                message: "Classroom not found"
            });
        }
        response.status(200).json({
            success: true,
            data: classroom,
            message: "Classroom updated successfully"
        });
    }
    catch (error) {
        response.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// Get All Building Data
exports.getAllClass = async (request, response) => {
    try {
        const classrooms = await Classroom.find().populate('building', 'name');
        response.status(200).json({
            success: true,
            data: classrooms,
            message: "Classrooms retrieved successfully"
        });
    }
    catch (error) {
        response.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// get all by building id
exports.getClassByBuilding = async (request, response) => {
    try {
        const buildingId = request.params.buildingId;
        const classrooms = await Classroom.find({ building: buildingId }).populate('building', 'name');
        response.status(200).json({
            success: true,
            data: classrooms,
            message: "Classrooms retrieved successfully"
        });
    }
    catch (error) {
        response.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }   
}

// delete class by id
exports.deleteClass = async (request, response) => {
    try {
        const classId = request.params.id;
        const classroom = await Classroom.findByIdAndDelete(classId);
        if (!classroom) {
            return response.status(404).json({
                success: false,
                data: "Not Found",
                message: "Classroom not found"
            });
        }
        // only delete if not assigned in any lecture
        const assignedLecture = await Lecture.findOne({ classroom: classId });
        if (assignedLecture) {
            return response.status(400).json({
                success: false,
                data: "Bad Request",
                message: "Classroom is assigned to a lecture and cannot be deleted"
            });
        }
        // remove classroom from building's classrooms array
        const building = await Building.findById(classroom.building);
        if (building) {
            building.Classrooms.pull(classroom._id);
            await building.save();
        }
        response.status(200).json({
            success: true,
            data: classroom,
            message: "Classroom deleted successfully"

        });
    }
    catch (error) {
        response.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}
