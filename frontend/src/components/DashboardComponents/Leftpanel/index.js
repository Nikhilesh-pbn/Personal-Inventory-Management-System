import React, { useState, useEffect } from "react";
import { useLogout } from "../../../utils/index";
import "./index.css";

const icons = [
  {
    id: "allpersonalitems",
    icon: "fas fa-box-open",
    name: "All Personal Items",
    subitems: [
      { id: "viewall", name: "View All" },
      { id: "addnewitems", name: "Add New Items" },
      { id: "itemscategories", name: "Items Categories" },
      { id: "storagelocations", name: "Storage Locations" },
    ],
  },
  {
    id: "food&pantry",
    icon: "fas fa-utensils",
    name: "Food & Pantry",
    subitems: [
      { id: "expiryalerts", name: "Expiry Alerts" },
      { id: "pantrylists", name: "Pantry Lists" },
    ],
  },
  {
    id: "digitaldocuments",
    icon: "fas fa-file-alt",
    name: "Digital Documents",
    subitems: [
      { id: "certificates", name: "Certificates" },
      { id: "importantpapers", name: "Important Papers" },
      { id: "receipts&warranties", name: "Receipts & Warranties" },
    ],
  },
  { id: "photos&memories", icon: "fas fa-camera", name: "Photos & Memories" },
  {
    id: "electronics&gadgets",
    icon: "fas fa-laptop",
    name: "Electronics & Gadgets",
  },
  {
    id: "importantdates&remainders",
    icon: "fas fa-calendar-alt",
    name: "Important Dates",
  },
  {
    id: "reports&insights",
    icon: "fas fa-chart-pie",
    name: "Reports & Insights",
    subitems: [
      { id: "itemdistribution", name: "Item Distribution" },
      { id: "valuesummary", name: "Value Summary" },
    ],
  },
];

const Leftpanel = ({ activeTab, setActiveTab }) => {
  const [openMenus, setOpenMenus] = useState({});
  const logout = useLogout();
  useEffect(() => {
    setOpenMenus({ allpersonalitems: true });
    setActiveTab("viewall");
  }, [setActiveTab]);

  const toggleMenu = (id) => {
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="side-panel">
      <ul className="left-pannel">
        {icons.map(({ id, icon, name, subitems }) => (
          <li key={id} className="list-item">
            <div
              className={`flex list-items ${
                activeTab === id ? "active-tab" : ""
              } items-center justify-between rounded-lg cursor-pointer`}
              onClick={() => {
                if (subitems) toggleMenu(id);
                if (!subitems) setActiveTab(id);
              }}
            >
              <div className="flex items-center each-list gap-2">
                <i className={`${icon} icon`}></i>
                <span className="font-700 name">{name}</span>
              </div>
              {subitems && (
                <i
                  className={`icon fas each-list ${
                    openMenus[id] ? "fa-chevron-down" : "fa-chevron-right"
                  } text-sm`}
                ></i>
              )}
            </div>

            {subitems && openMenus[id] && (
              <ul className="left-panel">
                {subitems.map((each) => (
                  <li
                    key={each.id}
                    className={`sub-items ${
                      activeTab === each.id ? "active-tab" : ""
                    }`}
                    onClick={() => setActiveTab(each.id)}
                  >
                    {each.name}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <hr className="hr-line" />

      <div className="bottom-actions">
        <div className="action-item" title="Settings">
          <i className="fas fa-cogs action-icon"></i>
          <span className="action-text">System Settings</span>
        </div>

        <div className="action-item logout" title="Logout" onClick={logout}>
          <i className="fa-solid fa-right-from-bracket action-icon"></i>
          <span className="action-text">Logout</span>
        </div>
      </div>
    </div>
  );
};

export default Leftpanel;
