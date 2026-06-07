const mongoose = require('mongoose');

const EntertainerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  age: {
    type: Number,
    required: [true, 'Please specify age (Must be 18+)'],
    min: [18, 'Age must be 18 or older']
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: ['Call Girl', 'Stripper', 'VIP Companion', 'Event Hostess', 'Dance Artist']
  },
  tagline: {
    type: String,
    required: [true, 'Please add a catchy tagline']
  },
  bio: {
    type: String,
    required: [true, 'Please add a description']
  },
  photos: {
    type: [String],
    default: []
  },
  pricePerHour: {
    type: Number,
    required: [true, 'Please specify hourly booking price (USD/INR)']
  },
  rating: {
    type: Number,
    default: 4.5
  },
  services: {
    type: [String],
    default: []
  },
  availableSlots: {
    type: [String],
    default: ['18:00 - 20:00', '20:00 - 22:00', '22:00 - 00:00', '00:00 - 02:00']
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  reviews: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      userName: {
        type: String,
        required: true
      },
      rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
      },
      comment: {
        type: String,
        required: true
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index location for geospatial queries (nearby searching)
EntertainerSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Entertainer', EntertainerSchema);
