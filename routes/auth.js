const express = require("express");
const router = express.Router();
const { logout, protect, sendOtp, verifyOtp, getMe } = require("../controllers/authController");

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

module.exports = router;
