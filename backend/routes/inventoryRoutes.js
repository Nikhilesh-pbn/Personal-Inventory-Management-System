const express = require("express");
const { verifyToken } = require("../middlewares/authmiddleware");
const router = express.Router();
const {
  addInventoryItem,
  getAllInventoryItems,
  deleteItem,
  getItemById,
  fetchByCategory,
  searchItems,
} = require("../controllers/inventoryControllers");

router.post("/add", verifyToken, addInventoryItem);
router.get("/getItem/:id", verifyToken, getItemById);
router.get("/search", verifyToken, searchItems);
router.get("/byCategory", verifyToken, fetchByCategory);
router.get("/getAllInventoryItems", verifyToken, getAllInventoryItems);
router.delete("/delete/:id", verifyToken, deleteItem);

module.exports = router;
