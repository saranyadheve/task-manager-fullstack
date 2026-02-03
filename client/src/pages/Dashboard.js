import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard
          </h1>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700">
            Welcome {user?.name || 'User'}
          </h2>
          <p className="text-gray-600 text-sm">
            Email: {user?.email}
          </p>
        </div>

        <div className="border-t pt-4">
          <p className="text-gray-600">
            This is your dashboard.  
            You can add task management features here.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
