const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const sendNotification = async (token, title, body, data = {}) => {
  try {
    await admin.messaging().send({
      token,
      notification: { title, body },
      data,
    });
    console.log("Notification sent successfully");
  } catch (err) {
    console.error("Error sending notification:", err);
  }
};

module.exports = { admin, sendNotification };
