import React, { useEffect, useState } from "react";

const defaultProfile = {
  fullName: "LoomAura Guest",
  email: "guest@example.com",
  phone: "",
  location: "",
};

const UserProfile = () => {
  const [profile, setProfile] = useState(defaultProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("userProfile") || "null");
      if (stored && typeof stored === "object") {
        setProfile({ ...defaultProfile, ...stored });
      }
    } catch (error) {
      console.error("Error reading user profile", error);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("userProfile", JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="admin-profile-page">
      <header className="profile-header">
        <h2>My Profile</h2>
        <span>Manage your LoomAura details</span>
      </header>

      <div className="container py-5">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="profile-card text-center">
              <img
                src="https://via.placeholder.com/120"
                alt="User avatar"
                className="profile-avatar"
              />
              <h5 className="mt-3">{profile.fullName}</h5>
              <p className="text-muted mb-1">{profile.email}</p>
              {profile.location && (
                <p className="text-muted mb-0">{profile.location}</p>
              )}
            </div>
          </div>

          <div className="col-lg-8">
            <div className="profile-card">
              <h4 className="mb-3">Profile details</h4>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="fullName">
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className="form-control"
                    value={profile.fullName}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control"
                    value={profile.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="phone">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="form-control"
                    value={profile.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="location">
                    Location
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    className="form-control"
                    value={profile.location}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-dark">
                  Save changes
                </button>
                {saved && (
                  <span className="text-success ms-2 small">
                    Saved successfully
                  </span>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;


