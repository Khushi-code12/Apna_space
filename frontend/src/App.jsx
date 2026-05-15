import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/Home";
import Details from "./pages/Details";
import AddProperty from "./pages/AddProperty";
import LocationPrompt from "./components/LocationPrompt";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OwnerDashboard from "./pages/OwnerDashboard";
import ViewAllProperties from "./pages/ViewAllProperties";
import MyBookings from "./pages/MyBookings";
import SavedProperties from "./pages/SavedProperties";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [userLocation, setUserLocation] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    // If the user has a location in DB, prefer it. Otherwise, use localStorage.
    if (user && user.location) {
      setUserLocation({
        coordinates: { lat: user.location.lat, lng: user.location.lng },
        address: user.location.name
      });
      localStorage.setItem("userLocation", JSON.stringify({
        coordinates: { lat: user.location.lat, lng: user.location.lng },
        address: user.location.name
      }));
    } else {
      const savedLocation = localStorage.getItem("userLocation");
      if (savedLocation) {
        setUserLocation(JSON.parse(savedLocation));
      }
    }
  }, [user]);

  const handleLocationSet = (locationData) => {
    setUserLocation(locationData);
  };

  if (!userLocation) {
    return (
      <LocationPrompt
        onLocationSet={handleLocationSet}
      />
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <Home
              userLocation={userLocation}
              setUserLocation={setUserLocation}
            />
          }
        />

        <Route path="/properties" element={<ViewAllProperties />} />
        <Route path="/property/:id" element={<Details />} />

        {/* Protected Routes */}
        <Route
          path="/add-property"
          element={
            <ProtectedRoute requireLocation={false}>
              <AddProperty />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requireLocation={false}>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute requireLocation={false}>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/saved"
          element={
            <ProtectedRoute requireLocation={false}>
              <SavedProperties />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;