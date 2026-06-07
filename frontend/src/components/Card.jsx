import React from 'react';
import { Star, MapPin, IndianRupee } from 'lucide-react';

export default function Card({ entertainer, onViewProfile, onBook }) {
  const { name, age, category, tagline, photos, pricePerHour, rating, distance } = entertainer;
  const mainPhoto = photos && photos.length > 0 ? photos[0] : '/images/placeholder.jpg';

  return (
    <div className="glass-panel-gold animate-slide-up" style={styles.card}>
      <div style={styles.imageContainer}>
        <img 
          src={mainPhoto} 
          alt={name} 
          style={styles.image} 
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60'; }} 
        />
        <div style={styles.categoryBadge}>{category}</div>
        <div style={styles.ageBadge}>18+ Verified</div>
      </div>
      
      <div style={styles.content}>
        <div style={styles.headerRow}>
          <h3 style={styles.name}>{name}, <span style={styles.age}>{age}</span></h3>
          <div style={styles.ratingGroup}>
            <Star size={14} fill="var(--color-gold)" color="var(--color-gold)" />
            <span style={styles.ratingText}>{rating}</span>
          </div>
        </div>

        <p style={styles.tagline}>{tagline}</p>

        <div style={styles.metaInfo}>
          <div style={styles.infoItem}>
            <MapPin size={14} color="var(--color-gold)" />
            <span>{distance} km away</span>
          </div>
          <div style={styles.infoItem}>
            <IndianRupee size={14} color="var(--color-gold)" />
            <span style={styles.price}>₹{pricePerHour.toLocaleString('en-IN')} / hr</span>
          </div>
        </div>


        <div style={styles.actions}>
          <button 
            onClick={() => onViewProfile(entertainer._id)} 
            style={styles.btnSecondary}
          >
            View Portfolio
          </button>
          <button 
            onClick={() => onBook(entertainer)} 
            style={styles.btnPrimary}
          >
            Book Slot
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    height: '100%'
  },
  imageContainer: {
    position: 'relative',
    height: '240px',
    width: '100%',
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease'
  },
  categoryBadge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    background: 'rgba(10, 9, 11, 0.75)',
    border: '1px solid var(--color-border)',
    color: 'var(--color-gold)',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    backdropFilter: 'blur(5px)'
  },
  ageBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'rgba(255, 74, 128, 0.85)',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    backdropFilter: 'blur(5px)'
  },
  content: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },
  name: {
    fontSize: '1.2rem',
    fontWeight: '700',
    fontFamily: 'var(--font-sans)',
    color: '#fff'
  },
  age: {
    color: 'var(--color-text-muted)',
    fontWeight: '400',
    fontSize: '1.05rem'
  },
  ratingGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    background: 'rgba(226, 186, 110, 0.08)',
    border: '1px solid rgba(226, 186, 110, 0.2)',
    padding: '3px 8px',
    borderRadius: '6px'
  },
  ratingText: {
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: 'var(--color-gold)'
  },
  tagline: {
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    marginBottom: '16px',
    fontStyle: 'italic',
    lineHeight: '1.4',
    flexGrow: 1
  },
  metaInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '12px',
    marginBottom: '16px',
    gap: '8px'
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)'
  },
  price: {
    fontWeight: '600',
    color: '#fff'
  },
  actions: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px'
  },
  btnPrimary: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0c0a0e',
    border: 'none',
    padding: '10px',
    fontSize: '0.85rem',
    fontWeight: '600',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'var(--transition-smooth)'
  },
  btnSecondary: {
    background: 'var(--bg-tertiary)',
    color: 'var(--color-text-main)',
    border: '1px solid var(--color-border)',
    padding: '10px',
    fontSize: '0.85rem',
    fontWeight: '600',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'var(--transition-fast)'
  }
};
