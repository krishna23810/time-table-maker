const express = require('express');

const router = express.Router();

const { createBuildingData ,updateBuildingData , getAllBuildingData , getSingleBuildingData , deleteBuildingData} = require('../controllers/buildingController');

const {isAuthorization , isAdmin , isUser ,isGuest } = require("../middleware/AuthZ");

router.post("/createBuilding",isAuthorization,isAdmin,createBuildingData);
router.put("/updateBuilding/:id",isAuthorization,isAdmin,updateBuildingData);
router.get("/getAllBuildings",isAuthorization,isAdmin,getAllBuildingData);
router.get("/getSingleBuilding/:id",isAuthorization,isAdmin,getSingleBuildingData);
router.delete("/deleteBuilding/:id",isAuthorization,isAdmin,deleteBuildingData);



module.exports = router;
