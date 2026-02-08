// Import Firebase scripts
importScripts(
  "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js",
);

firebase.initializeApp({
  apiKey: "AIzaSyAFj9I2faORj1CQq4YheKT8x27BHvGJ7JU",
  authDomain: "inventory-management-sys-8ed46.firebaseapp.com",
  projectId: "inventory-management-sys-8ed46",
  storageBucket: "inventory-management-sys-8ed46.appspot.com",
  messagingSenderId: "760476126900",
  appId: "1:760476126900:web:e22e72d2bbcfd4343891e1",
  measurementId: "G-ZY1F8Q5X2W",
});

const messaging = firebase.messaging();

// Optional: handle background messages
messaging.onBackgroundMessage(function (payload) {
  console.log(
    "[firebase-messaging-sw.js] Received background message ",
    payload,
  );
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/logo192.png",
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
