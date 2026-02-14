const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* GET all users */
router.get("/", auth, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

/* GET user by id */
router.get("/:id", auth, async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
});

/* POST create user */
router.post("/", async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

/* PUT */
router.put("/:id", auth, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(user);
});

/* PATCH */
router.patch("/:id", auth, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(user);
});

/* DELETE */
router.delete("/:id", auth, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;
