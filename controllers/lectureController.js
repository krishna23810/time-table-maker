const express = require('express');
const Lecture = require('../models/lecture');
const Classroom = require('../models/Classroom');
const Lab = require('../models/lab');
const TimeTable = require('../models/timeTable');

exports.createLecture = async (req, res) => {
    try {
        const { title, duration, scheduledAt, day, leactureType, classroom, lab, timeTableId, isActive } = req.body;
        const userId = req.user._id;
        // Create a new lecture
        const lecture = await Lecture.create({ title, duration, teacher:userId, scheduledAt, day, leactureType, classroom, lab, timeTableId, isActive });

        // Add the lecture ID to the corresponding TimeTable's lectures array and also check if the timeTableId is valid and classroom or lab is provided based on lecture type
        if(leactureType === 'Classroom') {
            const classroomExists = await Classroom.findById(classroom);
            if (!classroomExists) {
                return res.status(400).json({
                    success: false,
                    message: "Classroom does not exist"
                });
            }
        }
        else if(leactureType === 'Lab') {
            const labExists = await Lab.findById(lab);
            if (!labExists) {
                return res.status(400).json({
                    success: false,
                    message: "Lab does not exist"
                });
            }
        }
        const timeTable = await TimeTable.findById(timeTableId);
        if (timeTable) {
            timeTable.lectures.push(lecture._id);
            await timeTable.save();
        }
        else {
            return res.status(404).json({
                success: false,
                data: null,
                message: 'TimeTable not found'
            });
        }
        res.status(201).json({
            success: true,
            data: lecture,
            message: 'Lecture created successfully'
        });
    } catch (error) {
        console.log("error in creating lecture", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// Update Lecture
exports.updateLecture = async (req, res) => {
    try {
        const { lectureId } = req.params;
        const { title, duration, scheduledAt, day, leactureType, classroom, lab, timeTableId, isActive } = req.body;
        const userId = req.user._id;
        const lecture = await Lecture.findById(lectureId);
        if (!lecture) {
            return res.status(404).json({
                success: false,
                data: "Lecture not found",
                message: "Lecture not found"
            });
        }
        // Update lecture data
        lecture.title = title || lecture.title;
        lecture.duration = duration || lecture.duration;
        lecture.scheduledAt = scheduledAt || lecture.scheduledAt;
        lecture.day = day || lecture.day;
        lecture.leactureType = leactureType || lecture.leactureType;
        lecture.classroom = classroom || lecture.classroom;
        lecture.lab = lab || lecture.lab;

        lecture.timeTableId = timeTableId || lecture.timeTableId;
        lecture.isActive = isActive !== undefined ? isActive : lecture.isActive;
        await lecture.save();
        res.status(200).json({
            success: true,
            data: lecture,
            message: "Lecture updated successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}
// Delete Lecture
exports.deleteLecture = async (req, res) => {
    try {
        const { lectureId } = req.params;
        const lecture = await Lecture.findById(lectureId);
        if (!lecture) {
            return res.status(404).json({
                success: false,
                data: "Lecture not found",
                message: "Lecture not found"
            });
        }
        await lecture.remove();
        res.status(200).json({
            success: true,
            data: "Lecture deleted successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// Get all lectures
exports.getAllLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find().populate('teacher', 'name email').populate('classroom').populate('lab').populate('timeTableId');
        res.status(200).json({
            success: true,
            data: lectures,
            message: "Lectures fetched successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};
// Get lecture by Id
exports.getLectureById = async (req, res) => {
    try {
        const { lectureId } = req.params;
        const lecture = await Lecture.findById(lectureId).populate('teacher', 'name email').populate('classroom').populate('lab').populate('timeTableId');
        if (!lecture) {
            return res.status(404).json({
                success: false,
                data: "Lecture not found",
                message: "Lecture not found"
            });
        }
        res.status(200).json({
            success: true,
            data: lecture,
            message: "Lecture fetched successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// Get lectures by TimeTable Id
exports.getLecturesByTimeTable = async (req, res) => {
    try {
        const { timeTableId } = req.params;
        const lectures = await Lecture.find({ timeTableId }).populate('teacher', 'name email').populate('classroom').populate('lab').populate('timeTableId');
        res.status(200).json({
            success: true,  
            data: lectures,
            message: "Lectures fetched successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};
// Get Active Lectures
exports.getActiveLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find({ isActive: true }).populate('teacher', 'name email').populate('classroom').populate('lab').populate('timeTableId');
        res.status(200).json({
            success: true,
            data: lectures,
            message: "Active Lectures fetched successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// Get Inactive Lectures
exports.getInactiveLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find({ isActive: false }).populate('teacher', 'name email').populate('classroom').populate('lab').populate('timeTableId');
        res.status(200).json({
            success: true,
            data: lectures,
            message: "Inactive Lectures fetched successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

