const db = require("../config/db");
const { v4: uuidv4 } = require("uuid");

exports.findUserByEmail = async (email) => {
  const queryName = "SELECT * FROM users WHERE email = ?";
  const [rows] = await db.execute(queryName, [email]);
  return rows[0];
};

exports.createUser = async (email, hashedPassword, userId) => {
  await db.execute(
    "INSERT INTO users (email, password, user_id) VALUES (?, ?, ?)",
    [email, hashedPassword, userId]
  );

  // Return user object
  return { user_id: userId, email };
};

exports.findUserById = async (id) => {
  const queryName = "SELECT * FROM users WHERE user_id = ?";
  const [rows] = await db.execute(queryName, [id]);
  return rows[0];
};
