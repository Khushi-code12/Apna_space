import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Map from "../components/Map";
import { useAuth } from "../context/AuthContext";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, toggleFavorite } = useAuth();
  const [p, setP] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    api.get(`/property/details/${id}`)
      .then(res => setP(res.data))
      .catch(err => console.error("Error fetching property:", err));
  }, [id]);

  const handleBooking = async () => {
    if (!bookingDate || !bookingTime) {
      alert("Please select both date and time");
      return;
    }
    if (!user) {
      alert("Please login to request a visit");
      return navigate("/login");
    }
    setIsBooking(true);
    try {
      await api.post("/booking/book", {
        propertyId: id,
        date: bookingDate,
        timeSlot: bookingTime
      });
      alert("Visit requested successfully!");
      setShowBookingModal(false);
    } catch (error) {
      alert(error.response?.data?.error || "Failed to book visit");
    } finally {
      setIsBooking(false);
    }
  };  if (!p) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-xl text-slate-400 font-medium">Loading property details...</div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: p.title,
        text: `Check out this property: ${p.title}`,
        url: window.location.href,
      }).catch((error) => console.log('Error sharing', error));
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const isFavorite = user?.savedProperties?.some(fav => fav._id === p._id || fav === p._id);

  const handleFavoriteClick = async () => {
    if (!user) {
      alert("Please login to save properties");
      return navigate("/login");
    }
    await toggleFavorite(p._id);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Helmet>
        <title>{p.title} - ApnaSpace</title>
        <meta name="description" content={p.description || "View this amazing property on ApnaSpace."} />
      </Helmet>
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-8 space-y-8">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {p.type}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${p.availability === 'available' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                {p.availability || 'Available'}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800">{p.title}</h1>
            <p className="text-slate-500 mt-2 flex items-center gap-2">
              <span>📍</span> {p.location}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleShare} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-pink-500 hover:border-pink-200 hover:bg-pink-50 transition shadow-sm">
              📤
            </button>
            <button onClick={handleFavoriteClick} className={`w-10 h-10 rounded-full bg-white border flex items-center justify-center transition shadow-sm ${isFavorite ? 'border-pink-500 text-pink-500 bg-pink-50' : 'border-slate-200 text-slate-600 hover:text-pink-500 hover:border-pink-200 hover:bg-pink-50'}`}>
              {isFavorite ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        {/* IMAGE GALLERY */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px] md:h-[500px]">
          <div className="md:col-span-3 rounded-3xl overflow-hidden shadow-sm relative group cursor-pointer bg-slate-200 h-full">
            <img 
              src={p.images?.[activeImg] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"} 
              className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
              alt="Main property"
            />
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full overflow-y-auto pr-2 custom-scrollbar">
            {p.images?.map((img, i) => (
              <div 
                key={i} 
                onClick={() => setActiveImg(i)}
                className={`rounded-2xl overflow-hidden h-[155px] shrink-0 cursor-pointer border-2 transition ${activeImg === i ? 'border-pink-500 opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
              </div>
            ))}
          </div>
        </div>

        {/* DETAILS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COL */}
          <div className="lg:col-span-2 space-y-8">
            
            <section className="bg-white p-6 md:p-8 rounded-3xl border border-pink-50 shadow-[0_4px_20px_-10px_rgba(236,72,153,0.1)]">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">About this property</h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {p.description || "A wonderful property located in a great neighborhood."}
              </p>
            </section>

            <section className="bg-white p-6 md:p-8 rounded-3xl border border-pink-50 shadow-[0_4px_20px_-10px_rgba(236,72,153,0.1)]">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {p.facilities?.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700">
                    <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-500">
                      ✨
                    </div>
                    <span className="font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white p-6 md:p-8 rounded-3xl border border-pink-50 shadow-[0_4px_20px_-10px_rgba(236,72,153,0.1)]">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Where you'll be</h2>
              <div className="h-[300px] w-full bg-slate-100 rounded-2xl relative overflow-hidden z-0">
                <Map coordinates={p.coordinates} title={p.title} />
              </div>
              {p.landmarks && (
                <p className="mt-4 text-slate-600">
                  <span className="font-semibold text-slate-800">Landmarks:</span> {p.landmarks}
                </p>
              )}
            </section>

          </div>

          {/* RIGHT COL (STICKY) */}
          <div className="relative">
            <div className="sticky top-24 bg-white p-6 rounded-3xl border border-pink-100 shadow-xl shadow-pink-100/50">
              <div className="flex justify-between items-end mb-6 border-b border-slate-100 pb-6">
                <div>
                  <span className="text-3xl font-bold text-pink-500">₹{p.price}</span>
                  <span className="text-slate-500 text-sm"> / month</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-800">⭐ {p.avgRating || 4.5}</div>
                  <div className="text-xs text-slate-500">{p.totalReviews || 0} reviews</div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Security Deposit</span>
                  <span className="font-medium text-slate-800">₹{p.deposit || 0}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Electricity</span>
                  <span className="font-medium text-slate-800">₹{p.electricity || 0}</span>
                </div>
                {p.foodCost > 0 && (
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Food Cost</span>
                    <span className="font-medium text-slate-800">₹{p.foodCost}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Room Type</span>
                  <span className="font-medium text-slate-800">{p.seater} Seater</span>
                </div>
              </div>

              {showContact ? (
                <div className="bg-pink-50 rounded-2xl p-4 border border-pink-200 mb-4">
                  <h4 className="font-bold text-slate-800 mb-2">Owner Details</h4>
                  <p className="text-sm text-slate-600">Name: {p.ownerId?.name || "N/A"}</p>
                  <p className="text-sm text-slate-600">Email: {p.ownerId?.email || "N/A"}</p>
                  <p className="text-sm text-slate-600">Phone: {p.ownerId?.phone || "Not provided"}</p>
                </div>
              ) : (
                <button 
                  onClick={() => setShowContact(true)}
                  className="w-full mb-4 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
                >
                  Contact Owner
                </button>
              )}

              {showBookingModal ? (
                <div className="bg-white p-4 rounded-2xl border-2 border-slate-200">
                  <h4 className="font-bold text-slate-800 mb-4">Schedule a Visit</h4>
                  <input 
                    type="date" 
                    value={bookingDate} 
                    onChange={e => setBookingDate(e.target.value)} 
                    className="w-full p-3 border border-slate-200 rounded-xl mb-3 text-sm"
                  />
                  <select 
                    value={bookingTime} 
                    onChange={e => setBookingTime(e.target.value)}
                    className="w-full p-3 border border-slate-200 rounded-xl mb-4 text-sm bg-white"
                  >
                    <option value="">Select Time</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                  </select>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setShowBookingModal(false)}
                      className="flex-1 bg-slate-100 text-slate-600 font-bold py-3 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleBooking}
                      disabled={isBooking}
                      className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl transition disabled:opacity-50"
                    >
                      {isBooking ? "..." : "Confirm"}
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="w-full bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-3 rounded-xl transition"
                >
                  Request a Visit
                </button>
              )}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}