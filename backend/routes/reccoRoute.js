// routes/reccoRoute.js
const express = require("express");
const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");
const { getRecommendation, getFoodRecommendation, getMusicRecommendation, getMusic, getFood, getActivityDataFunc, getMetrics } = require("../controllers/reccoController");

const router = express.Router();

router.route("/recco").post(getRecommendation);
router.route("/foodrecco").post(getFoodRecommendation);
router.route("/musicrecco").post(getMusicRecommendation);
router.route("/music").get(getMusic);
router.route("/food").get(getFood);
router.route("/activityfunc").get(getActivityDataFunc);
router.route("/send/recommendations").post(getMetrics);

module.exports = router;
    