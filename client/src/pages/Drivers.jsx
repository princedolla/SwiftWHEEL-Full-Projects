import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { MdAdd, MdEdit, MdDelete, MdSearch } from 'react-icons/md';

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/drivers', { params: { search } });
      setDrivers(res.data.drivers);
    } catch (err) {
      toast.error('Failed to fetch drivers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Drivers Management</h1>
        <button className="btn btn-primary">
          <MdAdd /> Add Driver
        </button>
      </div>

      <div className="glass-card">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-64">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-xl" />
            <input 
              type="text" 
              placeholder="Search drivers..." 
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
                  <th>Name</th>
                  <th>License Number</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {drivers.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-4">No drivers found</td></tr>
                ) : (
                  drivers.map(d => (
                    <tr key={d.id}>
                      <td className="font-bold">{d.name}</td>
                      <td>{d.license_number}</td>
                      <td>{d.phone || '-'}</td>
                      <td><span className={`badge badge-${d.status}`}>{d.status.replace('_', ' ')}</span></td>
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

export default Drivers;
