const express = require('express');

const router = express.Router();

const { createTimeTable, updateTimeTable , deleteTimeTable, getAllTimeTables , getTimeTableById , getActiveTimeTables , getInactiveTimeTables , getTimeTablesByCourseName , getTimeTablesByShift , getTimeTablesByCreatedByUser} = require('../controllers/timeTableController');

const {isAuthorization , isAdmin , isUser ,isGuest } = require("../middleware/AuthZ");

router.post("/CreateTimeTable",isAuthorization,isUser,createTimeTable);
router.put("/UpdateTimeTable/:timeTableId", isAuthorization, isUser, updateTimeTable);
router.delete("/DeleteTimeTable/:timeTableId", isAuthorization, isUser, deleteTimeTable);
router.get("/GetAllTimeTables", isAuthorization, isUser, getAllTimeTables);
router.get("/GetTimeTableById/:timeTableId", isAuthorization, isUser, getTimeTableById);
router.get("/GetActiveTimeTables", isAuthorization, isUser, getActiveTimeTables);
router.get("/GetInactiveTimeTables", isAuthorization, isUser, getInactiveTimeTables);
router.get("/GetTimeTablesByCourseName/:courseName", isAuthorization, isUser, getTimeTablesByCourseName);
router.get("/GetTimeTablesByCreatedByUser/:shift", isAuthorization, isUser, getTimeTablesByCreatedByUser);
router.get("/GetTimeTablesByCreatedBy", isAuthorization, isUser, getTimeTablesByCreatedBy);




module.exports = router;
