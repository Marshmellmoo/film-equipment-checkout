// app/profile/page.js
'use client';

import Layout from '../../components/Layout';

export default function ProfilePage() {
  // Fake user data
  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@brown.edu",
    studentId: "B02345678",
    memberSince: "September 2023",
    profilePicture: "👤" // Using emoji as placeholder
  };

  // Fake stats
  const stats = {
    totalCheckouts: 47,
    currentCheckouts: 3,
    favoriteEquipment: "Canon EOS R5",
    totalDaysRented: 156,
    averageRentalDays: 4,
    mostUsedCategory: "Cameras"
  };

  // Fake recent activity
  const recentActivity = [
    { date: "Dec 15, 2024", action: "Returned", item: "Sony FX3 Camera", status: "on-time" },
    { date: "Dec 12, 2024", action: "Checked out", item: "LED Panel Light", status: "active" },
    { date: "Dec 10, 2024", action: "Returned", item: "Wireless Microphone", status: "late" },
    { date: "Dec 8, 2024", action: "Checked out", item: "Tripod - Manfrotto", status: "returned" },
    { date: "Dec 5, 2024", action: "Returned", item: "MacBook Pro", status: "on-time" }
  ];

  // Fake achievements
  const achievements = [
    { name: "Responsible Renter", description: "Returned 10 items on time", icon: "🏆" },
    { name: "Camera Expert", description: "Rented cameras 20+ times", icon: "📸" },
    { name: "Early Bird", description: "First to rent new equipment", icon: "🐦" },
    { name: "Team Player", description: "Helped organize 5 film projects", icon: "🤝" }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-6">
            <div className="text-6xl">{user.profilePicture}</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500">Student ID: {user.studentId}</p>
              <p className="text-sm text-gray-500">Member since {user.memberSince}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-blue-600">{stats.totalCheckouts}</div>
            <div className="text-gray-600 mt-1">Total Checkouts</div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-green-600">{stats.currentCheckouts}</div>
            <div className="text-gray-600 mt-1">Current Checkouts</div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-purple-600">{stats.totalDaysRented}</div>
            <div className="text-gray-600 mt-1">Days Equipment Rented</div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium text-gray-900">
                    {activity.action}: {activity.item}
                  </div>
                  <div className="text-sm text-gray-500">{activity.date}</div>
                </div>
                <div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    activity.status === 'on-time' ? 'bg-green-100 text-green-800' :
                    activity.status === 'late' ? 'bg-red-100 text-red-800' :
                    activity.status === 'active' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {activity.status === 'on-time' ? 'On Time' :
                     activity.status === 'late' ? 'Late Return' :
                     activity.status === 'active' ? 'Active' :
                     'Returned'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Settings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Email Notifications</span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm">Enabled</button>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-700">SMS Reminders</span>
              <button className="bg-gray-300 text-gray-700 px-4 py-2 rounded text-sm">Disabled</button>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Auto-extend Rentals</span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm">Enabled</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}