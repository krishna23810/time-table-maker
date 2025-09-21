const { response } = require('express');
const User = require('../models/user');
const Building = require('../models/building');

// Create Building Data
exports.createBuildingData = async (request, response) => {
    try {
        const { name, numberOfFloors, numberOfClassrooms,numberOfLabs,Classrooms,Labs } = request.body;
        const building = await Building.create({ name, numberOfFloors, numberOfClassrooms,numberOfLabs,Classrooms,Labs });
        response.status(201).json({
            success: true,
            data: building,
            message: "Building created successfully"
        });
    } catch (error) {
        response.status(500).json(
            {   success : false,
                data : "internal error",
                message:error.message
            });
    }
}

// update Building Data
exports.updateBuildingData = async (request, response) => {
    try {
        const buildingId = request.params.id;
        const { name, numberOfFloors, numberOfClassrooms,numberOfLabs,Classrooms,Labs } = request.body;
        const building = await Building.findByIdAndUpdate(buildingId, { name, numberOfFloors, numberOfClassrooms,numberOfLabs,Classrooms,Labs }, { new: true });
        if (!building) {
            return response.status(404).json({
                success: false,
                data: "Not Found",
                message: "Building not found"
            });
        }
        response.status(200).json({
            success: true,
            data: building,
            message: "Building updated successfully"
        });
    } catch (error) {
        response.status(500).json(
            {   success : false,
                data : "internal error",
                message:error.message
            });
    }
}
// Get All Building Data
exports.getAllBuildingData = async (request, response) => {
    try {
        const buildings = await Building.find();
        response.status(200).json({
            success: true,
            data: buildings,
            message: "Buildings retrieved successfully"
        });
    } catch (error) {
        response.status(500).json(
            {   success : false,
                data : "internal error",
                message:error.message
            });
    }
}

// Get Single Building Data
exports.getSingleBuildingData = async (request, response) => {
    try {
        const buildingId = request.params.id;
        const building = await Building.findById(buildingId);
        if (!building) {
            return response.status(404).json({
                success: false,
                data: "Not Found",
                message: "Building not found"
            });
        }
        response.status(200).json({
            success: true,
            data: building,
            message: "Building retrieved successfully"
        });
    }
    catch (error) {
        response.status(500).json(
            {   success : false,
                data : "internal error",
                message:error.message
            });
    }
}

// Delete Building Data
exports.deleteBuildingData = async (request, response) => {
    try {
        const buildingId = request.params.id;
        // only delete if no classrooms and labs are associated
        const building = await Building.findById(buildingId);
        if (building.Classrooms.length > 0 || building.Labs.length > 0) {
            return response.status(400).json({
                success: false,
                data: "Bad Request",
                message: "Cannot delete building with associated classrooms or labs"
            });
        }
        const deletedBuilding = await Building.findByIdAndDelete(buildingId);
        if (!deletedBuilding) {
            return response.status(404).json({
                success: false,
                data: "Not Found",
                message: "Building not found"
            });
        }
        response.status(200).json({
            success: true,
            data: building,
            message: "Building deleted successfully"
        });
    }
    catch (error) {
        response.status(500).json(
            {   success : false,
                data : "internal error",
                message:error.message
            });
    }
}

