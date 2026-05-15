import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Review state
  const [reviewingId, setReviewingId] = useState(null);
  const [reviewData, setReviewData] = useState({ comment: "", rating: 5 });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/booking/user");
      setBookings(res.data);
    } catch (error) {
      console.error("Failed to fetch bookings", error);
    } finally {
      setLoading(false);
    }
  };

  const submitReview = async (propertyId) => {
    try {
      await api.post("/review/add", {
        propertyId,
        comment: reviewData.comment,
        ratings: {
          cleanliness: reviewData.rating,
          food: reviewData.rating,
          security: reviewData.rating,
          location: reviewData.rating,
          amenities: reviewData.rating,
          owner: reviewData.rating
        }
      });
      alert("Review submitted!");
      setReviewingId(null);
      setReviewData({ comment: "", rating: 5 });
    } catch (error) {
      alert(error.response?.data?.error || "Failed to submit review");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending": return "bg-orange-100 text-orange-600";
      case "confirmed": return "bg-blue-100 text-blue-600";
      case "visited": return "bg-green-100 text-green-600";
      case "cancelled": return "bg-red-100 text-red-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">My Bookings</h1>

        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading your bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-700">No bookings yet</h3>
            <p className="text-slate-500 mt-2 mb-6">You haven't requested any visits yet.</p>
            <Link to="/properties" className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl font-medium transition">
              Explore Properties
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div key={booking._id} className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col md:flex-row gap-6 shadow-sm hover:shadow-md transition">
                
                {/* Image */}
                <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                  {booking.propertyId?.images?.[0] ? (
                    <img src={booking.propertyId.images[0]} alt="Property" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">
                        {booking.propertyId?.title || "Unknown Property"}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        📍 {booking.propertyId?.location || "Unknown Location"}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <p className="text-xs text-slate-500">Visit Date</p>
                      <p className="font-semibold text-slate-700">{booking.date}</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <p className="text-xs text-slate-500">Visit Time</p>
                      <p className="font-semibold text-slate-700">{booking.timeSlot}</p>
                    </div>
                  </div>

                  {/* Actions based on status */}
                  {booking.status === "visited" && (
                    <div className="mt-4 border-t border-slate-100 pt-4">
                      {reviewingId === booking._id ? (
                        <div className="bg-pink-50 p-4 rounded-2xl">
                          <h4 className="font-bold text-slate-800 mb-3">Leave a Review</h4>
                          <div className="mb-3">
                            <label className="text-sm text-slate-600 block mb-1">Rating (1-5)</label>
                            <input 
                              type="number" min="1" max="5" 
                              value={reviewData.rating} 
                              onChange={e => setReviewData({...reviewData, rating: Number(e.target.value)})}
                              className="w-24 p-2 border border-pink-200 rounded-lg text-sm"
                            />
                          </div>
                          <div className="mb-3">
                            <label className="text-sm text-slate-600 block mb-1">Comment</label>
                            <textarea 
                              value={reviewData.comment} 
                              onChange={e => setReviewData({...reviewData, comment: e.target.value})}
                              className="w-full p-2 border border-pink-200 rounded-lg text-sm h-20"
                            ></textarea>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => setReviewingId(null)} className="px-4 py-2 bg-white text-slate-600 font-medium rounded-lg text-sm">Cancel</button>
                            <button onClick={() => submitReview(booking.propertyId._id)} className="px-4 py-2 bg-pink-500 text-white font-medium rounded-lg text-sm hover:bg-pink-600 transition">Submit Review</button>
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setReviewingId(booking._id)}
                          className="text-pink-500 font-medium text-sm hover:underline"
                        >
                          Leave a Review ⭐
                        </button>
                      )}
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}