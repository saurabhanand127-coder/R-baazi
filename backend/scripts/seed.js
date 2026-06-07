const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Entertainer = require('../models/Entertainer');
const User = require('../models/User');
const Booking = require('../models/Booking');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const entertainersData = [
  {
    name: "Aisha Sen",
    age: 21,
    category: "Call Girl",
    tagline: "Elite companion for exclusive private meetings & dinner dates",
    bio: "Aisha is a sophisticated and charming graduate offering premium private companionship. She is highly cultured, elegant, and discreet, making her the perfect choice for fine dining, corporate events, and quiet private getaways.",
    photos: ["/images/profile1.jpg"],
    pricePerHour: 12000,
    rating: 4.8,
    services: ["Private Escort", "Fine Dining Dates", "Discreet Hotel Visits", "Cocktail Parties"],
    availableSlots: ["18:00 - 20:00", "20:00 - 22:00", "22:00 - 00:00", "00:00 - 02:00"],
    location: {
      type: "Point",
      coordinates: [72.8720, 19.0790] // Close to Mumbai center
    },
    reviews: [
      {
        userName: "Rahul M.",
        rating: 5,
        comment: "Absolutely stunning and extremely professional. Aisha is an amazing conversationalist. Highly recommended."
      },
      {
        userName: "Vikram K.",
        rating: 4.6,
        comment: "Discreet, respectful, and very pleasant. Had a great dinner date."
      }
    ]
  },
  {
    name: "Natasha K.",
    age: 23,
    category: "Stripper",
    tagline: "Sensual bachelorette dancer & private lapdance specialist",
    bio: "Natasha is an exotic dancer with years of professional stage experience. Specializing in luxury bachelorette parties, private home pole performances, and highly energetic, themed dance routines. She brings elegance and thrill to every show.",
    photos: ["/images/profile2.jpg"],
    pricePerHour: 9000,
    rating: 4.9,
    services: ["Private Lapdances", "Bachelorette Bash", "Theme Costumes", "Pole Performance"],
    availableSlots: ["19:00 - 21:00", "21:00 - 23:00", "23:00 - 01:00", "01:00 - 03:00"],
    location: {
      type: "Point",
      coordinates: [72.8850, 19.0730] // East Mumbai offset
    },
    reviews: [
      {
        userName: "Sid G.",
        rating: 5,
        comment: "She completely stole the show at our bachelor party! Dynamic, gorgeous, and incredible moves."
      }
    ]
  },
  {
    name: "Rhea Sharma",
    age: 24,
    category: "VIP Companion",
    tagline: "Exclusive luxury hostess & high-end travel companion",
    bio: "Rhea is an international jet-setter offering high-end social companionship for corporate galas, yacht parties, and overseas vacation trips. Fluent in three languages, highly educated, and exudes modern class.",
    photos: ["/images/profile3.jpg"],
    pricePerHour: 20000,
    rating: 4.7,
    services: ["International Travel Companion", "Yacht Parties", "Red Carpet Escort", "Corporate Hosting"],
    availableSlots: ["12:00 - 16:00", "18:00 - 22:00", "22:00 - 02:00"],
    location: {
      type: "Point",
      coordinates: [72.8680, 19.0820] // North Mumbai offset
    },
    reviews: [
      {
        userName: "Anonymous HNW",
        rating: 5,
        comment: "Rhea accompanied me to a corporate retreat. She was the star of the night—extremely eloquent and elegant."
      }
    ]
  },
  {
    name: "Tanya Verma",
    age: 20,
    category: "Call Girl",
    tagline: "Charming, fun, and adventurous private model companion",
    bio: "Tanya is a fun-loving, independent model who loves partying, late night events, and private get-togethers. She has a bubbly, engaging personality that makes any client feel completely relaxed and valued.",
    photos: ["/images/profile4.jpg"],
    pricePerHour: 10000,
    rating: 4.6,
    services: ["Private Meetings", "Hotel Visits", "Party Hosting", "Bachelorette Guest"],
    availableSlots: ["18:00 - 20:00", "20:00 - 22:00", "22:00 - 00:00", "00:00 - 02:00"],
    location: {
      type: "Point",
      coordinates: [72.8800, 19.0700] // South Mumbai offset
    },
    reviews: [
      {
        userName: "Amit S.",
        rating: 4.5,
        comment: "Great experience. Very friendly, cheerful, and beautiful profile."
      }
    ]
  },
  {
    name: "Scarlett Rose",
    age: 22,
    category: "Stripper",
    tagline: "Seductive dance performer and private burlesque showgirl",
    bio: "Scarlett is famous for her sensual, high-energy dance routines and glamorous burlesque performances. She offers private bookings for luxury suites, villas, and premium club rooms, providing an unforgettable exotic dance experience.",
    photos: ["/images/profile5.jpg"],
    pricePerHour: 9500,
    rating: 4.8,
    services: ["Burlesque Shows", "Vip Suite Lapdance", "Sensual Dance Performance"],
    availableSlots: ["20:00 - 22:00", "22:00 - 00:00", "00:00 - 02:00", "02:00 - 04:00"],
    location: {
      type: "Point",
      coordinates: [72.8900, 19.0780] // Northeast Mumbai offset
    },
    reviews: [
      {
        userName: "Preet V.",
        rating: 5,
        comment: "Unmatched performance. Her stage presence is incredible. Will book again."
      }
    ]
  },
  {
    name: "Zoya Khan",
    age: 25,
    category: "VIP Companion",
    tagline: "Ultra-luxury companion for elite high-net-worth clients",
    bio: "Zoya offers high-status executive companionship. From luxury yacht cruises to exclusive private islands and high-society fundraisers, Zoya handles herself with impeccable grace, beauty, and absolute confidentiality.",
    photos: ["/images/profile6.jpg"],
    pricePerHour: 25000,
    rating: 5.0,
    services: ["Yacht Cruises", "Private Island Escapes", "Elite Social Hosting", "High Society Galas"],
    availableSlots: ["10:00 - 14:00", "18:00 - 22:00", "22:00 - 02:00"],
    location: {
      type: "Point",
      coordinates: [72.8610, 19.0680] // Southwest Mumbai offset
    },
    reviews: [
      {
        userName: "Karan D.",
        rating: 5,
        comment: "The absolute gold standard of companionship. Elegant, stunning, and extremely charming."
      }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/rbaazi');
    console.log('Connected to database for seeding...');

    // Clear existing data
    await Entertainer.deleteMany();
    await Booking.deleteMany();
    console.log('Cleared existing entertainers and bookings.');

    // Insert entertainers
    await Entertainer.insertMany(entertainersData);
    console.log('Successfully seeded database with premium entertainer profiles!');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
