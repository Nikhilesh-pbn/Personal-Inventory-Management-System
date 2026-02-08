import React, { useState } from "react";
import axios from "axios";
import "./index.css";
import imageCompression from "browser-image-compression";

const AddInventoryItem = () => {
  const [itemName, setItemName] = useState("");
  const [itemDescription, setItemDescription] = useState("");
  const [category, setCategory] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [itemPhoto, setItemPhoto] = useState(null);
  const [fileName, setFileName] = useState("No file selected");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const token = localStorage.getItem("token");

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) {
      setItemPhoto(null);
      setFileName("No file selected");
      return;
    }

    const options = {
      maxSizeMB: 5,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };

    try {
      const compressedFile = await imageCompression(file, options);
      setItemPhoto(compressedFile);
      setFileName(compressedFile.name);
    } catch (error) {
      console.error("Error compressing image:", error);
      setMessage("Error compressing image. Please try another file.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!itemName || !itemDescription || !itemPhoto) {
      setMessage("Please fill out name, description, and select a photo.");
      return;
    }

    const formData = new FormData();
    formData.append("itemName", itemName);
    formData.append("itemDescription", itemDescription);
    formData.append("itemPhoto", itemPhoto);
    formData.append("itemCategory", category || null);
    formData.append("itemPurchaseDate", purchaseDate || null);
    formData.append("itemExpiryDate", expiryDate || null);

    try {
      setIsLoading(true);
      setMessage("Uploading...");
      const response = await axios.post(
        "http://localhost:5000/api/inventory/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage(response.data.msg);

      setItemName("");
      setItemDescription("");
      setCategory("");
      setPurchaseDate("");
      setExpiryDate("");
      setItemPhoto(null);
      setFileName("No file selected");
    } catch (error) {
      console.error("Error uploading item:", error);
      setMessage("Upload failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="inventory-form-wrapper">
      <div className="inventory-form-card">
        <h2 className="form-title">Add New Item</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-panel-card">
            <h2 className="panel-title">Basic Information</h2>
            <div className="form-row-grid">
              <div className="form-group">
                <label htmlFor="itemName" className="form-label">
                  Item Name*
                </label>
                <input
                  type="text"
                  id="itemName"
                  className="form-input"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="e.g., Sony WH-1000XM4 Headphones"
                />
              </div>

              {/* ✅ Fixed Category Dropdown */}
              <div className="form-group">
                <label htmlFor="category" className="form-label">
                  Category*
                </label>
                <select
                  id="category"
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">-- Select Category --</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Photos">Photos</option>
                  <option value="Documents">Documents</option>
                  <option value="Food">Food</option>
                  <option value="Others">Others</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="itemDescription" className="form-label">
                Description
              </label>
              <textarea
                id="itemDescription"
                rows="3"
                className="form-textarea"
                value={itemDescription}
                onChange={(e) => setItemDescription(e.target.value)}
                placeholder="e.g., Black, noise-cancelling, with case"
              ></textarea>
            </div>
          </div>

          <div className="form-panel-card">
            <h2 className="panel-title">File & Photo Upload</h2>
            <div className="file-upload-container">
              <label htmlFor="dropzone-file" className="file-dropzone-label">
                <div className="file-dropzone-content">
                  <i className="fas fa-cloud-upload-alt file-upload-icon"></i>
                  <p className="file-upload-text-main">
                    <span className="font-semibold">Click to upload</span> or
                    drag and drop
                  </p>
                  <p className="file-upload-text-secondary">
                    PNG, JPG, PDF (MAX. 5MB)
                  </p>
                </div>
                <input
                  id="dropzone-file"
                  type="file"
                  className="file-input-hidden"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          </div>

          <div className="form-panel-card">
            <h2 className="panel-title">Additional Details</h2>
            <div className="form-row-grid">
              <div className="form-group">
                <label htmlFor="purchaseDate" className="form-label">
                  Purchase Date(optional)
                </label>
                <input
                  type="date"
                  id="purchaseDate"
                  className="form-input"
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="expiryDate" className="form-label">
                  Expiry Date(optional)
                </label>
                <input
                  type="date"
                  id="expiryDate"
                  className="form-input"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex-end-row">
            <button
              type="submit"
              className="submit-button"
              disabled={isLoading}
            >
              {isLoading ? "Uploading..." : "Add Item to Inventory"}
            </button>
          </div>
        </form>
        {message && <p className="feedback-message">{message}</p>}
      </div>
    </div>
  );
};

export default AddInventoryItem;
