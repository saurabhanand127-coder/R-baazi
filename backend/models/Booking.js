const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  entertainer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Entertainer',
    required: true
  },
  bookingDate: {
    type: Date,
    required: [true, 'Please specify a booking date']
  },
  timeSlot: {
    type: String,
    required: [true, 'Please specify a time slot']
  },
  durationHours: {
    type: Number,
    required: [true, 'Please specify duration in hours'],
    min: [1, 'Minimum booking is 1 hour']
  },
  locationAddress: {
    type: String,
    required: [true, 'Please specify a meeting location/address']
  },
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Confirmed' // Default to confirmed for instant booking feel
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', BookingSchema);
