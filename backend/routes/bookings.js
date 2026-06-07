const express = require('express');
const Booking = require('../models/Booking');
const Entertainer = require('../models/Entertainer');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @desc    Create a booking
// @route   POST /api/bookings
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { entertainerId, bookingDate, timeSlot, durationHours, locationAddress } = req.body;

    if (!entertainerId || !bookingDate || !timeSlot || !durationHours || !locationAddress) {
      return res.status(400).json({ success: false, message: 'All booking fields are required' });
    }

    // Verify entertainer exists
    const entertainer = await Entertainer.findById(entertainerId);
    if (!entertainer) {
      return res.status(404).json({ success: false, message: 'Entertainer profile not found' });
    }

    // Calculate total price
    const totalPrice = entertainer.pricePerHour * Number(durationHours);

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      entertainer: entertainerId,
      bookingDate,
      timeSlot,
      durationHours: Number(durationHours),
      locationAddress,
      totalPrice
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      data: booking
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate({
        path: 'entertainer',
        select: 'name category photos pricePerHour tagline'
      })
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Make sure booking belongs to user
    if (booking.user.toString() !== req.user.id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to modify this booking' });
    }

    booking.status = 'Cancelled';
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
