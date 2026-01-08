// src/features/organizer/pages/OrganizerEvents.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../features/auth/hooks/useAuth';

export default function OrganizerEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyEvents();
  }, []);

  // ✅ FIXED: Use correct backend endpoint
  const fetchMyEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/events/myevents', {
        headers: {
          "Authorization": `Bearer ${user.token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch your events');
      }

      const eventsData = await response.json();
      setEvents(eventsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (eventId) => {
    if (!window.confirm('Delete this event permanently?')) return;

    try {
      const response = await fetch(`http://localhost:8080/api/events/${eventId}`, {
        method: 'DELETE',
        headers: { "Authorization": `Bearer ${user.token}` }
      });

      if (response.ok) {
        setEvents(events.filter(event => event.id !== eventId));
      }
    } catch (err) {
      alert('Delete failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              My Events
            </h1>
            <p className="text-xl text-gray-700">Manage all your created events</p>
          </div>
          <Link
            to="/organizer/create-event"
            className="group bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 text-white px-10 py-4 rounded-3xl font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-2 transition-all duration-300 flex items-center space-x-3"
          >
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Create New Event</span>
          </Link>
        </div>

        {error && (
          <div className="bg-gradient-to-r from-red-400 to-pink-500 text-white p-6 rounded-3xl shadow-2xl mb-12 backdrop-blur-sm">
            {error}
          </div>
        )}

        {events.length === 0 ? (
          <div className="text-center py-32">
            <div className="w-32 h-32 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">No Events Created</h3>
            <p className="text-xl text-gray-600 mb-10">Start by creating your first community event</p>
            <Link to="/organizer/create-event" className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-12 py-5 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-2 transition-all duration-300">
              Launch First Event
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="group bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl hover:shadow-purple-500/25 border border-purple-100 hover:border-purple-300 overflow-hidden transform hover:-translate-y-4 transition-all duration-500">
                <div className="p-10">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-8">
                    <span className={`px-6 py-3 rounded-2xl font-bold text-sm uppercase tracking-wide ${
                      event.status === 'APPROVED' ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-lg shadow-green-500/25' :
                      event.status === 'PENDING' ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 shadow-lg shadow-yellow-500/25' :
                      'bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-lg shadow-gray-500/25'
                    }`}>
                      {event.status}
                    </span>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => navigate(`/organizer/events/${event.id}/edit`)}
                        className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl hover:shadow-lg hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-200"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H8a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V8a2 2 0 00-2-2h-3m-4 0H5a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V8a2 2 0 00-2-2z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(event.id)}
                        className="p-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl hover:shadow-lg hover:shadow-red-500/25 transform hover:scale-105 transition-all duration-200"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <h3 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6 group-hover:from-purple-600 group-hover:to-indigo-600 transition-all duration-300">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-600 text-xl leading-relaxed mb-10 line-clamp-4">{event.description}</p>
                  
                  <div className="grid grid-cols-2 gap-8 mb-12">
                    <div className="space-y-3">
                      <div className="text-sm font-bold text-purple-600 uppercase tracking-wide">Date</div>
                      <div className="text-2xl font-bold text-gray-900">
                        {new Date(event.startDate).toLocaleDateString('en-IN')} - {new Date(event.endDate).toLocaleDateString('en-IN')}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="text-sm font-bold text-purple-600 uppercase tracking-wide">Location</div>
                      <div className="text-2xl font-bold text-gray-900">{event.locationName}</div>
                    </div>
                    <div className="space-y-3">
                      <div className="text-sm font-bold text-purple-600 uppercase tracking-wide">Volunteers</div>
                      <div className="text-2xl font-bold text-gray-900">{event.registeredVolunteers || 0}/{event.requiredVolunteers}</div>
                    </div>
                    <div className="space-y-3">
                      <div className="text-sm font-bold text-purple-600 uppercase tracking-wide">Category</div>
                      <div className="text-2xl font-bold capitalize text-gray-900">{event.category}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
