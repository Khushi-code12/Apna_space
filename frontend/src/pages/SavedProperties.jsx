import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyCard from "../components/PropertyCard";

export default function SavedProperties() {
  const { user } = useAuth();
  
  // user.savedProperties should be populated if handled correctly by AuthContext
  // However, `getProfile` populates them, so `user.savedProperties` is an array of Property objects
  const savedProperties = user?.savedProperties || [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Saved Properties</h1>
        <p className="text-slate-500 mb-8">Properties you have liked and saved for later.</p>

        {savedProperties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-700">No saved properties</h3>
            <p className="text-slate-500 mt-2 mb-6">You haven't favorited any properties yet.</p>
            <Link to="/properties" className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl font-medium transition">
              Explore Properties
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedProperties.map((p) => {
              // Ensure we have a populated object, not just an ID
              if (typeof p === 'string') return null;
              return <PropertyCard key={p._id} p={p} />;
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
