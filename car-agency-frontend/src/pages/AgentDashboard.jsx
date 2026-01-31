import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { carAPI } from '../utils/api';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const AgentDashboard = () => {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: new Date().getFullYear(),
    price: '',
    color: '',
    mileage: '',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    description: '',
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await carAPI.getAgentCars();
      setCars(response.data);
    } catch (error) {
      console.error('Failed to fetch cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await carAPI.updateCar(editingId, formData);
      } else {
        await carAPI.createCar(formData);
      }
      fetchCars();
      setFormData({
        make: '',
        model: '',
        year: new Date().getFullYear(),
        price: '',
        color: '',
        mileage: '',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        description: '',
      });
      setShowForm(false);
      setEditingId(null);
    } catch (error) {
      console.error('Failed to save car:', error);
    }
  };

  const handleEdit = (car) => {
    setFormData(car);
    setEditingId(car._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await carAPI.deleteCar(id);
        fetchCars();
      } catch (error) {
        console.error('Failed to delete car:', error);
      }
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Agent Dashboard</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({
                make: '',
                model: '',
                year: new Date().getFullYear(),
                price: '',
                color: '',
                mileage: '',
                fuelType: 'Petrol',
                transmission: 'Automatic',
                description: '',
              });
            }}
            className="bg-secondary hover:bg-red-700 text-white px-4 py-2 rounded flex items-center gap-2 transition"
          >
            <Plus className="w-4 h-4" />
            Add Car
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit Car' : 'Add New Car'}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="make"
                placeholder="Make (e.g., Toyota)"
                value={formData.make}
                onChange={handleChange}
                className="border rounded px-4 py-2"
                required
              />
              <input
                type="text"
                name="model"
                placeholder="Model (e.g., Camry)"
                value={formData.model}
                onChange={handleChange}
                className="border rounded px-4 py-2"
                required
              />
              <input
                type="number"
                name="year"
                placeholder="Year"
                value={formData.year}
                onChange={handleChange}
                className="border rounded px-4 py-2"
                required
              />
              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="border rounded px-4 py-2"
                required
              />
              <input
                type="text"
                name="color"
                placeholder="Color"
                value={formData.color}
                onChange={handleChange}
                className="border rounded px-4 py-2"
                required
              />
              <input
                type="number"
                name="mileage"
                placeholder="Mileage"
                value={formData.mileage}
                onChange={handleChange}
                className="border rounded px-4 py-2"
                required
              />
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                className="border rounded px-4 py-2"
              >
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>
                <option>Electric</option>
              </select>
              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
                className="border rounded px-4 py-2"
              >
                <option>Automatic</option>
                <option>Manual</option>
              </select>
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="border rounded px-4 py-2 md:col-span-2"
              />
              <div className="flex gap-4 md:col-span-2">
                <button
                  type="submit"
                  className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded transition"
                >
                  {editingId ? 'Update Car' : 'Add Car'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-blue-700 h-32 flex items-center justify-center text-white">
                {car.make} {car.model}
              </div>
              <div className="p-4">
                <p className="text-2xl font-bold text-secondary mb-2">${car.price.toLocaleString()}</p>
                <div className="text-sm text-gray-600 space-y-1 mb-4">
                  <p>Year: {car.year}</p>
                  <p>Mileage: {car.mileage.toLocaleString()} miles</p>
                  <p>{car.fuelType} • {car.transmission}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(car)}
                    className="flex-1 bg-primary hover:bg-blue-700 text-white px-3 py-2 rounded text-sm flex items-center justify-center gap-1 transition"
                  >
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(car._id)}
                    className="flex-1 bg-secondary hover:bg-red-700 text-white px-3 py-2 rounded text-sm flex items-center justify-center gap-1 transition"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {cars.length === 0 && !showForm && (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-xl text-gray-600 mb-4">No cars listed yet</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-secondary hover:bg-red-700 text-white px-6 py-2 rounded transition"
            >
              Add Your First Car
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
