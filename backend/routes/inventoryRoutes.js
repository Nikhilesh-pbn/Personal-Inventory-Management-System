const express = require("express");
const { verifyToken } = require("../middlewares/authmiddleware");
const router = express.Router();
const {
  addInventoryItem,
  getAllInventoryItems,
  deleteItem,
} = require("../controllers/inventoryControllers");

router.post("/add", verifyToken, addInventoryItem);
router.get("/getAllInventoryItems", verifyToken, getAllInventoryItems);
router.delete("/delete/:id", verifyToken, deleteItem);

module.exports = router;
