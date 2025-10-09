const express = require('express');

const router = express.Router();

const { createLab ,updateLab , deleteLab , getAllLabs , getLabById , getLabsByBuilding, getActiveLabs ,getInactiveLabs } = require('../controllers/labController');

const {isAuthorization , isAdmin , isUser ,isGuest } = require("../middleware/AuthZ");

router.post("/CreateLab",isAuthorization,isAdmin,createLab);
router.put("/UpdateLab/:labId", isAuthorization, isAdmin, updateLab);
router.delete("/DeleteLab/:labId", isAuthorization, isAdmin, deleteLab);
router.get("/GetAllLabs", isAuthorization, isUser, getAllLabs);
router.get("/GetLabById/:labId", isAuthorization, isUser, getLabById);
router.get("/GetLabsByBuilding/:buildingId", isAuthorization, isUser, getLabsByBuilding);
router.get("/GetActiveLabs", isAuthorization, isUser, getActiveLabs);
router.get("/GetInactiveLabs", isAuthorization, isUser, getInactiveLabs);   




module.exports = router;
