import { useState, useEffect } from 'react';
import { requestNotificationPermission, onMessageListener, checkExistingSubscription } from './firebase';
import './App.css';

function App() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initialize = async () => {
      onMessageListener();

      // Check for existing subscription
      const existingToken = await checkExistingSubscription();
      if (existingToken) {
        setToken(existingToken);
        console.log('Existing FCM Token:', existingToken);
      }

      setLoading(false);
    };

    initialize();
  }, []);

  const handleSubscribe = async () => {
    setLoading(true);
    const fcmToken = await requestNotificationPermission();

    if (fcmToken) {
      setToken(fcmToken);
      console.log('FCM Token:', fcmToken);
    } else {
      alert('Failed to get notification permission');
    }

    setLoading(false);
  };

  return (
    <div className="container">
      {!token ? (
        <button
          onClick={handleSubscribe}
          disabled={loading}
          className="subscribe-button"
        >
          {loading ? 'Subscribing...' : 'Subscribe to Notifications'}
        </button>
      ) : (
        <div className="success">
          <p>Successfully subscribed!</p>
          <p className="token">Token: {token}</p>
        </div>
      )}
    </div>
  );
}

export default App;
