import { useState } from 'react';
import './settings.scss';

function Settings() {
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    bio: '',
    role: 'user',
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: wire up save API
    console.log('Save profile', profile);
    alert('Profile saved (console logged)');
  }

  return (
    <div className="settings-wrapper">
      <div className="settings-card">
        <h2>Profile</h2>
        <form className="settings-form" onSubmit={handleSubmit}>
          <div className="settings-grid">
            <div className="settings-field">
              <label>First Name</label>
              <input name="firstName" value={profile.firstName} onChange={handleChange} placeholder="First Name" />
            </div>
            <div className="settings-field">
              <label>Last Name</label>
              <input name="lastName" value={profile.lastName} onChange={handleChange} placeholder="Last Name" />
            </div>
            <div className="settings-field">
              <label>Email</label>
              <input name="email" value={profile.email} onChange={handleChange} placeholder="Email" />
            </div>
            <div className="settings-field">
              <label>Phone</label>
              <input name="phone" value={profile.phone} onChange={handleChange} placeholder="Phone Number" />
            </div>
            <div className="settings-field">
                <label>Role</label>
                <select name="role" value={profile.role} onChange={handleChange}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    <option value="viewer">Viewer</option>
                </select>
            </div>
            <div className="settings-field">
              <label>Password</label>
              <input type="password" name="password" value={profile.password} onChange={handleChange} placeholder="Password" />
            </div>
            <div className="settings-field">
              <label>Confirm Password</label>
              <input type="password" name="confirmPassword" value={profile.confirmPassword} onChange={handleChange} placeholder="Confirm Password" />
            </div>
          </div>

          <div style={{ marginTop: 16 }} className="settings-field">
            <label>Bio</label>
            <textarea name="bio" value={profile.bio} onChange={handleChange} rows={4} placeholder="Short bio" />
          </div>

          <div style={{ marginTop: 18, textAlign: 'right' }}>
            <button type="submit">Save Profile</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Settings;
