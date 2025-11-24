// import React from 'react';


// const Orders = () => {
//   const orders = [
//     { id: 101, customer: 'Aisha', date: '2025-09-28', total: '₹2,450', status: 'Delivered' },
//     { id: 102, customer: 'Meera', date: '2025-09-27', total: '₹1,200', status: 'Pending' },
//     { id: 103, customer: 'Riya', date: '2025-09-26', total: '₹3,800', status: 'Shipped' },
//   ];

//   return (
//     <div className="orders-container">
//       <h2>Orders</h2>
//       <table className="orders-table">
//         <thead>
//           <tr>
//             <th>Order ID</th>
//             <th>Customer</th>
//             <th>Date</th>
//             <th>Total</th>
//             <th>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orders.map(order => (
//             <tr key={order.id}>
//               <td>{order.id}</td>
//               <td>{order.customer}</td>
//               <td>{order.date}</td>
//               <td>{order.total}</td>
//               <td className={`status ${order.status.toLowerCase()}`}>{order.status}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Orders;


import React, { useState } from 'react';


const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);

  const orders = [
    {
      id: '1023',
      name: 'Priya Sharma',
      date: '2025-10-01',
      status: 'Delivered',
      amount: '₹2,450',
      details: {
        email: 'priya@example.com',
        address: '21, MG Road, Coimbatore',
        items: [
          { name: 'Flare Fit Tropical Skirt', qty: 1, price: '₹1,200' },
          { name: 'Mode Blocking Tee', qty: 2, price: '₹1,250' },
        ],
        payment: { method: 'UPI', status: 'Paid' },
        delivery: { status: 'Delivered', tracking: 'LOOM-TRK-1023' },
      }
    
    },
  {
    id: '1023',
    name: 'Priya Sharma',
    date: '2025-10-01',
    status: 'Delivered',
    amount: '₹2,450',
    details: {
      email: 'priya@example.com',
      address: '21, MG Road, Coimbatore',
      items: [
        { name: 'Flare Fit Tropical Skirt', qty: 1, price: '₹1,200' },
        { name: 'Mode Blocking Tee', qty: 2, price: '₹1,250' },
      ],
      payment: { method: 'UPI', status: 'Paid' },
      delivery: { status: 'Delivered', tracking: 'LOOM-TRK-1023' },
    },
  },
  {
    id: '1024',
    name: 'Anjali Menon',
    date: '2025-10-01',
    status: 'Pending',
    amount: '₹1,800',
    details: {
      email: 'anjali@example.com',
      address: '14, Race Course Road, Coimbatore',
      items: [
        { name: 'Multi Pocket Street Cargos', qty: 1, price: '₹1,800' },
      ],
      payment: { method: 'Credit Card', status: 'Pending' },
      delivery: { status: 'Processing', tracking: 'LOOM-TRK-1024' },
    },
  },
  {
    id: '1025',
    name: 'Meera Krishnan',
    date: '2025-09-30',
    status: 'Cancelled',
    amount: '₹3,200',
    details: {
      email: 'meera@example.com',
      address: '88, Avinashi Road, Coimbatore',
      items: [
        { name: 'Solid High Rise Co-Set', qty: 1, price: '₹3,200' },
      ],
      payment: { method: 'Net Banking', status: 'Refunded' },
      delivery: { status: 'Cancelled', tracking: 'LOOM-TRK-1025' },
    },
  },
  {
    id: '1026',
    name: 'Divya Ramesh',
    date: '2025-09-29',
    status: 'Delivered',
    amount: '₹2,100',
    details: {
      email: 'divya@example.com',
      address: '5, Peelamedu Main Road, Coimbatore',
      items: [
        { name: 'Smart Daily Wear Tee', qty: 3, price: '₹2,100' },
      ],
      payment: { method: 'UPI', status: 'Paid' },
      delivery: { status: 'Delivered', tracking: 'LOOM-TRK-1026' },
    },
  },
];

  

  return (
    <div className="orders-container">
      <h2>Orders</h2>

      {/* Filters */}
      <div className="orders-filters">
        <input type="text" placeholder="Search by ID or Name" />
        <select>
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <input type="date" />
      </div>

      {/* Orders Table */}
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer Name</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.name}</td>
              <td>{order.date}</td>
              <td>{order.status}</td>
              <td>{order.amount}</td>
              <td>
                <button onClick={() => setSelectedOrder(order)}>View</button>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Order Details */}
      {selectedOrder && (
        <div className="order-details">
          <h3>Order #{selectedOrder.id} Details</h3>

          <section>
            <h4>Customer Info</h4>
            <p><strong>Name:</strong> {selectedOrder.name}</p>
            <p><strong>Email:</strong> {selectedOrder.details.email}</p>
            <p><strong>Address:</strong> {selectedOrder.details.address}</p>
          </section>

          <section>
            <h4>Ordered Items</h4>
            <ul>
              {selectedOrder.details.items.map((item, index) => (
                <li key={index}>
                  {item.name} × {item.qty} — {item.price}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4>Payment Info</h4>
            <p><strong>Method:</strong> {selectedOrder.details.payment.method}</p>
            <p><strong>Status:</strong> {selectedOrder.details.payment.status}</p>
          </section>

          <section>
            <h4>Delivery Info</h4>
            <p><strong>Status:</strong> {selectedOrder.details.delivery.status}</p>
            <p><strong>Tracking No:</strong> {selectedOrder.details.delivery.tracking}</p>
          </section>
        </div>
      )}
    </div>
  );
};

export default Orders;
