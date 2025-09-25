const { response } = require('express');
const User = require('../models/user');
const Building = require('../models/building');
const Lab = require('../models/lab');

// Create Lab Data
exports.createLab = async (request, response) => {
    try {
        const { labNumber , capacity, equipment,building,floor,isActive } = request.body;

        const buildingExists = await Building.findById(building);
        if (!buildingExists) {
            return response.status(400).json({
                success: false,
                message: "Building does not exist"
            });
        }
        //check lab number unique in building
        const labExists = await Lab.findOne({ labNumber: labNumber, building: building });
        if (labExists) {
            return response.status(400).json({
                success: false,
                message: "Lab number already exists in this building"
            });
        }
        // Create lab 
        const lab = await Lab.create({ labNumber , capacity, equipment ,building , floor , isActive });

        //add lab to building's classrooms array
        buildingExists.Labs.push(lab._id);
        await buildingExists.save();

        response.status(201).json({
            success: true,
            data: lab,
            message: "Lab created successfully"
        });

    } catch (error) {
        console.log("error in creating lab",error);
        response.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// update Lab Data
exports.updateLab = async (request, response) => {
    try {
        const { labId } = request.params;
        const { labNumber , capacity, equipment,building,floor,isActive } = request.body;
        const lab = await Lab.findById(labId);
        if (!lab) {
            return response.status(404).json({
                success: false,
                data: "Lab not found",
                message: "Lab not found"
            });
        }
        const buildingExists = await Building.findById(building);
        if (!buildingExists) {
            return response.status(400).json({
                success: false,
                message: "Building does not exist"
            });
        }
        //check lab number unique in building
        const labExists = await Lab.findOne({ labNumber: labNumber, building: building , _id: { $ne: labId } });
        if (labExists) {
            return response.status(400).json({
                success: false,
                message: "Lab number already exists in this building"
            });
        }
        // Update lab data
        lab.labNumber = labNumber || lab.labNumber;
        lab.capacity = capacity || lab.capacity;
        lab.equipment = equipment || lab.equipment;
        lab.building = building || lab.building;
        lab.floor = floor || lab.floor;
        lab.isActive = isActive !== undefined ? isActive : lab.isActive;
        await lab.save();
        response.status(200).json({
            success: true,
            data: lab,
            message: "Lab updated successfully"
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

// delete Lab Data
exports.deleteLab = async (request, response) => {
    try {
        const { labId } = request.params;
        const lab = await Lab.findById(labId);
        if (!lab) {
            return response.status(404).json({
                success: false,
                data: "Lab not found",
                message: "Lab not found"
            });
        }
        // only delete if not assigned in any lecture
                const assignedLecture = await Lecture.findOne({ lab: labId });
                if (assignedLecture) {
                    return response.status(400).json({
                        success: false,
                        data: "Bad Request",
                        message: "Lab is assigned to a lecture and cannot be deleted"
                    });
                }
        // Remove lab from building's classrooms array
        const building = await Building.findById(lab.building);
        if (building) {
            building.Labs = building.Labs.filter(labIdInArray => labIdInArray.toString() !== labId);
            await building.save();
        }
        await lab.remove();
        response.status(200).json({
            success: true,
            data: "Lab deleted successfully",
            message: "Lab deleted successfully"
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

// get all Labs
exports.getAllLabs = async (request, response) => {
    try {
        const labs = await Lab.find().populate('building', 'name location');
        response.status(200).json({
            success: true,
            data: labs,
            message: "Labs fetched successfully"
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
// get Lab by Id
exports.getLabById = async (request, response) => {
    try {
        const { labId } = request.params;
        const lab = await Lab.findById(labId).populate('building', 'name location');
        if (!lab) {
            return response.status(404).json({
                success: false,
                data: "Lab not found",
                message: "Lab not found"
            });
        }

        response.status(200).json({
            success: true,
            data: lab,
            message: "Lab fetched successfully"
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

// get Labs by Building
exports.getLabsByBuilding = async (request, response) => {
    try {
        const { buildingId } = request.params;
        const building = await Building.findById(buildingId);
        if (!building) {
            return response.status(404).json({
                success: false,

                data: "Building not found",
                message: "Building not found"
            });
        }
        const labs = await Lab.find({ building: buildingId }).populate('building', 'name location');
        response.status(200).json({
            success: true,
            data: labs,

            message: "Labs fetched successfully"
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
// get active Labs
exports.getActiveLabs = async (request, response) => {
    try {
        const labs = await Lab.find({ isActive: true }).populate('building', 'name location');
        response.status(200).json({
            success: true,
            data: labs,
            message: "Active Labs fetched successfully"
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

// get inactive Labs
exports.getInactiveLabs = async (request, response) => {
    try {
        const labs = await Lab.find({ isActive: false }).populate('building', 'name location');
        response.status(200).json({

            success: true,
            data: labs,
            message: "Inactive Labs fetched successfully"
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

