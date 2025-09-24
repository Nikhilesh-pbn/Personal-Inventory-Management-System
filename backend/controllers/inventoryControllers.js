const cloudinary = require("../config/cloudinary");
const { createNotification } = require("./notificationControllers");
const { sendEmail } = require("../utils/authhelper");
const { findUserById } = require("../models/userModel");
const db = require("../config/db");
const { v4: uuidv4 } = require("uuid");

/**
 * @desc    Add a new inventory item with a photo
 * @route   POST /api/inventory/add
 * @access  Private
 */
const addInventoryItem = async (req, res) => {
  try {
    const {
      itemName,
      itemDescription,
      itemCategory,
      itemPurchaseDate,
      itemExpiryDate,
    } = req.body;

    // Get logged-in user ID from JWT
    const u_id = req.user?.u_id;
    if (!u_id) {
      return res.status(401).json({ msg: "Unauthorized. User not found." });
    }

    const photo = req.files?.itemPhoto || null;

    if (!itemName || !itemDescription || !photo) {
      return res
        .status(400)
        .json({ msg: "Please provide name, description, and a photo." });
    }

    // Upload photo to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(photo.tempFilePath, {
      folder: "inventory_items",
    });
    const photoLink = uploadResult.secure_url;

    // Generate UUID for item_id
    const itemId = uuidv4();

    const sql = `
      INSERT INTO items 
        (item_id, item_name, user_id, description, purchase_date, expiry_date, category, image_url, created_at) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
    `;

    await db.execute(sql, [
      itemId,
      itemName,
      u_id,
      itemDescription,
      itemPurchaseDate,
      itemExpiryDate,
      itemCategory,
      photoLink,
    ]);

    await createNotification(
      u_id,
      itemId,
      `Item "${itemName}" has been added to your inventory.`
    );

    const user = await findUserById(u_id);
    if (user?.email) {
      await sendEmail(
        user.email,
        "New Item Added",
        `<p>Hi,</p><p>You just added a new item: <b>${itemName}</b></p>`,
        photoLink
      );
    }

    res.status(201).json({
      success: true,
      msg: "Item added successfully!",
      newItemId: itemId,
      imageUrl: photoLink,
      emailSent: !!user?.email,
    });
  } catch (error) {
    console.error("Error adding new item:", error);
    res.status(500).json({ msg: "Server error." });
  }
};

/**
 * @desc    Get all inventory items for logged-in user
 * @route   GET /api/inventory
 * @access  Private
 */
const getAllInventoryItems = async (req, res) => {
  try {
    const u_id = req.user?.u_id;
    if (!u_id) {
      return res.status(401).json({ msg: "Unauthorized. User not found." });
    }

    const sql =
      "SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC";
    const [rows] = await db.execute(sql, [u_id]);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching inventory items:", error);
    res.status(500).json({ msg: "Server error." });
  }
};

/**
 * @desc    Delete an inventory item by ID
 * @route   DELETE /api/inventory/delete/:id
 * @access  Private
 */
const deleteItem = async (req, res) => {
  try {
    const u_id = req.user?.u_id;
    if (!u_id) {
      return res.status(401).json({ msg: "Unauthorized. User not found." });
    }

    const { id } = req.params;

    // Fetch the item to delete
    const [itemRows] = await db.execute(
      "SELECT item_name, image_url, user_id FROM items WHERE item_id = ?",
      [id]
    );

    if (itemRows.length === 0) {
      return res.status(404).json({ msg: "Item not found." });
    }

    // Ensure user owns the item
    if (itemRows[0].user_id !== u_id) {
      return res
        .status(403)
        .json({ msg: "Forbidden. Cannot delete this item." });
    }

    // Delete image from Cloudinary
    const imageUrl = itemRows[0].image_url;
    const publicId = imageUrl.split("/").pop().split(".")[0];
    const fullPublicId = `inventory_items/${publicId}`;
    await cloudinary.uploader.destroy(fullPublicId);

    await createNotification(
      u_id,
      id,
      `Item "${itemRows[0].item_name}" has been deleted from your inventory.`
    );

    await db.execute("DELETE FROM items WHERE item_id = ?", [id]);

    res.status(200).json({ msg: "Item deleted successfully." });
  } catch (error) {
    console.error("Error deleting item:", error);
    res.status(500).json({ msg: "Server error." });
  }
};

module.exports = {
  addInventoryItem,
  getAllInventoryItems,
  deleteItem,
};
