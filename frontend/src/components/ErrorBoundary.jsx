import React from "react";
import { Link } from "react-router-dom";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-8 text-center shadow-xl border border-pink-100">
            <div className="text-6xl mb-4">🚨</div>
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Oops! Something went wrong.</h1>
            <p className="text-slate-500 mb-8">
              We encountered an unexpected error. Our team has been notified.
            </p>
            <button
              onClick={() => window.location.href = '/'}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
