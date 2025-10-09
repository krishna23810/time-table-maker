const express = require('express');

const router = express.Router();

const { createClass , updateClass , getAllClass , getClassByBuilding , deleteClass } = require('../controllers/classroomController');

const {isAuthorization , isAdmin , isUser ,isGuest } = require("../middleware/AuthZ");

router.post("/createClass",isAuthorization , isAdmin, createClass);
router.put("/updateClass/:id",isAuthorization , isAdmin, updateClass);
router.get("/getAllClass",isAuthorization , isUser, getAllClass);
router.get("/getClassByBuilding/:buildingId",isAuthorization , isUser, getClassByBuilding);
router.delete("/deleteClass/:id",isAuthorization , isAdmin, deleteClass);

module.exports = router;
