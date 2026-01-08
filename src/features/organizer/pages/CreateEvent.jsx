// src/features/organizer/pages/CreateEvent.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../features/auth/hooks/useAuth";

export default function CreateEvent() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    capacity: "",
    category: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:8080/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user.token}` // Assuming your backend expects token
        },
        body: JSON.stringify({
          ...formData,
          organizerId: user.id,
          status: "PENDING"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to create event");
      }

      alert("Event created successfully! Awaiting admin approval.");
      navigate("/organizer/dashboard");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
              Create New Event
            </h1>
            <p className="text-gray-600">Fill out the details to create your event</p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-2xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
              <input
                name="title"
                type="text"
                placeholder="e.g. Community Clean-up Drive"
                className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 rounded-2xl 
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                           focus:outline-none transition-all duration-200"
                value={formData.title}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                name="description"
                rows="4"
                placeholder="Describe your event..."
                className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 rounded-2xl 
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                           focus:outline-none transition-all duration-200 resize-vertical"
                value={formData.description}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time</label>
                <input
                  name="date"
                  type="datetime-local"
                  className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 rounded-2xl 
                             focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                             focus:outline-none transition-all duration-200"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  name="location"
                  type="text"
                  placeholder="e.g. City Park, Pune"
                  className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 rounded-2xl 
                             focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                             focus:outline-none transition-all duration-200"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                <input
                  name="capacity"
                  type="number"
                  placeholder="50"
                  className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 rounded-2xl 
                             focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                             focus:outline-none transition-all duration-200"
                  value={formData.capacity}
                  onChange={handleChange}
                  min="1"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  name="category"
                  className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 rounded-2xl 
                             focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                             focus:outline-none transition-all duration-200"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  disabled={loading}
                >
                  <option value="">Select Category</option>
                  <option value="Environment">Environment</option>
                  <option value="Education">Education</option>
                  <option value="Health">Health</option>
                  <option value="Community">Community</option>
                  <option value="Food">Food Drive</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 
                         text-white font-bold py-4 px-8 rounded-2xl text-lg shadow-xl hover:shadow-2xl 
                         transform hover:-translate-y-1 transition-all duration-200 
                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Event...
                </>
              ) : (
                "Create Event"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
