import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, type MessagePayload } from 'firebase/messaging';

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
    // Check if notifications are supported
    if (!('Notification' in window)) {
      alert('This browser does not support notifications');
      return null;
    }

    // Request permission first
    const permission = await Notification.requestPermission();

    if (permission !== 'granted') {
      alert('Notification permission denied');
      return null;
    }

    // Register service worker
    const registration = await navigator.serviceWorker.register(
      '/home-dashboard-notification-web/firebase-messaging-sw.js',
      { scope: '/home-dashboard-notification-web/' }
    );

    await navigator.serviceWorker.ready;

    // Get FCM token
    const token = await getToken(messaging, {
      vapidKey: 'BFLTwL-ihwfkHuuweTOuvscDA3D7YnVPSwDQcW6RDk4iqa7YjAeCJM1n1I59pPpNrgiQNOYyZFbVx2iLPMImU3A',
      serviceWorkerRegistration: registration
    });

    return token;
  } catch (error) {
    console.error('Error getting notification permission:', error);
    alert(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    return null;
  }
};

export const onMessageListener = () => {
  onMessage(messaging, (payload: MessagePayload) => {
    console.log('Message received in foreground:', payload);

    const notificationTitle = payload.notification?.title || 'New Notification';
    const notificationOptions = {
      body: payload.notification?.body || 'You have a new message',
      icon: payload.notification?.icon || '/firebase-logo.png'
    };

    new Notification(notificationTitle, notificationOptions);
  });
};

export const checkExistingSubscription = async (): Promise<string | null> => {
  try {
    // Check if notifications are supported
    if (!('Notification' in window)) {
      return null;
    }

    // Check if permission is already granted
    if (Notification.permission !== 'granted') {
      return null;
    }

    // Check if service worker is registered
    const registration = await navigator.serviceWorker.getRegistration('/home-dashboard-notification-web/');
    if (!registration) {
      return null;
    }

    // Try to get existing token
    const token = await getToken(messaging, {
      vapidKey: 'BFLTwL-ihwfkHuuweTOuvscDA3D7YnVPSwDQcW6RDk4iqa7YjAeCJM1n1I59pPpNrgiQNOYyZFbVx2iLPMImU3A',
      serviceWorkerRegistration: registration
    });

    return token || null;
  } catch (error) {
    console.error('Error checking existing subscription:', error);
    return null;
  }
};
