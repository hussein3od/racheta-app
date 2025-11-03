const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

router.post("/request-otp", async (req, res) => {
  try {
    const { phone } = req.body;
    const admin = await authController.loginOrRegister(phone);
    res.json({
      message: "OTP sent successfully",
      otp: admin.otp,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const admin = await authController.verifyOtp(phone, otp);
    res.json({ message: "Login successful", admin });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
