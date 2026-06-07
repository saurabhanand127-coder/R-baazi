import React from 'react';
import { Sparkles, Shield, Compass, Lock, MapPin, Eye } from 'lucide-react';

export default function Home({ setView, user }) {
  return (
    <div style={styles.container}>
      {/* 18+ Warning Bar */}
      <div style={styles.warningBar}>
        <Shield size={16} />
        <span>ADULT 18+ ONLY: You must be at least 18 years old to browse or book services on this platform.</span>
      </div>

      {/* Hero Section */}
      <section style={styles.heroSection} className="animate-fade-in">
        <div style={styles.heroOverlay} />
        <div style={styles.heroContent}>
          <div style={styles.badge}>
            <Sparkles size={14} color="var(--color-gold)" />
            <span>EXCLUSIVE ENTERTAINMENT SERVICE</span>
          </div>
          <h2 style={styles.heroTitle}>Fulfill Your Desires</h2>
          <p style={styles.heroSubtitle}>
            R-Baazi is India's premium portal to book verified, independent call girls, strippers, and elite party hostesses near you. Discover, connect, and schedule premium companionship with complete privacy.
          </p>
          <div style={styles.heroActions}>
            <button onClick={() => setView('explore')} style={styles.heroBtnPrimary}>
              <Compass size={18} /> Browse Nearby Profiles
            </button>
            {!user && (
              <button onClick={() => setView('auth')} style={styles.heroBtnSecondary}>
                Create Secure Account
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Trust & Verification Section */}
      <section style={styles.featuresSection}>
        <h3 style={styles.sectionTitle}>Why Choose R-Baazi?</h3>
        <div style={styles.featureGrid}>
          <div className="glass-panel" style={styles.featureCard}>
            <div style={styles.featureIconContainer}>
              <Shield size={24} color="var(--color-gold)" />
            </div>
            <h4>18+ Verified Profiles</h4>
            <p>Every companion is age-verified and identity-checked to ensure a safe, legal, and premium booking experience.</p>
          </div>

          <div className="glass-panel" style={styles.featureCard}>
            <div style={styles.featureIconContainer}>
              <Lock size={24} color="var(--color-gold)" />
            </div>
            <h4>100% Confidentiality</h4>
            <p>Your search activity, location coordinates, and booking records are encrypted and protected. Discretely billed invoices.</p>
          </div>

          <div className="glass-panel" style={styles.featureCard}>
            <div style={styles.featureIconContainer}>
              <MapPin size={24} color="var(--color-gold)" />
            </div>
            <h4>Real-time Proximity</h4>
            <p>Filter companion models based on your exact location. Book those who are closest to your hotel room or villa.</p>
          </div>
        </div>
      </section>

      {/* Live Stats */}
      <section style={styles.statsSection} className="glass-panel">
        <div style={styles.statItem}>
          <span style={styles.statNum}>100%</span>
          <span style={styles.statLabel}>Discreet & Secure</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNum}>20+ min</span>
          <span style={styles.statLabel}>Average Arrival Time</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNum}>18+</span>
          <span style={styles.statLabel}>Verified Companions Only</span>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <h3 style={styles.ctaTitle}>Ready to meet your perfect match?</h3>
        <p style={styles.ctaSubtitle}>Enter your location coordinates or city to find professional escorts and dancers near you.</p>
        <button onClick={() => setView('explore')} style={styles.heroBtnPrimary}>
          Explore Listings Now
        </button>
      </section>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px 80px 24px',
  },
  warningBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    background: 'rgba(255, 74, 128, 0.15)',
    border: '1px solid rgba(255, 74, 128, 0.3)',
    color: '#fff',
    padding: '12px 16px',
    borderRadius: '8px',
    marginTop: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
  },
  heroSection: {
    position: 'relative',
    height: '500px',
    marginTop: '30px',
    borderRadius: '20px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    padding: '40px 60px',
    backgroundImage: 'url("https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1600&auto=format&fit=crop&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    border: '1px solid var(--color-border)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to right, rgba(10,9,11,0.95) 40%, rgba(10,9,11,0.5) 100%)',
    zIndex: 1
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '600px'
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(226, 186, 110, 0.1)',
    border: '1px solid var(--color-border)',
    color: 'var(--color-gold)',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginBottom: '20px'
  },
  heroTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '3.5rem',
    lineHeight: '1.15',
    fontWeight: 'bold',
    marginBottom: '16px',
    background: 'linear-gradient(135deg, #fff 0%, var(--color-gold) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  heroSubtitle: {
    color: 'var(--color-text-muted)',
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '32px'
  },
  heroActions: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap'
  },
  heroBtnPrimary: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0c0a0e',
    border: 'none',
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '700',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'var(--transition-smooth)',
    boxShadow: '0 4px 20px rgba(226, 186, 110, 0.3)'
  },
  heroBtnSecondary: {
    background: 'rgba(255,255,255,0.03)',
    color: '#fff',
    border: '1px solid var(--color-border)',
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '700',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)'
  },
  featuresSection: {
    marginTop: '80px',
  },
  sectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2.2rem',
    textAlign: 'center',
    marginBottom: '40px',
    color: '#fff'
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px'
  },
  featureCard: {
    padding: '30px',
    textAlign: 'center',
    transition: 'var(--transition-smooth)'
  },
  featureIconContainer: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'rgba(226, 186, 110, 0.05)',
    border: '1px solid var(--color-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px auto'
  },
  statsSection: {
    marginTop: '60px',
    padding: '40px',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    textAlign: 'center'
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  statNum: {
    fontFamily: 'var(--font-serif)',
    fontSize: '3rem',
    fontWeight: 'bold',
    color: 'var(--color-gold)',
    lineHeight: '1'
  },
  statLabel: {
    color: 'var(--color-text-muted)',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  ctaSection: {
    marginTop: '80px',
    textAlign: 'center',
    padding: '60px 40px',
    borderRadius: '20px',
    background: 'radial-gradient(circle, rgba(25, 22, 32, 0.8) 0%, rgba(10, 9, 11, 0.95) 100%)',
    border: '1px solid var(--color-border)'
  },
  ctaTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2.5rem',
    marginBottom: '16px',
    color: '#fff'
  },
  ctaSubtitle: {
    color: 'var(--color-text-muted)',
    fontSize: '1.05rem',
    marginBottom: '32px'
  }
};
