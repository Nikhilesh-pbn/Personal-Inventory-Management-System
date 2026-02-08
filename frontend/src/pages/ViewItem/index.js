import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";
import { notifyDelete } from "../../components/ui/Elements/customToast"; // keep if you have it

const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const DeleteIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const CustomLoader = () => (
  <div className="loader-container">
    <div className="loader" />
  </div>
);

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchItemDetails = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/inventory/getItem/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setItem(data);
      } catch (err) {
        console.error("Fetch item failed:", err);
        setItem(null);
      } finally {
        setLoading(false);
      }
    };
    fetchItemDetails();
  }, [id, token]);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this item permanently?")) return;
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5000/api/inventory/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (typeof notifyDelete === "function")
        notifyDelete("Item Deleted Successfully");
      navigate("/");
    } catch (err) {
      console.error("Delete failed:", err);
      setLoading(false);
    }
  };

  const handleEdit = () => {
    navigate(`/editItem/${id}`);
  };

  if (loading) return <CustomLoader />;

  if (!item)
    return (
      <div className="not-found-container">
        <h2>Item Not Found</h2>
        <p>Sorry, we couldn't find the details for this item.</p>
        <Link to="/" className="btn btn-primary">
          Back to Inventory
        </Link>
      </div>
    );

  return (
    <div className="item-details-body">
      <div className="item-details-card">
        <div className="item-image-section">
          <img
            src={item.image_url || "/placeholder.png"}
            alt={item.item_name}
            className="item-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/placeholder.png";
            }}
          />
        </div>

        <div className="item-details-section">
          <div className="details-content">
            <span className="category">
              {(item.category || "Uncategorized").toUpperCase()}
            </span>
            <h1 className="item-name">{item.item_name}</h1>
            <p className="description">
              {item.description || "No description available."}
            </p>

            <div className="info-group">
              <div className="info-row">
                <svg
                  className="info-icon"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>
                  <strong>Purchase Date:</strong>{" "}
                  {formatDate(item.purchase_date)}
                </span>
              </div>

              <div className="info-row">
                <svg
                  className="info-icon"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 10.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>
                  <strong>Expiry Date:</strong> {formatDate(item.expiry_date)}
                </span>
              </div>
            </div>
          </div>

          <div className="actions-section">
            <div className="button-group">
              <button className="btn btn-primary" onClick={handleEdit}>
                <EditIcon />
                <span>Edit Item</span>
              </button>

              <button className="btn btn-danger" onClick={handleDelete}>
                <DeleteIcon />
                <span>Delete Item</span>
              </button>
            </div>

            <Link to="/" className="btn-back">
              &larr; Back to Inventory
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
