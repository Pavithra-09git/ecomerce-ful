// import React from 'react';


// const Users = () => {
//   const users = [
//     { id: 1, name: 'Pavithra', email: 'pavipavithra@example.com', role: 'Customer', joined: '2025-08-12' },
//     { id: 2, name: 'Vani', email: 'vanil@example.com', role: 'Customer', joined: '2025-09-01' },
//     { id: 3, name: 'Riya', email: 'riya@example.com', role: 'Admin', joined: '2025-07-20' },
//   ];

//   return (
//     <div className="users-container">
//       <h2>Users</h2>
//       <table className="users-table">
//         <thead>
//           <tr>
//             <th>User ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Joined</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(user => (
//             <tr key={user.id}>
//               <td>{user.id}</td>
//               <td>{user.name}</td>
//               <td>{user.email}</td>
//               <td>{user.role}</td>
//               <td>{user.joined}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Users;
import React, { useState } from 'react';


const Users = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  const users = [
    {
      id: 1,
      name: 'Pavithra',
      email: 'pavipavithra@example.com',
      role: 'Customer',
      status: 'Active',
      joined: '2025-08-12',
      phone: '+91-9876543210',
      address: 'Coimbatore, TN',
      lastLogin: '2025-09-30 18:42',
      ip: '192.168.1.12',
    },
    {
      id: 2,
      name: 'Vani',
      email: 'vanil@example.com',
      role: 'Customer',
      status: 'Inactive',
      joined: '2025-09-01',
      phone: '+91-9876543211',
      address: 'Peelamedu, TN',
      lastLogin: '2025-09-28 14:10',
      ip: '192.168.1.15',
    },
    {
      id: 3,
      name: 'Riya',
      email: 'riya@example.com',
      role: 'Admin',
      status: 'Active',
      joined: '2025-07-20',
      phone: '+91-9876543212',
      address: 'Avinashi Road, TN',
      lastLogin: '2025-09-29 09:30',
      ip: '192.168.1.18',
    },
  ];

  return (
    <div className="users-container">
      <h2>User Management</h2>

      {/* Filters */}
      <div className="user-filters">
        <input type="text" placeholder="Search by name, email, or ID" />
        <select>
          <option value="">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Customer">Customer</option>
          <option value="Staff">Staff</option>
        </select>
        <select>
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Banned">Banned</option>
        </select>
        <input type="date" />
      </div>

      {/* Table */}
      <table className="user-table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.status}</td>
              <td>{user.joined}</td>
              <td>
                <button onClick={() => setSelectedUser(user)}>View</button>
                <button>Edit</button>
                <button>Delete</button>
                <button>Block</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Details */}
      {selectedUser && (
        <div className="user-details">
          <h3>User Details: {selectedUser.name}</h3>
          <p><strong>Email:</strong> {selectedUser.email}</p>
          <p><strong>Phone:</strong> {selectedUser.phone}</p>
          <p><strong>Address:</strong> {selectedUser.address}</p>
          <p><strong>Role:</strong> {selectedUser.role}</p>
          <p><strong>Status:</strong> {selectedUser.status}</p>
          <p><strong>Last Login:</strong> {selectedUser.lastLogin} (IP: {selectedUser.ip})</p>
          <button>Reset Password</button>
          <button>Update Role</button>
          <button onClick={() => setSelectedUser(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Users;
