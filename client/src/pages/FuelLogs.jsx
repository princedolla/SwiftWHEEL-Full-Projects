import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { MdAdd, MdDelete } from 'react-icons/md';

const FuelLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/fuel-logs');
      setLogs(res.data.fuelLogs);
    } catch (err) {
      toast.error('Failed to fetch fuel logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Fuel Management</h1>
        <button className="btn btn-primary">
          <MdAdd /> Log Fuel
        </button>
      </div>

      <div className="glass-card">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center p-10"><div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full"></div></div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Vehicle</th>
                  <th>Liters</th>
                  <th>Cost</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {logs.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-4">No fuel logs found</td></tr>
                ) : (
                  logs.map(log => (
                    <tr key={log.id}>
                      <td>{log.logged_at}</td>
                      <td className="font-bold">{log.vehicle?.plate_number}</td>
                      <td>{log.liters} L</td>
                      <td>${log.cost}</td>
                      <td>
                        <button className="p-2 bg-surface-light rounded hover:bg-danger/20 text-text-muted hover:text-danger transition-colors">
                          <MdDelete />
                        </button>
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

export default FuelLogs;
