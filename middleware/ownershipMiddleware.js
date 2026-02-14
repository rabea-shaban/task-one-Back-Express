const Post = require("../models/Post");

module.exports = async function (req, res, next) {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.userId.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    next();
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
