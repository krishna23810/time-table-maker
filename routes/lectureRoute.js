const express = require('express');

const router = express.Router();

const { createLecture , updateLecture, deleteLecture , getAllLectures , getLectureById , getLecturesByTimeTable , getActiveLectures , getInactiveLectures} = require('../controllers/lectureController');

const {isAuthorization , isAdmin , isUser ,isGuest } = require("../middleware/AuthZ");

router.post("/CreateLecture",isAuthorization,isUser,createLecture);
router.put("/UpdateLecture/:lectureId", isAuthorization, isUser, updateLecture);
router.delete("/DeleteLecture/:lectureId", isAuthorization, isUser, deleteLecture);
router.get("/GetAllLectures", isAuthorization, isUser, getAllLectures);
router.get("/GetLectureById/:lectureId", isAuthorization, isUser, getLectureById);
router.get("/GetLecturesByTimeTable/:timeTableId", isAuthorization, isUser, getLecturesByTimeTable);
router.get("/GetActiveLectures", isAuthorization, isUser, getActiveLectures);
router.get("/GetInactiveLectures", isAuthorization, isUser, getInactiveLectures);




module.exports = router;
