import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { MdAdd, MdEdit, MdDelete, MdWarning } from 'react-icons/md';

const Maintenance = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await api.get('/maintenance');
      setRecords(res.data.records);
    } catch (err) {
      toast.error('Failed to fetch maintenance records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Maintenance Records</h1>
        <button className="btn btn-primary">
          <MdAdd /> Schedule Service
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
                  <th>Description</th>
                  <th>Status</th>
                  <th>Cost</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-4">No maintenance records found</td></tr>
                ) : (
                  records.map(record => {
                    const isDue = record.status !== 'completed' && new Date(record.service_date) <= new Date();
                    return (
                      <tr key={record.id} className={isDue ? 'bg-danger/5' : ''}>
                        <td>
                          <div className="flex items-center gap-2">
                            {isDue && <MdWarning className="text-danger" title="Service Due" />}
                            {record.service_date}
                          </div>
                        </td>
                        <td className="font-bold">{record.vehicle?.plate_number}</td>
                        <td className="max-w-[200px] truncate">{record.description || '-'}</td>
                        <td><span className={`badge badge-${record.status}`}>{record.status.replace('_', ' ')}</span></td>
                        <td>{record.cost ? `$${record.cost}` : '-'}</td>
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
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Maintenance;
