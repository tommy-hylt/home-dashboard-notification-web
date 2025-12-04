import { initializeApp } from 'firebase/app';
import { getMessaging, getToken } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyABvunLf0TZCrBkNtuipQT9zt3e81H9TuQ",
  authDomain: "home-dashboard-notification.firebaseapp.com",
  projectId: "home-dashboard-notification",
  storageBucket: "home-dashboard-notification.firebasestorage.app",
  messagingSenderId: "45697359884",
  appId: "1:45697359884:web:7719e9f36b0e71b7074e29"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const requestNotificationPermission = async (): Promise<string | null> => {
  try {
    const permission = await Notification.requestPermission();

    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: 'BFLTwL-ihwfkHuuweTOuvscDA3D7YnVPSwDQcW6RDk4iqa7YjAeCJM1n1I59pPpNrgiQNOYyZFbVx2iLPMImU3A'
      });
      return token;
    }

    return null;
  } catch (error) {
    console.error('Error getting notification permission:', error);
    return null;
  }
};
