import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Bookings modal state
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const res = await api.get("/property/owner");
      setProperties(res.data);
    } catch (error) {
      console.error("Failed to fetch properties:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      try {
        await api.delete(`/property/delete/${id}`);
        fetchProperties();
      } catch (error) {
        alert("Failed to delete property.");
      }
    }
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/property/update/${editData._id}`, editData);
      setEditData(null);
      fetchProperties();
    } catch (error) {
      alert("Failed to update property.");
    }
  };

  const toggleAvailability = async (p) => {
    try {
      await api.put(`/property/update/${p._id}`, {
        availability: p.availability === "available" ? "occupied" : "available"
      });
      fetchProperties();
    } catch (error) {
      alert("Failed to toggle availability.");
    }
  };

  const viewBookings = async (property) => {
    setSelectedProperty(property);
    setLoadingBookings(true);
    try {
      const res = await api.get(`/booking/${property._id}`);
      setBookings(res.data);
    } catch (error) {
      alert("Failed to fetch bookings.");
    } finally {
      setLoadingBookings(false);
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      await api.put(`/booking/status/${bookingId}`, { status });
      // Update local state
      setBookings(bookings.map(b => b._id === bookingId ? { ...b, status } : b));
    } catch (error) {
      alert("Failed to update booking status.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Owner Dashboard</h1>
            <p className="text-slate-500 mt-1">Manage your properties and incoming booking requests</p>
          </div>

          <Link to="/add-property" className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl font-medium shadow-md transition">
            + Add New Property
          </Link>
        </div>

        {/* GRID */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-80 bg-white animate-pulse rounded-3xl border border-slate-100"></div>)}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-700">No properties listed yet</h3>
            <p className="text-slate-500 mt-2 mb-6">Start earning by listing your space on ApnaSpace.</p>
            <Link to="/add-property" className="text-pink-500 font-medium hover:underline">
              List a property now →
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p) => (
              <div key={p._id} className="bg-white rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
                
                {/* IMAGE */}
                <div className="relative h-48 bg-slate-100 shrink-0">
                  {p.images?.[0] ? (
                    <img src={p.images[0]} className="h-full w-full object-cover" alt={p.title} />
                  ) : (
                    <div className="h-full flex items-center justify-center text-slate-400">No Image</div>
                  )}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-pink-600 shadow-sm uppercase tracking-wider">
                    {p.type}
                  </div>
                  <div className={`absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${p.availability === 'available' ? 'text-green-600' : 'text-orange-600'}`}>
                    {p.availability || 'available'}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-lg font-bold text-slate-800 line-clamp-1">{p.title}</h2>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-1">📍 {p.location}</p>

                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-bold text-pink-500">₹{p.price}</p>
                      <p className="text-xs text-slate-400">per month</p>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 flex flex-wrap gap-2">
                    <button onClick={() => viewBookings(p)} className="flex-1 min-w-[45%] bg-blue-50 text-blue-600 font-semibold py-2 rounded-xl border border-blue-100 hover:bg-blue-100 transition">
                      Bookings
                    </button>
                    <button onClick={() => setEditData(p)} className="flex-1 min-w-[45%] bg-slate-50 text-slate-600 font-semibold py-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
                      Edit
                    </button>
                    <button onClick={() => toggleAvailability(p)} className="flex-1 min-w-[45%] bg-orange-50 text-orange-600 font-semibold py-2 rounded-xl border border-orange-100 hover:bg-orange-100 transition text-sm">
                      Toggle Status
                    </button>
                    <button onClick={() => handleDelete(p._id)} className="flex-1 min-w-[45%] bg-red-50 text-red-600 font-semibold py-2 rounded-xl border border-red-100 hover:bg-red-100 transition">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      <Footer />

      {/* EDIT MODAL */}
      {editData && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Edit Property</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">Title</label>
                <input
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className="w-full border border-slate-200 p-3 rounded-xl focus:border-pink-300 outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">Price</label>
                <input
                  type="number"
                  value={editData.price}
                  onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                  className="w-full border border-slate-200 p-3 rounded-xl focus:border-pink-300 outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8">
              <button onClick={() => setEditData(null)} className="px-5 py-2 font-medium text-slate-600 hover:bg-slate-50 rounded-xl transition">
                Cancel
              </button>
              <button onClick={handleUpdate} className="px-5 py-2 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-xl transition shadow-md">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOOKINGS MODAL */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Bookings for {selectedProperty.title}</h2>
              <button onClick={() => setSelectedProperty(null)} className="text-slate-400 hover:text-slate-600 text-2xl font-bold leading-none">
                &times;
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
              {loadingBookings ? (
                <div className="text-center py-10 text-slate-500 animate-pulse">Loading bookings...</div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-10 text-slate-500">No bookings found for this property.</div>
              ) : (
                <div className="space-y-4">
                  {bookings.map(b => (
                    <div key={b._id} className="border border-slate-200 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50">
                      <div>
                        <p className="font-bold text-slate-800">{b.userId?.name || "Unknown User"}</p>
                        <p className="text-sm text-slate-600">{b.userId?.email}</p>
                        <p className="text-sm text-slate-600">{b.userId?.phone || "No phone"}</p>
                        <div className="mt-2 text-sm text-pink-600 font-semibold bg-pink-50 inline-block px-3 py-1 rounded-full">
                          {b.date} at {b.timeSlot}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          b.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                          b.status === 'confirmed' ? 'bg-blue-100 text-blue-600' :
                          b.status === 'visited' ? 'bg-green-100 text-green-600' :
                          'bg-red-100 text-red-600'
                        }`}>
                          {b.status}
                        </span>

                        <div className="flex gap-2 w-full mt-2 sm:mt-0">
                          {b.status === 'pending' && (
                            <>
                              <button onClick={() => updateBookingStatus(b._id, 'confirmed')} className="flex-1 sm:flex-none bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition">
                                Accept
                              </button>
                              <button onClick={() => updateBookingStatus(b._id, 'cancelled')} className="flex-1 sm:flex-none bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition">
                                Reject
                              </button>
                            </>
                          )}
                          {b.status === 'confirmed' && (
                            <button onClick={() => updateBookingStatus(b._id, 'visited')} className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition">
                              Mark Visited
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}