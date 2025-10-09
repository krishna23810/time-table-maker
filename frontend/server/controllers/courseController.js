const User = require('../models/user');
const Building = require('../models/building');
const Classroom = require('../models/Classroom');
const Course = require("../models/course");

exports.createCourse = async (req, res) => {
    try{
        const { name, semester, year, section, strength, timeTable, isActive } = req.body;
        const userId = req.user._id;

        // Check if the timeTable exists
        const existingTimeTable = await TimeTable.findById(timeTable);
        if (!existingTimeTable) {
            return res.status(404).json({
                success: false,
                data: "TimeTable not found",
            });
        }

        const course = new Course({
            name,
            semester,
            year,
            createdBy: userId,
            section,
            strength,
            timeTable: existingTimeTable._id,
            isActive,
            createdBy: userId
        });

        await course.save();

        res.status(201).json({
            success: true,
            data: course
        });
    }
    catch(error){
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// update course
exports.updateCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { name, semester, year, section, strength, timeTable, isActive } = req.body;
        const userId = req.user._id;
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        // Check if the timeTable exists
        const existingTimeTable = await TimeTable.findById(timeTable);
        if (!existingTimeTable) {
            return res.status(404).json({
                success: false,
                data: "TimeTable not found",
            });
        }
        course.name = name || course.name;
        course.semester = semester || course.semester;
        course.year = year || course.year;
        course.section = section || course.section;
        course.strength = strength || course.strength;
        course.timeTable = existingTimeTable._id || course.timeTable;
        course.isActive = isActive !== undefined ? isActive : course.isActive;
        course.updatedBy = userId;
        await course.save();
        res.status(200).json({
            success: true,
            data: course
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

// delete course
exports.deleteCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        await course.remove();
        res.status(200).json({
            success: true,
            data: "Course deleted successfully"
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

// get all courses
exports.getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: courses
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

// get course by id
exports.getCourseById = async (req, res) => {
    try {
        const { courseId } = req.params;
        const course = await Course.findById(courseId).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        res.status(200).json({
            success: true,
            data: course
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

// get courses by user
exports.getCoursesByUser = async (req, res) => {
    try {
        const userId = req.user._id;
        const courses = await Course.find({ createdBy: userId }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: courses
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
// get courses by semester and year
exports.getCoursesBySemesterAndYear = async (req, res) => {
    try {
        const { semester, year } = req.params;
        const courses = await Course.find({ semester, year }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: courses
        });
    }
    catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};
// get active courses
exports.getActiveCourses = async (req, res) => {
    try {
        const courses = await Course.find({ isActive: true }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: courses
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

// get inactive courses
exports.getInactiveCourses = async (req, res) => {
    try {
        const courses = await Course.find({ isActive: false }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: courses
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


