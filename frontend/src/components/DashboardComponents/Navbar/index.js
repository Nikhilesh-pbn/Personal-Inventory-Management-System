import React, { useState, useEffect } from "react";
import "./index.css";
import Notifications from "../../ui/Notifications";

const Searchbar = ({ onResults }) => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (query.trim() === "") {
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(
          `http://localhost:5000/api/inventory/search?q=${encodeURIComponent(
            query
          )}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        setItems(data);
        onResults(data);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query, token]);

  return (
    <div className="search-container">
      <i className="fas fa-search mr-3"></i>
      <input
        type="text"
        placeholder="Search all personal items, documents, photos, food..."
        className="global-search text-text-color"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {loading && <div className="loader-mini"></div>}
      <button className="ad-btn">Advanced Search</button>
    </div>
  );
};

const Navbar = ({ onResults }) => {
  return (
    <nav className="nav-bar-container">
      <div className="logo-container">
        <i className="fas fa-archive text-primary logo-personal"></i>
        <h1 className="logo-text">Nexus Personal Inventory</h1>
      </div>

      <Searchbar onResults={onResults} />

      <Notifications />
    </nav>
  );
};

export default Navbar;
