const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['pothole', 'streetlight', 'graffiti', 'trash', 'other']
  },
  address: {
    street: String,
    landmark: String,
    city: String,
    pincode: String,
    fullAddress: String
  },
  location: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    }
  },
  description: {
    type: String,
    default: 'No description provided.'
  },
  photo: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['submitted', 'in-progress', 'resolved', 'closed'],
    default: 'submitted'
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reporterEmail: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

reportSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Report', reportSchema);

