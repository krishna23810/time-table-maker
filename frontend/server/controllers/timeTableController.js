const { response, request } = require('express');
const TimeTable = require('../models/timeTable');

// Create TimeTable
exports.createTimeTable = async (req, res) => {
    try {
        const userId = req.user._id;
        console.log("userId from create timeTable",userId);

        const { courseName, shift, noOfLectures, lectures, isActive } = req.body;

        const timeTable = await TimeTable.create({courseName, shift, noOfLectures, lectures, createdBy:userId, isActive });
        
        res.status(201).json({
            success: true,
            data: timeTable,
            message: 'TimeTable created successfully'
        });

    } catch (error) {
        console.log("error in creating timeTable",error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// Update TimeTable
exports.updateTimeTable = async (req, res) => {
    try {
        const { timeTableId } = req.params;
        const { courseName, shift, noOfLectures, lectures, isActive } = req.body;
        const userId = req.user._id;
        const timeTable = await TimeTable.findById(timeTableId);
        if (!timeTable) {
            return res.status(404).json({
                success: false,
                data: "TimeTable not found",
                message: "TimeTable not found"
            });
        }
        // Update timeTable data
        timeTable.courseName = courseName || timeTable.courseName;

        timeTable.shift = shift || timeTable.shift;
        timeTable.noOfLectures = noOfLectures || timeTable.noOfLectures;
        timeTable.lectures = lectures || timeTable.lectures;
        timeTable.isActive = isActive !== undefined ? isActive : timeTable.isActive;
        await timeTable.save();
        res.status(200).json({
            success: true,
            data: timeTable,
            message: 'TimeTable updated successfully'
        });
    }
    catch (error) {
        console.log("error in updating timeTable", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// Delete TimeTable
exports.deleteTimeTable = async (req, res) => {
    try {
        const { timeTableId } = req.params;
        const timeTable = await TimeTable.findById(timeTableId);
        if (!timeTable) {
            return res.status(404).json({
                success: false,
                data: "TimeTable not found",
                message: "TimeTable not found"
            });
        }
        await timeTable.remove();
        res.status(200).json({
            success: true,
            data: "TimeTable deleted successfully"
        });
    } catch (error) {
        console.log("error in deleting timeTable", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// Get all TimeTables
exports.getAllTimeTables = async (req, res) => {
    try {
        const timeTables = await TimeTable.find();
        res.status(200).json({
            success: true,
            data: timeTables,
            message: "TimeTables fetched successfully"
        });
    } catch (error) {
        console.log("error in fetching all timeTables", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};
// Get TimeTable by Id
exports.getTimeTableById = async (req, res) => {
    try {
        const { timeTableId } = req.params;
        const timeTable = await TimeTable.findById(timeTableId);
        if (!timeTable) {
            return res.status(404).json({
                success: false,
                data: "TimeTable not found",

                message: "TimeTable not found"
            });
        }
        res.status(200).json({
            success: true,
            data: timeTable,
            message: "TimeTable fetched successfully"
        });
    }
    catch (error) {
        console.log("error in fetching timeTable by id", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}
// Get Active TimeTables
exports.getActiveTimeTables = async (req, res) => {
    try {
        const timeTables = await TimeTable.find({ isActive: true });
        res.status(200).json({
            success: true,
            data: timeTables,
            message: "Active TimeTables fetched successfully"
        });
    } catch (error) {
        console.log("error in fetching active timeTables", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });


    }
}

// Get Inactive TimeTables
exports.getInactiveTimeTables = async (req, res) => {
    try {
        const timeTables = await TimeTable.find({ isActive: false });
        res.status(200).json({
            success: true,
            data: timeTables,
            message: "Inactive TimeTables fetched successfully"
        });
    }
    catch (error) {
        console.log("error in fetching inactive timeTables", error);
        res.status(500).json(
            {

                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// Get TimeTables by Course Name
exports.getTimeTablesByCourseName = async (req, res) => {
    try {
        const { courseName } = req.params;
        const timeTables = await TimeTable.find({ courseName });
        if (timeTables.length === 0) {
            return res.status(404).json({
                success: false,
                data: "No TimeTables found for this course",
                message: "No TimeTables found for this course"
            });
        }

        res.status(200).json({
            success: true,
            data: timeTables,
            message: "TimeTables fetched successfully"
        });
    } catch (error) {
        console.log("error in fetching timeTables by course name", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}
// Get TimeTables by Shift
exports.getTimeTablesByShift = async (req, res) => {
    try {
        const { shift } = req.params;
        const timeTables = await TimeTable.find({ shift });
        if (timeTables.length === 0) {
            return res.status(404).json({
                success: false,
                data: "No TimeTables found for this shift",
                message: "No TimeTables found for this shift"

            });
        }
        res.status(200).json({
            success: true,
            data: timeTables,
            message: "TimeTables fetched successfully"
        });
    } catch (error) {
        console.log("error in fetching timeTables by shift", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }

}
// Get TimeTables by Created By user (User)
exports.getTimeTablesByCreatedByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const timeTables = await TimeTable.find({ createdBy: userId });
        if (timeTables.length === 0) {
            return res.status(404).json({
                success: false,
                data: "No TimeTables found for this user",
                message: "No TimeTables found for this user"
            });
        }
        res.status(200).json({
            success: true,
            data: timeTables,
            message: "TimeTables fetched successfully"
        });
    }
    catch (error) {
        console.log("error in fetching timeTables by createdBy", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }

}

