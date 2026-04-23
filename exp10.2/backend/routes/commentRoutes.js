const router = require("express").Router();
const Comment = require("../models/Comment");
const auth = require("../middleware/auth");
router.post("/", auth, async (req, res) => {
  const comment = new Comment({
    text: req.body.text,
    post: req.body.postId,
    user: req.user.id
  });

  await comment.save();
  res.json(comment);
});

router.get("/:postId", async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate("user", "username");

  res.json(comments);
});

module.exports = router;