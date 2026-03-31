const express = require("express");
const router = express.Router();
const { getUsers, createUser } = require("../controllers/userController");

router.get("/users", getUsers);
router.post("/users", createUser);

// ✅ Health check (bắt buộc)
router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = router;