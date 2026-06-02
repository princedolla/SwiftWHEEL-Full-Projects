import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { MdAdd, MdEdit, MdDelete, MdSearch } from 'react-icons/md';

const Trips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const fetchTrips = async () => {
    setLoading(true);
    try {
      const res = await api.get('/trips', { params: { search } });
      setTrips(res.data.trips);
    } catch (err) {
      toast.error('Failed to fetch trips');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Trip Management</h1>
        <button className="btn btn-primary">
          <MdAdd /> New Trip
        </button>
      </div>

      <div className="glass-card">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-64">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-xl" />
            <input 
              type="text" 
              placeholder="Search location..." 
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
                  <th>Vehicle</th>
                  <th>Driver</th>
                  <th>Route</th>
                  <th>Status</th>
                  <th>Cost</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {trips.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-4">No trips found</td></tr>
                ) : (
                  trips.map(t => (
                    <tr key={t.id}>
                      <td className="font-bold">{t.vehicle?.plate_number}</td>
                      <td>{t.driver?.name}</td>
                      <td>
                        <div className="text-sm">
                          <p className="text-text-muted">{t.start_location}</p>
                          <p className="text-xs">to</p>
                          <p>{t.end_location}</p>
                        </div>
                      </td>
                      <td><span className={`badge badge-${t.status}`}>{t.status.replace('_', ' ')}</span></td>
                      <td>{t.cost ? `$${t.cost}` : '-'}</td>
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

export default Trips;
