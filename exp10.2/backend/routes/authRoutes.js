const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashed });

  await user.save();
  res.json({ message: "User created" });
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ username });
  const isMatch = await bcrypt.compare(req.body.password, user.password);

  if (!isMatch) return res.status(400).json({ message: "Invalid" });

  const token = jwt.sign({ id: user._id }, "secretKey");
  res.json({ token });
});

module.exports = router;