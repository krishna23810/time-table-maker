const express = require('express');

const router = express.Router();

const { createCourse ,updateCourse , deleteCourse , getAllCourses, getCourseById , getCoursesByUser , getCoursesBySemesterAndYear , getActiveCourses , getInactiveCourses } = require('../controllers/courseController');

const {isAuthorization , isAdmin , isUser ,isGuest } = require("../middleware/AuthZ");

router.post("/CreateCourse",isAuthorization , isUser, createCourse);
router.put("/UpdateCourse/:courseId", isAuthorization, isUser, updateCourse);
router.delete("/DeleteCourse/:courseId", isAuthorization, isUser, deleteCourse);
router.get("/GetAllCourses", isAuthorization, isUser, getAllCourses);
router.get("/GetCourseById/:courseId", isAuthorization, isUser, getCourseById);
router.get("/GetCoursesByUser", isAuthorization, isUser, getCoursesByUser);
router.get("/GetCoursesBySemesterAndYear/:semester/:year", isAuthorization, isUser, getCoursesBySemesterAndYear);
router.get("/GetActiveCourses", isAuthorization, isUser, getActiveCourses);
router.get("/GetInactiveCourses", isAuthorization, isUser, getInactiveCourses);

module.exports = router;
