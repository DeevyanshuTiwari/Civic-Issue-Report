import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { FiMapPin } from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterReports();
  }, [reports, categoryFilter, statusFilter, searchQuery]);

  const fetchReports = async () => {
    try {
      const res = await axios.get('/api/admin/reports');
      setReports(res.data);
      setFilteredReports(res.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterReports = () => {
    let filtered = [...reports];

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(r => r.category === categoryFilter);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(r => r.status === statusFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(r =>
        r.reporterEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredReports(filtered);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`/api/admin/reports/${id}/status`, { status: newStatus });
      fetchReports();
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report?')) {
      return;
    }

    try {
      await axios.delete(`/api/admin/reports/${id}`);
      fetchReports();
    } catch (error) {
      alert('Failed to delete report');
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'submitted':
        return '#ef4444';
      case 'in-progress':
        return '#f59e0b';
      case 'resolved':
        return '#22c55e';
      case 'closed':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  if (loading) {
    return (
      <div className="admin-dashboard-page">
        <Navbar isAdmin={true} />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      <Navbar isAdmin={true} />
      <div className="admin-container">
        <h1 className="admin-title">All Reported Issues</h1>
        <p className="admin-subtitle">Manage all reports submitted by users.</p>

        <div className="admin-filters">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="pothole">Pothole</option>
            <option value="streetlight">Streetlight</option>
            <option value="graffiti">Graffiti</option>
            <option value="trash">Trash</option>
            <option value="other">Other</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <input
            type="text"
            placeholder="Search reporter..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />

          <button onClick={filterReports} className="filter-btn">
            Filter
          </button>
        </div>

        <div className="admin-reports-list">
          {filteredReports.length === 0 ? (
            <div className="no-reports">No reports found.</div>
          ) : (
            filteredReports.map((report) => (
              <div key={report._id} className="admin-report-card">
                <div
                  className="status-badge-admin"
                  style={{ backgroundColor: getStatusColor(report.status) }}
                >
                  {report.status.toUpperCase()}
                </div>
                <h3 className="report-title-admin">{report.category}</h3>
                <div className="report-location-admin">
                  <FiMapPin />
                  <span>
                    {report.address.fullAddress || `${report.address.street}, ${report.address.city} (${report.address.pincode})`}
                  </span>
                </div>
                <p className="report-reporter-admin">
                  Reporter: {report.reportedBy?.name || 'Unknown'} ({report.reporterEmail})
                </p>
                <p className="report-description-admin">
                  {report.description || 'No description provided.'}
                </p>
                <div className="report-actions-admin">
                  <select
                    value={report.status}
                    onChange={(e) => handleStatusChange(report._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="submitted">Submitted</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    onClick={() => handleDelete(report._id)}
                    className="delete-btn-admin"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => navigate(`/admin/reports/${report._id}`)}
                    className="view-btn-admin"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

