import { useState } from 'react';
import { requestNotificationPermission } from './firebase';
import './App.css';

function App() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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
