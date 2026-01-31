import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, LogOut, Home, MessageSquare, Plus } from 'lucide-react';

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-dark text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <Car className="w-8 h-8" />
          <span>CarHub</span>
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-secondary transition">Home</Link>
          <Link to="/cars" className="hover:text-secondary transition">Browse Cars</Link>
          {user && <Link to="/chat" className="hover:text-secondary transition flex items-center gap-1">
            <MessageSquare className="w-4 h-4" /> Chat
          </Link>}
          {user?.role === 'agent' && <Link to="/agent/dashboard" className="hover:text-secondary transition">Dashboard</Link>}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm">{user.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-secondary hover:bg-red-700 px-4 py-2 rounded transition"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-secondary transition">Login</Link>
              <Link to="/register" className="bg-secondary hover:bg-red-700 px-4 py-2 rounded transition">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">About Us</h3>
            <p className="text-gray-400">Premium car dealership connecting agents with customers.</p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/cars" className="hover:text-white">Cars</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Follow Us</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white">Facebook</a></li>
              <li><a href="#" className="hover:text-white">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 CarHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
