import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import './AdminReportDetail.css';
import 'leaflet/dist/leaflet.css';

const AdminReportDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchReport();
  }, [id]);

  const fetchReport = async () => {
    try {
      const res = await axios.get(`/api/admin/reports/${id}`);
      setReport(res.data);
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-report-detail-page">
        <Navbar isAdmin={true} />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="admin-report-detail-page">
        <Navbar isAdmin={true} />
        <div className="error">Report not found</div>
      </div>
    );
  }

  const images = report.photo ? [report.photo] : [];
  const position = [report.location.latitude, report.location.longitude];

  return (
    <div className="admin-report-detail-page">
      <Navbar isAdmin={true} />
      <div className="detail-container">
        <button onClick={() => navigate('/admin')} className="back-btn">
          <FiArrowLeft /> Back to Dashboard
        </button>

        <div className="detail-card">
          <h2 className="detail-section-title">Report Details</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Report ID</label>
              <div className="detail-value">{report._id.slice(-8)}</div>
            </div>
            <div className="detail-item">
              <label>Category</label>
              <div className="detail-value">{report.category}</div>
            </div>
            <div className="detail-item">
              <label>Address</label>
              <div className="detail-value">
                {report.address.fullAddress || `${report.address.street}, ${report.address.city}, ${report.address.pincode}`}
              </div>
            </div>
            <div className="detail-item">
              <label>Reporter</label>
              <div className="detail-value">{report.reporterEmail}</div>
            </div>
            <div className="detail-item full-width">
              <label>Description</label>
              <div className="detail-value">{report.description || 'No description provided.'}</div>
            </div>
          </div>

          <h2 className="detail-section-title">Location</h2>
          <div className="map-wrapper">
            <MapContainer
              center={position}
              zoom={15}
              style={{ height: '400px', width: '100%', borderRadius: '8px' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={position} />
            </MapContainer>
          </div>

          {images.length > 0 && (
            <>
              <h2 className="detail-section-title">Attached Image</h2>
              <div className="image-container">
                <img
                  src={images[currentImageIndex].startsWith('http') ? images[currentImageIndex] : `http://localhost:5000${images[currentImageIndex]}`}
                  alt="Report"
                  className="report-image"
                />
                {images.length > 1 && (
                  <>
                    <button
                      className="image-nav prev"
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    >
                      <FiArrowLeft />
                    </button>
                    <button
                      className="image-nav next"
                      onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    >
                      <FiArrowRight />
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminReportDetail;

