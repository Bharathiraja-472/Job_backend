const express = require("express");
const {
  registerUser,
  loginUser,
  registerRecruiter,
  loginRecruiter,
} = require("../controllers/authController");

const router = express.Router();

// USER
router.post("/user/register", registerUser);
router.post("/user/login", loginUser);

// RECRUITER
router.post("/recruiter/register", registerRecruiter);
router.post("/recruiter/login", loginRecruiter);

module.exports = router;
