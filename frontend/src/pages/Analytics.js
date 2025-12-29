import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Analytics.css';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
    fetchRecentReports();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get('/api/reports/analytics/summary');
      setAnalytics(res.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentReports = async () => {
    try {
      const res = await axios.get('/api/reports/my-reports');
      setRecentReports(res.data.slice(0, 10));
    } catch (error) {
      console.error('Error fetching recent reports:', error);
    }
  };

  if (loading) {
    return (
      <div className="analytics-page">
        <Navbar />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  const statusData = analytics?.reportsByStatus?.map(item => ({
    name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
    value: item.count
  })) || [];

  const categoryData = analytics?.reportsByCategory?.map(item => ({
    name: item._id,
    value: item.count
  })) || [];

  const COLORS = {
    open: '#22c55e',
    closed: '#ef4444',
    submitted: '#ef4444',
    'in-progress': '#f59e0b',
    resolved: '#22c55e'
  };

  const pieColors = statusData.map(item => {
    const status = item.name.toLowerCase();
    return COLORS[status] || '#6b7280';
  });

  return (
    <div className="analytics-page">
      <Navbar />
      <div className="analytics-container">
        <h1 className="analytics-title">Reports Analytics</h1>

        <div className="metrics-grid">
          <div className="metric-card">
            <h3 className="metric-label">Total Reports</h3>
            <p className="metric-value">{analytics?.totalReports || 0}</p>
          </div>
          <div className="metric-card">
            <h3 className="metric-label">Open Reports</h3>
            <p className="metric-value">{analytics?.openReports || 0}</p>
          </div>
          <div className="metric-card">
            <h3 className="metric-label">Closed Reports</h3>
            <p className="metric-value">{analytics?.closedReports || 0}</p>
          </div>
        </div>

        <div className="charts-grid">
          <div className="chart-card">
            <h3 className="chart-title">Reports by Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Reports by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="recent-reports-section">
          <h3 className="section-title">Recent Reports</h3>
          <table className="reports-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Reported By</th>
                <th>Status</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.map((report) => (
                <tr key={report._id}>
                  <td>{report._id.slice(-4)}</td>
                  <td>{report.reportedBy?.name || report.reporterEmail}</td>
                  <td>
                    <span className={`status-badge-table ${report.status.toLowerCase()}`}>
                      {report.status}
                    </span>
                  </td>
                  <td>{report.address.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

