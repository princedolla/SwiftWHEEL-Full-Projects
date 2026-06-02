import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { MdAdd, MdEdit, MdDelete, MdSearch } from 'react-icons/md';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const res = await api.get('/vehicles', { params: { search } });
      setVehicles(res.data.vehicles);
    } catch (err) {
      toast.error('Failed to fetch vehicles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Vehicles Management</h1>
        <button className="btn btn-primary">
          <MdAdd /> Add Vehicle
        </button>
      </div>

      <div className="glass-card">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-64">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-xl" />
            <input 
              type="text" 
              placeholder="Search vehicles..." 
              className="form-input pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center p-10"><div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full"></div></div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Plate Number</th>
                  <th>Model</th>
                  <th>Year</th>
                  <th>Status</th>
                  <th>Mileage</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-4">No vehicles found</td></tr>
                ) : (
                  vehicles.map(v => (
                    <tr key={v.id}>
                      <td className="font-bold">{v.plate_number}</td>
                      <td>{v.model || '-'}</td>
                      <td>{v.year || '-'}</td>
                      <td><span className={`badge badge-${v.status}`}>{v.status.replace('_', ' ')}</span></td>
                      <td>{v.mileage.toLocaleString()} km</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <button className="p-2 bg-surface-light rounded hover:bg-primary/20 text-text-muted hover:text-primary transition-colors">
                            <MdEdit />
                          </button>
                          <button className="p-2 bg-surface-light rounded hover:bg-danger/20 text-text-muted hover:text-danger transition-colors">
                            <MdDelete />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Vehicles;
