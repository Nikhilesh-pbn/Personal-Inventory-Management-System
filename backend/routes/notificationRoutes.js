const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationControllers");
const { verifyToken } = require(".././middlewares/authmiddleware");

router.get("/", verifyToken, notificationController.getUserNotifications);
router.delete(
  "/clear",
  verifyToken,
  notificationController.clearAllNotifications
);
router.put("/:id/read", verifyToken, notificationController.markAsRead);
router.post("/save-token", verifyToken, notificationController.saveFcmToken);

module.exports = router;
