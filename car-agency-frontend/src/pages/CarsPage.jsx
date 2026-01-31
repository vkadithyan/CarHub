import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { carAPI, chatAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, MapPin, Zap, Users } from 'lucide-react';

export const CarsPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ make: '', priceMax: 1000000 });
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await carAPI.getAllCars();
      setCars(response.data);
    } catch (error) {
      console.error('Failed to fetch cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChat = async (car) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await chatAPI.getOrCreateConversation({
        customerId: user.id,
        agentId: car.agentId?.id || car.agentId,
        carId: car.id || car._id,
      });
      navigate(`/chat/${response.data.id}`);
    } catch (error) {
      console.error('Failed to create conversation:', error);
    }
  };

  const filteredCars = cars.filter((car) => {
    if (filter.make && !car.make.toLowerCase().includes(filter.make.toLowerCase())) return false;
    if (car.price > filter.priceMax) return false;
    return true;
  });

  if (loading) return <div className="text-center py-12">Loading cars...</div>;

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Available Vehicles</h1>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Filter by make..."
              value={filter.make}
              onChange={(e) => setFilter({ ...filter, make: e.target.value })}
              className="border rounded px-4 py-2"
            />
            <select
              value={filter.priceMax}
              onChange={(e) => setFilter({ ...filter, priceMax: Number(e.target.value) })}
              className="border rounded px-4 py-2"
            >
              <option value={1000000}>All Prices</option>
              <option value={10000}>Under $10,000</option>
              <option value={25000}>Under $25,000</option>
              <option value={50000}>Under $50,000</option>
            </select>
            <button
              onClick={() => setFilter({ make: '', priceMax: 1000000 })}
              className="bg-primary text-white rounded px-4 py-2 hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Cars Grid */}
        {filteredCars.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No cars found matching your criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => (
              <div key={car._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="bg-gradient-to-r from-primary to-blue-700 h-48 flex items-center justify-center text-white">
                  <Car className="w-16 h-16" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">
                    {car.make} {car.model}
                  </h3>
                  <p className="text-gray-600 mb-4">{car.year}</p>

                  <div className="space-y-2 mb-4">
                    <p className="font-bold text-2xl text-secondary">${car.price.toLocaleString()}</p>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{car.mileage.toLocaleString()} miles</span>
                      <span>{car.fuelType}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{car.transmission}</span>
                      <span>{car.color}</span>
                    </div>
                  </div>

                  {car.agentId && (
                    <div className="bg-light p-3 rounded mb-4 text-sm">
                      <p className="font-bold">{car.agentId.name || 'Agent'}</p>
                      <p className="text-gray-600">{car.agentId.phoneNumber}</p>
                    </div>
                  )}

                  <button
                    onClick={() => handleChat(car)}
                    className="w-full bg-secondary hover:bg-red-700 text-white font-bold py-2 rounded flex items-center justify-center gap-2 transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Contact Agent
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Simple car icon
const Car = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm11 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM5 11l1.5-4.5h11L19 11H5z" />
  </svg>
);
