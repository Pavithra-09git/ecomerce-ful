import React from 'react';


const Settings = () => {
  return (
    <div className="settings-container">
      <h2 className="settings-title">LoomAura Settings</h2>

      {/* Admin Profile */}
      <section className="settings-card">
        <h3>👤 Admin Profile</h3>
        <div className="settings-group">
          <label>Name</label>
          <input type="text" value="Pavithra" />
        </div>
        <div className="settings-group">
          <label>Email</label>
          <input type="email" value="admin@loomaura.com" />
        </div>
        <div className="settings-group">
          <label>Role</label>
          <input type="text" value="Admin" disabled />
        </div>
        <div className="settings-group">
          <label>Change Password</label>
          <input type="password" placeholder="New password" />
        </div>
      </section>

      {/* Site Preferences */}
      <section className="settings-card">
        <h3>🌐 Site Preferences</h3>
        <div className="settings-group">
          <label>Site Name</label>
          <input type="text" value="LoomAura" />
        </div>
        <div className="settings-group">
          <label>Currency</label>
          <select>
            <option value="INR">₹ INR</option>
            <option value="USD">$ USD</option>
          </select>
        </div>
        <div className="settings-group">
          <label>Language</label>
          <select>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
        <div className="settings-group">
          <label>Theme</label>
          <select>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <div className="settings-group">
          <label>Logo Upload</label>
          <input type="file" />
        </div>
      </section>

      {/* Security Settings */}
      <section className="settings-card">
        <h3>🔒 Security</h3>
        <div className="settings-group">
          <label>Two-Factor Auth</label>
          <input type="checkbox" />
        </div>
        <div className="settings-group">
          <label>Session Timeout (min)</label>
          <input type="number" placeholder="30" />
        </div>
        <div className="settings-group">
          <label>Last Password Change</label>
          <input type="date" value="2025-09-15" />
        </div>
      </section>

      {/* Actions */}
      <div className="settings-actions">
        <button className="save-btn">💾 Save Changes</button>
        <button className="reset-btn">🔄 Reset to Defaults</button>
        <button className="logout-btn">🚪 Logout</button>
      </div>
    </div>
  );
};

export default Settings;
