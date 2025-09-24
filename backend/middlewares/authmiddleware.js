const jwt = require("jsonwebtoken");
const { authPlugins } = require("mysql2");
const { loginSchema } = require("../schema");

exports.inputsValidators = (req, res, next) => {
  let { error } = loginSchema.validate(req.body);
  if (error) {
    const { details } = error;
    const { message } = details[0];

    return res.status(400).send(message);
  } else {
    next();
  }
};

exports.verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader)
      return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];
    if (!token)
      return res.status(401).json({ message: "Invalid token format" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT Error:", err.message); // prints malformed
    return res.status(401).json({ message: "Unauthorized. Invalid token" });
  }
};
