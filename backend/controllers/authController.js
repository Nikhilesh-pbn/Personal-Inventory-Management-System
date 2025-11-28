const { findUserByEmail, createUser } = require("../models/userModel");
const db = require("../config/db");
const { sendEmail } = require("../utils/authhelper");
const { v4: uuidv4 } = require("uuid");
const {
  checkPassLength,
  validatePassword,
  generateJwtToken,
  comparePassword,
  hashThePassword,
} = require("../utils/authhelper");

exports.signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    const emailFormat = {
      to:email,
      subject:"Welcome to Nexus Inventory! Let's Get You Organized.",
      
    }
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    if (!checkPassLength(password)) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({
        message: "Password must include A-Z, a-z, 0-9 & special char",
      });
    }

    const hashedPassword = await hashThePassword(password);

    const userId = uuidv4();
    const newUser = await createUser(email, hashedPassword, userId);
    sendEmail();
    const token = generateJwtToken({ user_id: userId, email });

    res.status(201).json({
      success: true,
      token,
      user: { id: userId, email },
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error", error: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await comparePassword(email, password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = generateJwtToken(user);

    return res.status(200).json({
      success: true,
      token,
      user: { id: user.id, email: user.email },
    });
  } catch (e) {
    return res.status(500).json({ message: "Server error", error: e.message });
  }
};

exports.storeFcmToken = async (req, res) => {
  try {
    const { userId, fcmToken } = req.body;
    if (!userId || !fcmToken)
      return res.status(400).json({ msg: "Missing data" });

    await db.execute(
      `INSERT INTO user_tokens (id, user_id, fcm_token) 
       VALUES (?, ?, ?) 
       ON DUPLICATE KEY UPDATE fcm_token = ?`,
      [uuidv4(), userId, fcmToken, fcmToken]
    );

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
