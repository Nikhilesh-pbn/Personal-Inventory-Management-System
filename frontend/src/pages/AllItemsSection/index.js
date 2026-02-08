import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import CustomLoader from "../../components/ui/Elements/customLoader";
import { notifyDelete } from "../../components/ui/Elements/customToast";
import "./index.css";

const AllItemsSection = ({ searchResults = [] }) => {
  const [allItems, setAllItems] = useState([]);

  const [displayedItems, setDisplayedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    if (Array.isArray(searchResults) && searchResults.length > 0) {
      setDisplayedItems(searchResults);
    } else {
      setDisplayedItems(allItems);
    }
  }, [searchResults, allItems]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "http://localhost:5000/api/inventory/getAllInventoryItems",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.items || response.data.results || [];

      setAllItems(data);

      if (!Array.isArray(searchResults) || searchResults.length === 0) {
        setDisplayedItems(data);
      }
    } catch (error) {
      console.error("Failed to fetch items:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5000/api/inventory/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      await fetchItems();
      notifyDelete("Item Deleted Successfully");
    } catch (error) {
      console.error("Failed to delete item:", error);
      setLoading(false);
    }
  };

  const getExpiryStatus = (expiryDate) => {
    if (!expiryDate) return null;
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) return { text: "Expired", class: "expired" };
    if (diffDays <= 7) return { text: `${diffDays}d left`, class: "warning" };
    return null;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="inventory-container">
      <div className="inventory-header">
        <h2>My Inventory</h2>
        <Link to="/addItem" className="add-btn">
          + Add Item
        </Link>
      </div>

      {loading && <CustomLoader />}

      {!loading && displayedItems.length === 0 && (
        <div className="empty-box">
          <p>No items found. Start adding your items!</p>
        </div>
      )}

      <div className="product-grid">
        {!loading &&
          displayedItems.map((item) => {
            const expiryStatus = getExpiryStatus(item.expiry_date);
            return (
              <div className="product-card" key={item.item_id}>
                <div className="product-image">
                  <img
                    src={item.image_url || "/placeholder.png"}
                    alt={item.item_name}
                    onError={(e) => (e.target.src = "/placeholder.png")}
                  />
                  {expiryStatus && (
                    <span className={`expiry-tag ${expiryStatus.class}`}>
                      {expiryStatus.text}
                    </span>
                  )}
                </div>

                <div className="product-info">
                  <div className="product-title">{item.item_name}</div>
                  <p className="product-description">
                    {item.description && item.description.length > 80
                      ? item.description.slice(0, 80) + "..."
                      : item.description}
                  </p>

                  <div className="product-meta">
                    <span className="category">
                      {item.category || "Uncategorized"}
                    </span>
                    {item.expiry_date && (
                      <span className="expiry-date">
                        Exp: {formatDate(item.expiry_date)}
                      </span>
                    )}
                  </div>

                  <div className="product-actions">
                    <Link
                      to={`/detailsPage/${item.item_id}`}
                      className="btn-primary"
                    >
                      View
                    </Link>
                    <Link to={`/editItem/${item.item_id}`} className="btn-edit">
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteItem(item.item_id)}
                      className="btn-secondary"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default AllItemsSection;
