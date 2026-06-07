import React, { useState, useEffect } from 'react';
import { ArrowLeft, Star, MapPin, IndianRupee, Calendar, ShieldAlert, CheckCircle, MessageSquare } from 'lucide-react';

export default function ProfileDetail({ 
  profileId, 
  onBack, 
  onBook, 
  user, 
  token,
  userCoordinates 
}) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Review inputs
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitLoading, setReviewSubmitLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const fetchProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/entertainers/${profileId}`);
      const data = await response.json();
      if (data.success) {
        setProfile(data.data);
      } else {
        setError(data.message || "Failed to load profile details");
      }
    } catch (err) {
      setError("Failed to load profile. Is backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [profileId]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first to submit a review.");
      return;
    }

    if (!comment.trim()) {
      setReviewError("Please write a comment.");
      return;
    }

    setReviewSubmitLoading(true);
    setReviewError('');

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/entertainers/${profileId}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ rating, comment })
      });

      const data = await response.json();
      if (data.success) {
        setComment('');
        // Reload profile to show new review & updated average rating
        await fetchProfile();
      } else {
        setReviewError(data.message || "Review failed to submit.");
      }
    } catch (err) {
      setReviewError("Failed to connect to server.");
    } finally {
      setReviewSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.centerContainer}>
        <div style={styles.spinner}></div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div style={styles.centerContainer}>
        <div className="glass-panel" style={styles.errorBox}>
          <p>{error || "Profile not found"}</p>
          <button onClick={onBack} style={styles.backBtn}>Back to Explore</button>
        </div>
      </div>
    );
  }

  // Calculate distance
  const entLng = profile.location.coordinates[0];
  const entLat = profile.location.coordinates[1];
  const [userLng, userLat] = userCoordinates;
  
  // Calculate distance in client side
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(1));
  };
  
  const distance = calculateDistance(userLat, userLng, entLat, entLng);

  return (
    <div style={styles.container} className="animate-fade-in">
      <button onClick={onBack} style={styles.backLink}>
        <ArrowLeft size={16} /> Back to Directory
      </button>

      <div style={styles.grid}>
        {/* Left column - Photos */}
        <div style={styles.photoCol}>
          <div className="glass-panel" style={styles.photoContainer}>
            <img 
              src={profile.photos[0] || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80'} 
              alt={profile.name} 
              style={styles.mainPhoto} 
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80'; }}
            />
            <div style={styles.photoOverlay}>
              <div style={styles.ageStamp}>18+ AGE VERIFIED</div>
              <div style={styles.availabilityStamp}>Available Tonight</div>
            </div>
          </div>
        </div>

        {/* Right column - Details */}
        <div style={styles.detailsCol}>
          <div style={styles.header}>
            <div style={styles.titleRow}>
              <h2 style={styles.name}>{profile.name}, <span style={styles.age}>{profile.age}</span></h2>
              <div style={styles.ratingGroup}>
                <Star size={16} fill="var(--color-gold)" color="var(--color-gold)" />
                <span style={styles.ratingNum}>{profile.rating}</span>
                <span style={styles.reviewsCount}>({profile.reviews.length} reviews)</span>
              </div>
            </div>
            <p style={styles.tagline}>"{profile.tagline}"</p>
          </div>

          {/* Core metadata panel */}
          <div className="glass-panel" style={styles.metaPanel}>
            <div style={styles.metaItem}>
              <IndianRupee size={20} color="var(--color-gold)" />
              <div>
                <span style={styles.metaVal}>₹{profile.pricePerHour.toLocaleString('en-IN')}/hr</span>
                <span style={styles.metaLbl}>Booking Rate</span>
              </div>
            </div>


            <div style={styles.metaItem}>
              <MapPin size={20} color="var(--color-gold)" />
              <div>
                <span style={styles.metaVal}>{distance} km</span>
                <span style={styles.metaLbl}>Proximity Distance</span>
              </div>
            </div>

            <div style={styles.metaItem}>
              <Calendar size={20} color="var(--color-gold)" />
              <div>
                <span style={styles.metaVal}>{profile.category}</span>
                <span style={styles.metaLbl}>Verified Type</span>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>About Me</h3>
            <p style={styles.bioText}>{profile.bio}</p>
          </div>

          {/* Services offered */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Offered Services</h3>
            <div style={styles.servicesGrid}>
              {profile.services.map((service, idx) => (
                <div key={idx} style={styles.serviceItem}>
                  <CheckCircle size={14} color="var(--color-gold)" />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Book Action */}
          <button onClick={() => onBook(profile)} style={styles.bookBtn}>
            Book Appointment Now
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div style={styles.reviewsSection} className="glass-panel">
        <h3 style={{...styles.sectionTitle, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px'}}>
          <MessageSquare size={20} color="var(--color-gold)" /> Reviews & Testimonials
        </h3>

        {/* Existing Reviews */}
        <div style={styles.reviewsList}>
          {profile.reviews.length > 0 ? (
            profile.reviews.map((rev) => (
              <div key={rev._id} style={styles.reviewCard}>
                <div style={styles.revHeader}>
                  <span style={styles.revName}>{rev.userName}</span>
                  <div style={styles.revStars}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={12} 
                        fill={i < Math.round(rev.rating) ? 'var(--color-gold)' : 'transparent'} 
                        color="var(--color-gold)" 
                      />
                    ))}
                  </div>
                </div>
                <p style={styles.revComment}>{rev.comment}</p>
                <span style={styles.revDate}>{new Date(rev.createdAt).toLocaleDateString()}</span>
              </div>
            ))
          ) : (
            <p style={{color: 'var(--color-text-muted)', fontStyle: 'italic'}}>No reviews yet. Be the first to leave a feedback!</p>
          )}
        </div>

        {/* Add Review Box */}
        {user ? (
          <form onSubmit={handleReviewSubmit} style={styles.reviewForm}>
            <h4 style={styles.formTitle}>Leave a Review</h4>
            {reviewError && <p style={styles.reviewError}>{reviewError}</p>}
            
            <div style={styles.ratingSelector}>
              <span style={{fontSize: '0.9rem'}}>Rating: </span>
              {[1, 2, 3, 4, 5].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setRating(val)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '2px'
                  }}
                >
                  <Star 
                    size={20} 
                    fill={val <= rating ? 'var(--color-gold)' : 'transparent'} 
                    color="var(--color-gold)" 
                  />
                </button>
              ))}
            </div>

            <textarea
              placeholder="Share your experience anonymously..."
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={styles.textarea}
            />

            <button type="submit" disabled={reviewSubmitLoading} style={styles.reviewSubmitBtn}>
              {reviewSubmitLoading ? 'Submitting...' : 'Post Anonymous Review'}
            </button>
          </form>
        ) : (
          <div style={styles.loginReviewBox}>
            <p>You must be signed in to submit an anonymous client review.</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '30px 24px 80px 24px'
  },
  backLink: {
    background: 'transparent',
    border: 'none',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.95rem',
    marginBottom: '24px',
    padding: '4px 0'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1.8fr',
    gap: '40px',
    marginBottom: '40px'
  },
  photoCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  photoContainer: {
    position: 'relative',
    borderRadius: '16px',
    overflow: 'hidden',
    height: '480px',
    border: '1px solid var(--color-border)'
  },
  mainPhoto: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(to top, rgba(10,9,11,0.95) 0%, rgba(10,9,11,0) 100%)',
    padding: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  },
  ageStamp: {
    background: 'var(--color-rose)',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold'
  },
  availabilityStamp: {
    background: 'rgba(0, 200, 83, 0.2)',
    border: '1px solid rgb(0, 200, 83)',
    color: 'rgb(0, 230, 118)',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold'
  },
  detailsCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  header: {
    marginBottom: '24px'
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '8px'
  },
  name: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#fff'
  },
  age: {
    color: 'var(--color-text-muted)',
    fontWeight: '400'
  },
  ratingGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  ratingNum: {
    fontWeight: 'bold',
    color: 'var(--color-gold)',
    fontSize: '1.1rem'
  },
  reviewsCount: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)'
  },
  tagline: {
    fontSize: '1.1rem',
    fontStyle: 'italic',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4'
  },
  metaPanel: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    padding: '20px',
    marginBottom: '24px',
    border: '1px solid var(--color-border)'
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  metaVal: {
    display: 'block',
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#fff'
  },
  metaLbl: {
    fontSize: '0.75rem',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase'
  },
  section: {
    marginBottom: '24px'
  },
  sectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: 'var(--color-gold)',
    marginBottom: '10px'
  },
  bioText: {
    color: 'var(--color-text-muted)',
    fontSize: '0.98rem',
    lineHeight: '1.6'
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px'
  },
  serviceItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.9rem',
    color: 'var(--color-text-muted)'
  },
  bookBtn: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0c0a0e',
    border: 'none',
    padding: '16px',
    fontSize: '1.1rem',
    fontWeight: '700',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'var(--transition-smooth)',
    boxShadow: 'var(--glow-gold)'
  },
  reviewsSection: {
    padding: '30px',
    marginTop: '40px',
    border: '1px solid rgba(255,255,255,0.05)'
  },
  reviewsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '30px'
  },
  reviewCard: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.04)',
    borderRadius: '8px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  revHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  revName: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#fff'
  },
  revStars: {
    display: 'flex',
    gap: '2px'
  },
  revComment: {
    fontSize: '0.92rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4'
  },
  revDate: {
    fontSize: '0.75rem',
    color: 'var(--color-text-muted)',
    alignSelf: 'flex-end'
  },
  reviewForm: {
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  formTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#fff'
  },
  reviewError: {
    color: 'var(--color-rose)',
    fontSize: '0.85rem'
  },
  ratingSelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '4px'
  },
  textarea: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    padding: '12px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'var(--font-sans)'
  },
  reviewSubmitBtn: {
    alignSelf: 'flex-start',
    background: 'var(--bg-tertiary)',
    color: 'var(--color-gold)',
    border: '1px solid var(--color-border)',
    padding: '8px 16px',
    fontSize: '0.88rem',
    fontWeight: '600',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'var(--transition-fast)'
  },
  loginReviewBox: {
    padding: '20px',
    textAlign: 'center',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '8px',
    border: '1px dashed rgba(255,255,255,0.1)',
    color: 'var(--color-text-muted)',
    fontSize: '0.9rem'
  },
  centerContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px'
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid rgba(226, 186, 110, 0.1)',
    borderTop: '3px solid var(--color-gold)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  errorBox: {
    padding: '30px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px'
  },
  backBtn: {
    background: 'var(--color-gold)',
    color: '#000',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer'
  }
};

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @media (max-width: 768px) {
      div[style*="gridTemplateColumns: 1.2fr 1.8fr"] {
        grid-template-columns: 1fr !important;
        gap: 24px !important;
      }
    }
  `;
  document.head.appendChild(style);
}
