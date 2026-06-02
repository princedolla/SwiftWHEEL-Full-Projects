import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  MdDirectionsCar, 
  MdPerson, 
  MdMap, 
  MdWarning,
  MdLocalGasStation
} from 'react-icons/md';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';

const StatCard = ({ title, value, subtext, icon, colorClass }) => (
  <div className="glass-card animate-fade-in">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-text-muted text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold mb-1">{value}</h3>
        {subtext && <p className="text-xs text-text-muted">{subtext}</p>}
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}>
        {icon}
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard');
        setStats(res.data);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="flex justify-center p-10"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div></div>;
  if (!stats) return <div className="text-center text-text-muted mt-10">Failed to load dashboard data.</div>;

  // Mock data for charts if none exists
  const mockChartData = [
    { name: 'Mon', trips: 12, cost: 1500 },
    { name: 'Tue', trips: 19, cost: 2300 },
    { name: 'Wed', trips: 15, cost: 1800 },
    { name: 'Thu', trips: 22, cost: 2800 },
    { name: 'Fri', trips: 28, cost: 3500 },
    { name: 'Sat', trips: 14, cost: 1700 },
    { name: 'Sun', trips: 8, cost: 900 },
  ];

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Fleet Overview</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard 
          title="Total Vehicles" 
          value={stats.vehicles.total} 
          subtext={`${stats.vehicles.active} Active • ${stats.vehicles.maintenance} In Maintenance`}
          icon={<MdDirectionsCar className="text-2xl" />}
          colorClass="bg-primary/20 text-primary"
        />
        <StatCard 
          title="Active Trips" 
          value={stats.trips.active} 
          subtext={`Out of ${stats.trips.total} total trips`}
          icon={<MdMap className="text-2xl" />}
          colorClass="bg-success/20 text-success"
        />
        <StatCard 
          title="Total Fuel Spend" 
          value={`$${stats.fuel.totalCost.toLocaleString()}`} 
          subtext={`${stats.fuel.totalLiters} Liters consumed`}
          icon={<MdLocalGasStation className="text-2xl" />}
          colorClass="bg-secondary/20 text-secondary"
        />
        <StatCard 
          title="Maintenance Alerts" 
          value={stats.maintenanceAlerts} 
          subtext="Services due or overdue"
          icon={<MdWarning className="text-2xl" />}
          colorClass={stats.maintenanceAlerts > 0 ? "bg-danger/20 text-danger" : "bg-success/20 text-success"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="glass-card">
          <h3 className="text-lg font-semibold mb-4">Trips Activity (Week)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Bar dataKey="trips" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card">
          <h3 className="text-lg font-semibold mb-4">Recent Trips</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Driver</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentTrips.length === 0 ? (
                  <tr><td colSpan="3" className="text-center py-4">No recent trips</td></tr>
                ) : (
                  stats.recentTrips.map(trip => (
                    <tr key={trip.id}>
                      <td className="font-medium">{trip.vehicle?.plate_number}</td>
                      <td>{trip.driver?.name}</td>
                      <td>
                        <span className={`badge badge-${trip.status}`}>{trip.status.replace('_', ' ')}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
