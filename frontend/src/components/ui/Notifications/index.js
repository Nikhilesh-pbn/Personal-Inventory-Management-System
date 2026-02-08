import React, { useState, useEffect, useRef } from "react";
import { notifySuccess, notifyDelete } from "../Elements/customToast";
import {
  requestForToken,
  onMessageListener,
} from "../../../config/firebase-messaging";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const barRef = useRef(null);

  const userToken = localStorage.getItem("token");

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/notifications`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });
      const data = await res.json();
      const withFlag = data.map((each) => ({ ...each, removing: false }));
      setNotifications(withFlag);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  const saveFcmToken = async (token) => {
    try {
      await fetch("http://localhost:5000/api/notifications/save-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify({ fcm_token: token }),
      });
    } catch (err) {
      console.error("Error saving FCM token:", err);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await fetch(
        `http://localhost:5000/api/notifications/${notificationId}/read`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      setNotifications((prev) =>
        prev.map((n) =>
          n.notification_id === notificationId ? { ...n, is_read: 1 } : n
        )
      );
    } catch (err) {
      console.error("Error marking notification as read:", err);
    }
  };

  useEffect(() => {
    const registerToken = async () => {
      const token = await requestForToken();
      console.log("FCM Token:", token);
      if (token) saveFcmToken(token);
    };
    registerToken();

    const unsubscribe = onMessageListener()
      .then((payload) => {
        if (payload?.notification?.title && payload?.notification?.body) {
          const newNotification = {
            notification_id: Date.now(),
            message: `${payload.notification.title}: ${payload.notification.body}`,
            is_read: 0,
            created_at: new Date(),
          };
          setNotifications((prev) => [newNotification, ...prev]);
        }
      })
      .catch((err) => console.log("FCM listener error:", err));
  }, []);

  const toggleBar = () => {
    if (!open) fetchNotifications();
    setOpen(!open);
  };

  const removeNotification = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, removing: true } : n))
    );

    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 400);
  };
  const clearAll = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/notifications/clear",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
          },
        }
      );
      console.log(response);
      if (response.ok) {
        removeNotification();
        notifySuccess("All notifications cleared");
      } else {
        const text = await response.text();
        console.error("Error clearing notifications:", text);
      }
    } catch (err) {
      console.error("Error clearing notifications:", err);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className="notification-wrapper">
      <div className="notification-icon-container" onClick={toggleBar}>
        <i className="fas fa-bell notification-icon"></i>
        {notifications.some((n) => n.is_read === 0) && (
          <span className="badge">
            {notifications.filter((n) => n.is_read === 0).length}
          </span>
        )}
      </div>

      {open && (
        <div className="notification-dropdown" ref={barRef}>
          <div className="header-container">
            <h2 className="notification-title">Notifications</h2>

            <button className="notification-title clear-btn" onClick={clearAll}>
              Clear All
            </button>
          </div>

          {notifications.length === 0 ? (
            <p className="no-notifications">No notifications</p>
          ) : (
            <ul className="notification-list">
              {notifications.map((n) => (
                <li
                  key={n.notification_id}
                  className={`${
                    n.is_read ? "read" : "unread"
                  } notification-item ${n.removing ? "slide-left" : ""}`}
                  onClick={() =>
                    n.is_read === 0 && markAsRead(n.notification_id)
                  }
                >
                  <div className="message-container">
                    <p>{n.message}</p>
                    <p className="isRead">.</p>
                  </div>
                  {/* <small>{new Date(n.created_at).toLocaleString()}</small> */}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;
