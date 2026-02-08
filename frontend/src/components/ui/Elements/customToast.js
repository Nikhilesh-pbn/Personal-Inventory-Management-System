import React from "react";
import "./index.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const NotificationContainer = () => <ToastContainer />;

export const notifySuccess = (message = "Action completed!") => {
  toast.success(message, {
    position: "bottom-right",
    bodyClassName: "my-toast-body",
    className: "custom-body",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    draggable: true,
    pauseOnHover: false,
  });
};

export const notifyDelete = (message = "Item deleted!") => {
  toast.error(message, {
    position: "bottom-right",
    className: "custom-body",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    draggable: true,
    pauseOnHover: false,
  });
};

export const notifyInfo = (message = "Info!") => {
  toast.info(message, {
    position: "bottom-right",
    bodyClassName: "my-toast-body",
    className: "custom-body",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: true,
  });
};
