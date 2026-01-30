const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { createUser, findUser } = require("../models/userModel");
require("dotenv").config();

function signToken(user) {
  return jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
}

async function register(req, res) {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ message: "Username & password required" });

  const existing = await findUser(username);
  if (existing) return res.status(400).json({ message: "User exists" });

  const user = await createUser(username, password);
  const token = signToken(user);

  res.status(201).json({ token });
}

async function login(req, res) {
  const { username, password } = req.body;
  const user = await findUser(username);

  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken(user);
  res.json({ token });
}

module.exports = { register, login };