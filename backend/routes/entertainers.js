const express = require('express');
const Entertainer = require('../models/Entertainer');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Haversine formula to compute distance in km
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(1)); // Rounded to 1 decimal place
};

// @desc    Get all entertainer profiles (with filters and proximity sorting)
// @route   GET /api/entertainers
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, lat, lng, search } = req.query;
    let query = {};

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Pricing filter
    if (minPrice || maxPrice) {
      query.pricePerHour = {};
      if (minPrice) query.pricePerHour.$gte = Number(minPrice);
      if (maxPrice) query.pricePerHour.$lte = Number(maxPrice);
    }

    // Search filter (searches name, services, tagline)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { tagline: { $regex: search, $options: 'i' } },
        { services: { $elemMatch: { $regex: search, $options: 'i' } } }
      ];
    }

    // Fetch listings
    let entertainers = await Entertainer.find(query);

    // If client coordinates are provided, compute distance and sort by proximity
    if (lat && lng) {
      const userLat = parseFloat(lat);
      const userLng = parseFloat(lng);

      entertainers = entertainers.map((ent) => {
        const entLng = ent.location.coordinates[0];
        const entLat = ent.location.coordinates[1];
        const distance = calculateDistance(userLat, userLng, entLat, entLng);
        
        // Return object with distance injected
        return {
          ...ent.toObject(),
          distance // in km
        };
      });

      // Sort by nearest
      entertainers.sort((a, b) => a.distance - b.distance);
    } else {
      // Return with dummy distance if location not active
      entertainers = entertainers.map((ent) => ({
        ...ent.toObject(),
        distance: parseFloat((Math.random() * 5 + 0.5).toFixed(1)) // random distance between 0.5 and 5.5 km
      }));
    }

    res.status(200).json({
      success: true,
      count: entertainers.length,
      data: entertainers
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get single entertainer profile
// @route   GET /api/entertainers/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const entertainer = await Entertainer.findById(req.params.id);
    if (!entertainer) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }
    res.status(200).json({ success: true, data: entertainer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Create an entertainer profile
// @route   POST /api/entertainers
// @access  Private/Admin
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { name, age, category, tagline, bio, pricePerHour, services, coordinates, photos } = req.body;

    const newProfile = await Entertainer.create({
      name,
      age,
      category,
      tagline,
      bio,
      pricePerHour,
      services,
      photos,
      location: {
        type: 'Point',
        coordinates: coordinates || [72.8777, 19.0760] // default Mumbai coordinates
      }
    });

    res.status(201).json({ success: true, data: newProfile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Post a review for an entertainer
// @route   POST /api/entertainers/:id/reviews
// @access  Private
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    if (!rating || !comment) {
      return res.status(400).json({ success: false, message: 'Please provide rating and comment' });
    }

    const entertainer = await Entertainer.findById(req.params.id);
    if (!entertainer) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    // Check if user already reviewed
    const alreadyReviewed = entertainer.reviews.find(
      (r) => r.userId.toString() === req.user.id.toString()
    );

    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'Profile already reviewed' });
    }

    const review = {
      userId: req.user.id,
      userName: req.user.name,
      rating: Number(rating),
      comment
    };

    entertainer.reviews.push(review);

    // Recalculate average rating
    const totalRating = entertainer.reviews.reduce((acc, item) => item.rating + acc, 0);
    entertainer.rating = parseFloat((totalRating / entertainer.reviews.length).toFixed(1));

    await entertainer.save();
    res.status(201).json({ success: true, message: 'Review added successfully', data: entertainer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
