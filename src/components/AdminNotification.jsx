import React, { useState } from 'react';



const AdminNotification = () => {
    const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      type: 'info',
      message: 'New user “Vani” registered today.',
      time: '2 mins ago',
    },
    {
      id: 2,
      type: 'success',
      message: 'Order #1026 was successfully delivered.',
      time: '10 mins ago',
    },
    {
      id: 3,
      type: 'warning',
      message: 'Product “Solid High Rise Co-Set” is low on stock.',
      time: '1 hour ago',
    },
    {
      id: 4,
      type: 'error',
      message: 'Failed to update site logo. Try again.',
      time: 'Yesterday',
    },
  ];

  return (
    <div className="notification-panel">
      <h4 className="notification-title">🔔 Notifications</h4>
      <ul className="notification-list">
        {notifications.map((note) => (
          <li key={note.id} className={`notification-item ${note.type}`}>
            <div className="notification-message">{note.message}</div>
            <div className="notification-time">{note.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminNotification;
