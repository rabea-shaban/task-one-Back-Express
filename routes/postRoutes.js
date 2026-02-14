const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/authMiddleware");
const ownership = require("../middleware/ownershipMiddleware");

const router = express.Router();

/* GET all posts with populate */
router.get("/", async (req, res) => {
  const posts = await Post.find().populate("userId", "name email");
  res.json(posts);
});

/* GET post by id */
router.get("/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.json(post);
});

/* CREATE post */
router.post("/", auth, async (req, res) => {
  const post = await Post.create({
    title: req.body.title,
    content: req.body.content,
    userId: req.user.id,
  });
  res.status(201).json(post);
});

/* UPDATE post */
router.put("/:id", auth, async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(post);
});

/* PATCH post */
router.patch("/:id", auth, async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(post);
});

/* DELETE post (OWNER ONLY) */
router.delete("/:id", auth, ownership, async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted successfully" });
});

module.exports = router;
