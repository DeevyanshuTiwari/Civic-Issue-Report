import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { FiMapPin } from 'react-icons/fi';
import './MyReports.css';

const MyReports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterReports();
  }, [reports, categoryFilter, statusFilter]);

  const fetchReports = async () => {
    try {
      const res = await axios.get('/api/reports/my-reports');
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

    setFilteredReports(filtered);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report?')) {
      return;
    }

    try {
      await axios.delete(`/api/reports/${id}`);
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

  const getStatusLabel = (status) => {
    return status.toUpperCase();
  };

  if (loading) {
    return (
      <div className="my-reports-page">
        <Navbar />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="my-reports-page">
      <Navbar />
      <div className="reports-container">
        <div className="filters-section">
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

          <button onClick={filterReports} className="filter-btn">
            Filter
          </button>
        </div>

        <div className="reports-grid">
          {filteredReports.length === 0 ? (
            <div className="no-reports">
              <p>No reports found. <a href="/report">Create your first report</a></p>
            </div>
          ) : (
            filteredReports.map((report) => (
              <div key={report._id} className="report-card">
                <div
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(report.status) }}
                >
                  {getStatusLabel(report.status)}
                </div>
                <h3 className="report-card-title">{report.category}</h3>
                <div className="report-card-location">
                  <FiMapPin />
                  <span>
                    {report.address.fullAddress || `${report.address.street}, ${report.address.city} (${report.address.pincode})`}
                  </span>
                </div>
                <p className="report-card-description">{report.description}</p>
                <div className="report-card-actions">
                  <button
                    onClick={() => navigate(`/report?edit=${report._id}`)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(report._id)}
                    className="delete-btn"
                  >
                    Delete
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

export default MyReports;

