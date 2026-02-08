import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyAFj9I2faORj1CQq4YheKT8x27BHvGJ7JU",
  authDomain: "inventory-management-sys-8ed46.firebaseapp.com",
  projectId: "inventory-management-sys-8ed46",
  storageBucket: "inventory-management-sys-8ed46.appspot.com",
  messagingSenderId: "760476126900",
  appId: "1:760476126900:web:e22e72d2bbcfd4343891e1",
  measurementId: "G-ZY1F8Q5X2W",
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export const requestForToken = async () => {
  try {
    const currentToken = await getToken(messaging, {
      vapidKey:
        "BM08DcXDJx9D5yfuM8DXxdtNS_hbaOIl2dG3LGXzyDTKtHIFKLQDD3cvww3IAfplze9vZUSKRK-0VHZQ40UWijU",
      serviceWorkerRegistration: await navigator.serviceWorker.register(
        "/firebase-messaging-sw.js"
      ),
    });
    if (currentToken) {
      return currentToken;
    } else {
      console.log(
        "No registration token available. Request permission to generate one."
      );
    }
  } catch (err) {
    console.log("An error occurred while retrieving token. ", err);
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
