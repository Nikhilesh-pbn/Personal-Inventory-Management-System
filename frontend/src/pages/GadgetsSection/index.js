import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import CustomLoader from "../../components/ui/Elements/customLoader";
import { notifyDelete } from "../../components/ui/Elements/customToast";
import "./index.css";

const ElectronicsAndGadgets = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/inventory/byCategory?category=electronics",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setItems(response.data);
      } catch (error) {
        console.error("Failed to fetch items:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [token]);
  const fetchItems = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/inventory/byCategory?category=electronics",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setItems(response.data);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const deleteItem = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5000/api/inventory/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setItems(items.filter((item) => item.id !== id));
      setLoading(false);
      fetchItems();
      notifyDelete("Item Deleted Successfully");
    } catch (error) {
      console.error("Failed to delete item:", error);
    }
  };

  const checkExpired = (expiryDate) => {
    if (!expiryDate) return "";
    const today = new Date();
    const exp = new Date(expiryDate);
    return exp < today ? "expired" : "";
  };

  return (
    <div className="inventory-card-wrapper">
      {items.length > 0 ? (
        items.map((item) => (
          <div className="inventory-card" key={item.item_id}>
            <img src={item.image_url} alt={item.name} />
            <div className="inventory-card-content">
              <h3 className="inventory-card-title">{item.name}</h3>
              <div className="inventory-card-details">
                <span className="detail-badge category-badge">
                  {item.category || "Uncategorized"}
                </span>
                <span className="detail-badge purchase-badge">
                  {item.purchase_date
                    ? `Purchased: ${formatDate(item.purchase_date)}`
                    : "Purchase N/A"}
                </span>
                <span
                  className={`detail-badge expiry-badge ${checkExpired(
                    item.expiry_date
                  )}`}
                >
                  {item.expiry_date
                    ? `Expiry: ${formatDate(item.expiry_date)}`
                    : "No expiry"}
                </span>
              </div>
              <div className="inventory-card-actions">
                <Link
                  to={`/detailsPage/${item.item_id}`}
                  className="action-btn view-btn"
                >
                  <i className="fas fa-eye"></i> View Details
                </Link>

                <button
                  className="action-btn delete-btn"
                  onClick={() => deleteItem(item.item_id)}
                >
                  <i className="fas fa-trash"></i> Delete
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="inventory-no-items-message">
          No items found. Go ahead and add some!
        </p>
      )}
      {loading && <CustomLoader />}
    </div>
  );
};

export default ElectronicsAndGadgets;
