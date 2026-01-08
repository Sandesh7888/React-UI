// src/features/organizer/pages/OrganizerDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../features/auth/hooks/useAuth';

const OrganizerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEvents: 0,
    approvedEvents: 0,
    pendingEvents: 0,
    totalVolunteers: 0
  });

  return (
    <div className="p-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent mb-6">
            Welcome Back, {user?.name}
          </h1>
          <p className="text-2xl text-gray-700">Your organizing journey continues...</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="group bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-10 rounded-3xl shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-4 transition-all duration-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-lg font-semibold">Total Events</p>
                <p className="text-5xl font-bold mt-2">12</p>
              </div>
              <svg className="w-20 h-20 opacity-75 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
              </svg>
            </div>
          </div>
          
          <div className="group bg-gradient-to-br from-green-500 to-emerald-600 text-white p-10 rounded-3xl shadow-2xl hover:shadow-green-500/50 transform hover:-translate-y-4 transition-all duration-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-lg font-semibold">Approved Events</p>
                <p className="text-5xl font-bold mt-2">8</p>
              </div>
              <svg className="w-20 h-20 opacity-75 group-hover:opacity-100" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
              </svg>
            </div>
          </div>
          
          <div className="group bg-gradient-to-br from-yellow-500 to-orange-600 text-white p-10 rounded-3xl shadow-2xl hover:shadow-yellow-500/50 transform hover:-translate-y-4 transition-all duration-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-lg font-semibold">Pending Events</p>
                <p className="text-5xl font-bold mt-2">4</p>
              </div>
              <svg className="w-20 h-20 opacity-75 group-hover:opacity-100" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
              </svg>
            </div>
          </div>
          
          <div className="group bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-10 rounded-3xl shadow-2xl hover:shadow-indigo-500/50 transform hover:-translate-y-4 transition-all duration-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-100 text-lg font-semibold">Total Volunteers</p>
                <p className="text-5xl font-bold mt-2">156</p>
              </div>
              <svg className="w-20 h-20 opacity-75 group-hover:opacity-100" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Link to="/organizer/create-event" className="group bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-12 rounded-3xl shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-4 transition-all duration-500 text-center">
            <svg className="w-20 h-20 mx-auto mb-6 text-purple-200 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <h3 className="text-3xl font-bold mb-4">Create Event</h3>
            <p className="text-xl opacity-90">Launch your next community impact</p>
          </Link>
          
          <Link to="/organizer/events" className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-12 rounded-3xl shadow-2xl hover:shadow-indigo-500/50 transform hover:-translate-y-4 transition-all duration-500 text-center">
            <svg className="w-20 h-20 mx-auto mb-6 text-indigo-200 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-3xl font-bold mb-4">Manage Events</h3>
            <p className="text-xl opacity-90">View & edit your events</p>
          </Link>
          
          <div className="bg-white/80 backdrop-blur-xl p-12 rounded-3xl shadow-2xl border border-purple-100 text-center">
            <svg className="w-20 h-20 mx-auto mb-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Coming Soon</h3>
            <p className="text-xl text-gray-600">Analytics & Reports</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
