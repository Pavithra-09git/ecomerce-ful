import React from 'react';

const AdminProfile = () => {
  const admin = {
    fullName: 'Pavithra G',
    role: 'Creative Director & Front-End Designer',
    email: 'pavithra@loomaura.com',
    phone: '+91 98765 43210',
    location: 'Palakkad, Kerala',
    joined: 'March 2023',
    bio: `LoomAura isn’t just a brand—it’s a feeling. A quiet confidence. A space where minimalism meets meaning.

I started LoomAura to create something that felt honest. Something that didn’t scream for attention, but held it with grace. Every layout, every product, every pixel is designed to feel intentional. We design for real bodies, real moods, and real moments. Our collections are curated with emotional resonance in mind. Clean silhouettes, thoughtful textures, and a color palette that breathes. No excess. Just elegance.

LoomAura is my canvas. And every detail is a brushstroke.`,
    avatar: '/src/pavithra.png', // Update path if needed
  };

  return (
    <div className="admin-profile-page">
      {/* Header */}
      <header className="profile-header">
        <h2>Admin Profile</h2>
        <span>Welcome back, {admin.fullName}</span>
      </header>

      {/* Main Content */}
      <div className="container py-5">
        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-3 mb-4">
            <div className="profile-card">
              <img 
                src={admin.avatar} 
                alt="Admin Avatar" 
                className="profile-avatar" 
              />
              <h5 className="text-center mt-3">{admin.fullName}</h5>
              <p className="text-muted text-center">{admin.role}</p>
              <hr />
              <ul className="profile-details">
                <li><strong>Email:</strong> {admin.email}</li>
                <li><strong>Phone:</strong> {admin.phone}</li>
                <li><strong>Location:</strong> {admin.location}</li>
                <li><strong>Joined:</strong> {admin.joined}</li>
              </ul>
            </div>
          </div>

          {/* Profile Details */}
          <div className="col-lg-9">
            <div className="profile-card">
              <h4>About LoomAura</h4>
              <p className="text-muted white-space-pre">{admin.bio}</p>

              <hr className="my-4" />

              <h5>Recent Activity</h5>
              <ul className="activity-list">
                <li>✅ Updated homepage layout</li>
                <li>🎨 Refined product card shadows and hover effects</li>
                <li>📦 Added new product “Solid High Rise Co-Set”</li>
                <li>🔔 Reviewed user feedback from dashboard</li>
              </ul>

              <div className="mt-4">
                <button className="btn btn-outline-primary">Edit Profile</button>
                <button className="btn btn-outline-secondary ms-2">Change Password</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
