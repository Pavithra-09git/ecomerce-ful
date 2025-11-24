// import React from 'react';


// const Dashboard = () => {
//   const stats = [
//     { label: 'Total Orders', value: 120, icon: '📦' },
//     { label: 'Revenue', value: '₹85,000', icon: '💰' },
//     { label: 'Active Products', value: 48, icon: '🛍️' },
//   ];

//   return (
//     <div className="dashboard-container">
//       <h2 className="dashboard-title">Dashboard overview</h2>
//       <div className="dashboard-grid">
//         {stats.map((stat, index) => (
//           <div key={index} className="dashboard-card">
//             <div className="dashboard-icon">{stat.icon}</div>
//             <div className="dashboard-label">{stat.label}</div>
//             <div className="dashboard-value">{stat.value}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const Dashboard = () => {
  const stats = [
    { label: 'Total Users', value: 3200, icon: '👥' },
    { label: 'Total Visitors', value: 8700, icon: '🌐' },
    { label: 'Total Sales', value: '₹1,25,000', icon: '💰' },
    { label: 'Active Orders', value: 34, icon: '📦' },
    { label: 'Products in Stock', value: 112, icon: '🛍️' },
    { label: 'New Signups Today', value: 18, icon: '🆕' },
  ];

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'New Signups',
        data: [5, 8, 12, 6, 10, 14, 18],
        borderColor: '#4b7bec',
        backgroundColor: 'rgba(75, 123, 236, 0.2)',
        tension: 0.3,
      },
    ],
  };~

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard Overview</h2>

      <div className="dashboard-grid">
        {stats.map((stat, index) => (
          <div key={index} className="dashboard-card">
            <div className="dashboard-icon">{stat.icon}</div>
            <div className="dashboard-label">{stat.label}</div>
            <div className="dashboard-value">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-chart">
        <h3>Weekly Signups</h3>
        <Line data={chartData} />
      </div>
    </div>
  );
};

export default Dashboard;


