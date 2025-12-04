importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyABvunLf0TZCrBkNtuipQT9zt3e81H9TuQ",
  authDomain: "home-dashboard-notification.firebaseapp.com",
  projectId: "home-dashboard-notification",
  storageBucket: "home-dashboard-notification.firebasestorage.app",
  messagingSenderId: "45697359884",
  appId: "1:45697359884:web:7719e9f36b0e71b7074e29"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Received background message:', payload);

  const notificationTitle = payload.notification?.title || 'New Notification';
  const notificationOptions = {
    body: payload.notification?.body || 'You have a new message',
    icon: '/firebase-logo.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
