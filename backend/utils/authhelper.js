const jwt = require("jsonwebtoken");
const db = require("../config/db");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const { findUserByEmail } = require("../models/userModel");

exports.checkPassLength = (pass) => {
  if (pass.length >= 6) {
    return true;
  } else {
    return false;
  }
};

exports.validatePassword = (pass) => {
  const hasUpperLetter = /[A-Z]/.test(pass);
  const hasLowerLetter = /[a-z]/.test(pass);
  const hasNumber = /\d/.test(pass);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
  if (hasUpperLetter && hasLowerLetter && hasNumber && hasSpecial) {
    return true;
  } else {
    return false;
  }
};

exports.hashThePassword = async (pass) => {
  const hashPass = await bcrypt.hash(pass, 12);
  return hashPass;
};

exports.comparePassword = async (email, pass) => {
  const isUser = await findUserByEmail(email);
  if (!isUser) return false;

  const hashedPassword = isUser.password;
  const isPassmatch = await bcrypt.compare(pass, hashedPassword);
  return isPassmatch;
};

exports.generateJwtToken = (currUser) => {
  let token = jwt.sign(
    { u_id: currUser.user_id, email: currUser.email },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
  return { token };
};

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendEmail = async (to, subject, html, photoUrl = null) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    html: photoUrl
      ? `${html}<br><img src="${photoUrl}" alt="Item photo" style="max-width:300px;"/>`
      : html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
  } catch (err) {
    console.error("Email error:", err);
  }
};
