// src/features/volunteer/pages/VolunteerAvailableEvents.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../features/auth/hooks/useAuth';

export default function VolunteerAvailableEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAvailableEvents();
  }, []);

  const fetchAvailableEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/events/available', {
        headers: {
          "Authorization": `Bearer ${user.token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }

      const eventsData = await response.json();
      setEvents(eventsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/events/${eventId}/register`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user.token}`
        },
        body: JSON.stringify({ volunteerId: user.id })
      });

      if (response.ok) {
        alert('Successfully registered for this event!');
        fetchAvailableEvents(); // Refresh list
      } else {
        alert('Failed to register. Event might be full.');
      }
    } catch (err) {
      alert('Registration failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-green-50 to-emerald-100 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Available Events
          </h1>
          <p className="text-xl text-gray-700">Find and join events near you</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-2xl mb-8 text-center">
            {error}
          </div>
        )}

        {events.length === 0 ? (
          <div className="text-center py-24">
            <svg className="mx-auto h-24 w-24 text-gray-400 mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-6l-2 2m-3-3l3 3m0 0V8a2 2 0 012-2h2" />
            </svg>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">No events available</h3>
            <p className="text-xl text-gray-600 mb-8">Check back later for new opportunities</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="group bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl border border-white/50 hover:border-green-200 transition-all duration-500 overflow-hidden hover:-translate-y-2">
                <div className="p-8">
                  {/* Event Status Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-4 py-2 rounded-2xl text-sm font-bold ${
                      event.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                      event.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {event.status}
                    </span>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-full">
                      {event.registeredVolunteers || 0}/{event.capacity}
                    </span>
                  </div>

                  {/* Event Title */}
                  <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                    {event.title}
                  </h3>

                  {/* Event Description */}
                  <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500 uppercase tracking-wide">Date</p>
                      <p className="font-bold text-lg">{new Date(event.date).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500 uppercase tracking-wide">Location</p>
                      <p className="font-bold text-lg">{event.location}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500 uppercase tracking-wide">Category</p>
                      <p className="font-bold capitalize">{event.category}</p>
                    </div>
                  </div>

                  {/* Register Button */}
                  <button
                    onClick={() => handleRegister(event.id)}
                    disabled={event.registeredVolunteers >= event.capacity}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 
                               text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-xl hover:shadow-2xl 
                               transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 
                               disabled:cursor-not-allowed disabled:transform-none group-hover:scale-[1.02]"
                  >
                    {event.registeredVolunteers >= event.capacity ? 'Event Full' : 'Join This Event'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
