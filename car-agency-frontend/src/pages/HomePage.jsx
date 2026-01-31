import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, Users, MessageSquare, TrendingUp } from 'lucide-react';

export const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-light to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Premium Car Dealership Platform</h1>
          <p className="text-xl mb-8">Connect with professional agents and find your perfect car</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate('/cars')}
              className="bg-secondary hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition"
            >
              Browse Cars
            </button>
            {!user && (
              <button
                onClick={() => navigate('/register')}
                className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition"
              >
                Get Started
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose CarHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Car className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Premium Selection</h3>
              <p className="text-gray-600">Browse hundreds of quality vehicles from trusted agents</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-secondary" />
              <h3 className="text-xl font-bold mb-2">Expert Agents</h3>
              <p className="text-gray-600">Connect with experienced professionals in the industry</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Real-time Chat</h3>
              <p className="text-gray-600">Instant communication with agents for quick decisions</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-secondary" />
              <h3 className="text-xl font-bold mb-2">Best Deals</h3>
              <p className="text-gray-600">Competitive prices and transparent negotiations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to find your dream car?</h2>
          {!user ? (
            <button
              onClick={() => navigate('/register')}
              className="bg-secondary hover:bg-red-700 px-8 py-3 rounded-lg font-bold transition"
            >
              Sign Up Today
            </button>
          ) : (
            <button
              onClick={() => navigate('/cars')}
              className="bg-secondary hover:bg-red-700 px-8 py-3 rounded-lg font-bold transition"
            >
              Start Shopping
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
