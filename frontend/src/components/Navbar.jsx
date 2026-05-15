import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-pink-100 shadow-[0_4px_20px_rgba(236,72,153,0.08)]">

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">

        <div className="flex items-center justify-between">

          {/* LOGO */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div>
              <h1 className="text-2xl font-bold text-pink-500 ">
              🏠  ApnaSpace
              </h1>
            </div>
          </div>

          {/* MENU */}
          <div className="hidden md:flex items-center gap-2">

            <button
              onClick={() => navigate("/")}
              className="px-5 py-2 rounded-xl text-gray-700 hover:bg-pink-50 hover:text-pink-500 transition-all duration-300 font-medium"
            >
              Home
            </button>

            <button
              onClick={() => navigate("/properties")}
              className="px-5 py-2 rounded-xl text-gray-700 hover:bg-pink-50 hover:text-pink-500 transition-all duration-300 font-medium"
            >
              Explore
            </button>

            {user && (
              <>
                <button
                  onClick={() => navigate("/saved")}
                  className="px-5 py-2 rounded-xl text-gray-700 hover:bg-pink-50 hover:text-pink-500 transition-all duration-300 font-medium flex items-center gap-2"
                >
                  <span className="text-pink-500">❤️</span> Saved
                </button>

                <button
                  onClick={() => navigate("/my-bookings")}
                  className="px-5 py-2 rounded-xl text-gray-700 hover:bg-pink-50 hover:text-pink-500 transition-all duration-300 font-medium"
                >
                  Bookings
                </button>

                {(user.role.includes("owner") || user.role.includes("admin")) && (
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="px-5 py-2 rounded-xl text-gray-700 hover:bg-pink-50 hover:text-pink-500 transition-all duration-300 font-medium"
                  >
                    Dashboard
                  </button>
                )}
              </>
            )}

          </div>

          {/* ACTIONS */}
          <div className="flex gap-3 items-center">
            {!user ? (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="text-pink-500 font-semibold px-4 hover:underline"
                >
                  Log in
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/add-property")}
                  className="hidden md:block border-2 border-pink-500 text-pink-500 hover:bg-pink-50 px-5 py-2 rounded-2xl font-semibold transition"
                >
                  List Property
                </button>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2 rounded-2xl font-semibold transition"
                >
                  Log out
                </button>
              </>
            )}
          </div>

        </div>

      </div>

    </header>
  );
}