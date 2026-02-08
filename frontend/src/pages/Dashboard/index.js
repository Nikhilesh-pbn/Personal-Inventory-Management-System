import React, { useState } from "react";
import Navbar from "../../components/DashboardComponents/Navbar";
import Leftpanel from "../../components/DashboardComponents/Leftpanel";
import Herosection from "../../components/DashboardComponents/Herosection";
import "./index.css";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [results, setResults] = useState([]);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);

  const handleConfirmLogout = () => {
    console.log("Logging out...");
    setShowLogoutConfirmation(false);
  };

  return (
    <div className="dashboard-container min-h-screen flex flex-col">
      <Navbar onResults={setResults} />
      <div className="dashboard-main">
        <Leftpanel
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={() => setShowLogoutConfirmation(true)}
        />
        <div className="hero">
          <Herosection activeTab={activeTab} searchResults={results} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
