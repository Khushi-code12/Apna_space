import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import api from "../services/api";
import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";
import Footer from "../components/Footer";
import PropertySkeleton from "../components/PropertySkeleton";

export default function ViewAllProperties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [filters, setFilters] = useState({
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    category: searchParams.get("category") || "",
    gender: searchParams.get("gender") || "",
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      // Get location from localStorage
      const locStr = localStorage.getItem("userLocation");
      let lat = "";
      let lng = "";
      if (locStr) {
        const loc = JSON.parse(locStr);
        if (loc.coordinates) {
          lat = loc.coordinates.lat;
          lng = loc.coordinates.lng;
        }
      }

      const res = await api.get("/property/search", {
        params: {
          ...filters,
          lat,
          lng,
          page: 1,
          limit: 50 // simplistic pagination for now
        }
      });
      setProperties(res.data);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [searchParams]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (filters.minPrice) params.set("minPrice", filters.minPrice);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    if (filters.category) params.set("category", filters.category);
    if (filters.gender) params.set("gender", filters.gender);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Helmet>
        <title>Explore Properties - ApnaSpace</title>
        <meta name="description" content="Find the best PGs, hostels, and flats on ApnaSpace." />
      </Helmet>
      <Navbar />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* SIDEBAR FILTERS */}
        <aside className="w-full md:w-64 shrink-0 bg-white p-6 rounded-3xl border border-pink-100 shadow-sm h-fit">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Filters</h3>

          <div className="space-y-6">
            {/* Price Range */}
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Budget (₹)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  name="minPrice"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  className="w-full p-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-pink-300"
                />
                <input
                  type="number"
                  name="maxPrice"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  className="w-full p-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-pink-300"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Category</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full p-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-pink-300 bg-white"
              >
                <option value="">All</option>
                <option value="pg">PG</option>
                <option value="flat">Flat</option>
                <option value="student">Student Hostel</option>
                <option value="working">Working Professionals</option>
              </select>
            </div>

            {/* Gender */}
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Gender Preference</label>
              <select
                name="gender"
                value={filters.gender}
                onChange={handleFilterChange}
                className="w-full p-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-pink-300 bg-white"
              >
                <option value="">Any</option>
                <option value="boys">Boys Only</option>
                <option value="girls">Girls Only</option>
              </select>
            </div>

            <button
              onClick={applyFilters}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-medium py-3 rounded-xl transition"
            >
              Apply Filters
            </button>
          </div>
        </aside>

        {/* PROPERTY GRID */}
        <main className="flex-1">
          <div className="mb-6 flex justify-between items-end">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
                Properties in your area
              </h1>
              <p className="text-slate-500 mt-1">
                Showing {properties.length} results based on your location and filters
              </p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <PropertySkeleton key={i} />
              ))}
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-bold text-slate-700">No properties found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your filters or search area</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map(p => (
                <PropertyCard key={p._id} p={p} />
              ))}
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
