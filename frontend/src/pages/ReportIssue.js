import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './ReportIssue.css';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return position === null ? null : <Marker position={position} />;
}

const ReportIssue = () => {
  const navigate = useNavigate();
  const [position, setPosition] = useState([23.1815, 79.9864]); // Default to Jabalpur
  const [category, setCategory] = useState('');
  const [address, setAddress] = useState({
    street: '',
    landmark: '',
    city: '',
    pincode: ''
  });
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setPosition([position.coords.latitude, position.coords.longitude]);
        },
        () => {
          console.log('Geolocation denied');
        }
      );
    }
  }, []);

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setPosition([position.coords.latitude, position.coords.longitude]);
          // Reverse geocode to get address
          fetch(`https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`)
            .then(res => res.json())
            .then(data => {
              if (data.address) {
                setAddress({
                  street: data.address.road || '',
                  landmark: data.address.neighbourhood || '',
                  city: data.address.city || data.address.town || '',
                  pincode: data.address.postcode || ''
                });
              }
            })
            .catch(err => console.error('Geocoding error:', err));
        },
        () => {
          alert('Unable to get your location');
        }
      );
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!category) {
      setError('Please select a category');
      setLoading(false);
      return;
    }

    if (!position) {
      setError('Please select a location on the map');
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('category', category);
      formData.append('address', JSON.stringify({
        ...address,
        fullAddress: `${address.street}, ${address.landmark}, ${address.city}, ${address.pincode}`
      }));
      formData.append('location', JSON.stringify({
        latitude: position[0],
        longitude: position[1]
      }));
      formData.append('description', description || 'No description provided.');

      if (photo) {
        formData.append('photo', photo);
      }

      await axios.post('/api/reports', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      navigate('/my-reports');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit report');
      setLoading(false);
    }
  };

  return (
    <div className="report-issue-page">
      <Navbar />
      <div className="report-container">
        <h1 className="report-title">Report an Issue</h1>

        <div className="map-container">
          <MapContainer
            center={position}
            zoom={13}
            style={{ height: '400px', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <LocationMarker position={position} setPosition={setPosition} />
          </MapContainer>
          <button onClick={handleUseCurrentLocation} className="location-btn">
            Use My Current Location
          </button>
        </div>

        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select a category...</option>
              <option value="pothole">Pothole</option>
              <option value="streetlight">Streetlight</option>
              <option value="graffiti">Graffiti</option>
              <option value="trash">Trash</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="street">Street Address</label>
            <input
              type="text"
              id="street"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="landmark">Nearby Landmark (optional)</label>
            <input
              type="text"
              id="landmark"
              value={address.landmark}
              onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="pincode">Pincode</label>
              <input
                type="text"
                id="pincode"
                value={address.pincode}
                onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="photo">Upload Photo</label>
            <input
              type="file"
              id="photo"
              accept="image/*"
              onChange={handlePhotoChange}
            />
          </div>

          {photoPreview && (
            <div className="photo-preview">
              <img src={photoPreview} alt="Preview" />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="description">Add more details...</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              placeholder="Describe the issue in detail..."
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportIssue;

