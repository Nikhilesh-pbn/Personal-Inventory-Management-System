const db = require("../config/db");
const { v4: uuidv4 } = require("uuid");
const { admin } = require("../config/firebase-admin");

exports.saveFcmToken = async (req, res) => {
  try {
    const { fcm_token } = req.body;

    const userId = req.user?.u_id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: user not found" });
    }

    const [rows] = await db.execute(
      "SELECT * FROM user_tokens WHERE user_id = ?",
      [userId]
    );

    if (rows.length > 0) {
      await db.execute(
        "UPDATE user_tokens SET fcm_token = ? WHERE user_id = ?",
        [fcm_token, userId]
      );
    } else {
      await db.execute(
        "INSERT INTO user_tokens (id, user_id, fcm_token) VALUES (UUID(), ?, ?)",
        [userId, fcm_token]
      );
    }

    res.json({ success: true, message: "FCM token saved" });
  } catch (err) {
    console.error("Error saving FCM token:", err);
    res.status(500).json({ error: "Failed to save FCM token" });
  }
};

exports.createNotification = async (userId, itemId, message) => {
  try {
    const notificationId = uuidv4();
    const query = `
      INSERT INTO notifications (notification_id, user_id, item_id, message, is_read)
      VALUES (?, ?, ?, ?, 0)
    `;
    await db.execute(query, [notificationId, userId, itemId, message]);

    const [rows] = await db.execute(
      "SELECT fcm_token FROM user_tokens WHERE user_id = ?",
      [userId]
    );

    if (rows.length > 0) {
      const fcmToken = rows[0].fcm_token;
      if (fcmToken) {
        const fcmMessage = {
          token: fcmToken,
          notification: {
            title: "Inventory Update",
            body: message,
          },
        };

        await admin.messaging().send(fcmMessage);
        console.log("FCM Notification sent successfully");
      }
    }

    return { success: true, notificationId };
  } catch (err) {
    console.error("Error creating notification:", err);
    throw err;
  }
};

exports.getUserNotifications = async (req, res) => {
  try {
    const u_id = req.user?.u_id;
    if (!u_id) {
      return res.status(401).json({ msg: "Unauthorized. User not found." });
    }

    const [rows] = await db.execute(
      "SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC",
      [u_id]
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching notifications:", err);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};

exports.clearAllNotifications = async (req, res) => {
  try {
    const u_id = req.user?.u_id;
    if (!u_id) {
      return res.status(401).json({ msg: "Unauthorized. User not found." });
    }

    await db.execute("DELETE FROM notifications WHERE user_id = ?", [u_id]);

    return res.status(200).json({ msg: "All notifications cleared" });
  } catch (error) {
    console.error("Error clearing notifications:", error);
    return res.status(500).json({ msg: "Server error" });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute(
      "UPDATE notifications SET is_read = 1 WHERE notification_id = ?",
      [id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error("Error marking notification as read:", err);
    res.status(500).json({ error: "Failed to update notification" });
  }
};
