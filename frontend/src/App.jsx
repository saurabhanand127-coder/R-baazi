import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './views/Home';
import Explore from './views/Explore';
import ProfileDetail from './views/ProfileDetail';
import Auth from './views/Auth';
import Dashboard from './views/Dashboard';
import BookingModal from './components/BookingModal';
import { Lock, Heart, ShieldAlert } from 'lucide-react';

export default function App() {
  const [view, setView] = useState('home');
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  
  // Auth state
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Proximity location state
  const [userCoordinates, setUserCoordinates] = useState([72.8777, 19.0760]); // Mumbai Longitude, Latitude
  const [locationName, setLocationName] = useState('Mumbai');

  // Booking modal target
  const [bookingEntertainer, setBookingEntertainer] = useState(null);

  // Load user from localstorage on start
  useEffect(() => {
    const storedUser = localStorage.getItem('r_baazi_user');
    const storedToken = localStorage.getItem('r_baazi_token');
    
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      } catch (e) {
        localStorage.removeItem('r_baazi_user');
        localStorage.removeItem('r_baazi_token');
      }
    }
  }, []);

  const handleAuthSuccess = (userData, userToken) => {
    localStorage.setItem('r_baazi_user', JSON.stringify(userData));
    localStorage.setItem('r_baazi_token', userToken);
    setUser(userData);
    setToken(userToken);
    setView('explore');
  };

  const handleLogout = () => {
    localStorage.removeItem('r_baazi_user');
    localStorage.removeItem('r_baazi_token');
    setUser(null);
    setToken(null);
    setView('home');
  };

  const handleViewProfile = (id) => {
    setSelectedProfileId(id);
    setView('detail');
  };

  const triggerBookModal = (entertainer) => {
    if (!user) {
      alert('Please log in or sign up to schedule an appointment.');
      setView('auth');
    } else {
      setBookingEntertainer(entertainer);
    }
  };

  return (
    <div style={styles.app}>
      <Navbar 
        currentView={view} 
        setView={setView} 
        user={user} 
        logout={handleLogout}
        locationName={locationName}
        setLocationName={setLocationName}
        userCoordinates={userCoordinates}
        setUserCoordinates={setUserCoordinates}
      />

      <main style={styles.main}>
        {view === 'home' && (
          <Home setView={setView} user={user} />
        )}
        
        {view === 'explore' && (
          <Explore 
            userCoordinates={userCoordinates} 
            locationName={locationName}
            onViewProfile={handleViewProfile} 
            onBook={triggerBookModal} 
          />
        )}
        
        {view === 'detail' && (
          <ProfileDetail 
            profileId={selectedProfileId} 
            onBack={() => setView('explore')} 
            onBook={triggerBookModal} 
            user={user}
            token={token}
            userCoordinates={userCoordinates}
          />
        )}

        {view === 'auth' && (
          <Auth onAuthSuccess={handleAuthSuccess} />
        )}

        {view === 'dashboard' && user && (
          <Dashboard user={user} token={token} setView={setView} />
        )}
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContainer}>
          <div style={styles.footerBrand}>
            <h4 style={styles.footerBrandText}>R-Baazi App</h4>
            <p style={styles.footerDesc}>
              India's premier booking marketplace. Empowering independent hostesses and dancers with secure scheduling, fair pricing, and absolute confidentiality.
            </p>
          </div>
          <div style={styles.footerMeta}>
            <div style={styles.disclaimer}>
              <ShieldAlert size={14} color="var(--color-gold)" style={{flexShrink: 0}} />
              <span>
                Disclaimer: Users must verify that they are 18+ to register. This platform operates as an advertising directory for entertainment, private party hosting, and dance performances. We promote safety, consent, and legality.
              </span>
            </div>
            <p style={styles.copy}>
              © {new Date().getFullYear()} R-Baazi. All Rights Reserved. Built securely.
            </p>
          </div>
        </div>
      </footer>

      {/* Booking Overlay Modal */}
      {bookingEntertainer && (
        <BookingModal 
          entertainer={bookingEntertainer} 
          onClose={() => setBookingEntertainer(null)} 
          user={user}
          token={token}
          setView={setView}
          onBookingSuccess={() => {
            // Can be used for custom side-effects if needed
          }}
        />
      )}
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: 'var(--bg-primary)'
  },
  main: {
    flexGrow: 1
  },
  footer: {
    background: 'rgba(18, 16, 22, 0.95)',
    borderTop: '1px solid var(--color-border)',
    padding: '40px 24px'
  },
  footerContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px'
  },
  footerBrand: {
    maxWidth: '600px'
  },
  footerBrandText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.4rem',
    color: 'var(--color-gold)',
    marginBottom: '10px'
  },
  footerDesc: {
    color: 'var(--color-text-muted)',
    fontSize: '0.88rem',
    lineHeight: '1.5'
  },
  footerMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '20px'
  },
  disclaimer: {
    display: 'flex',
    gap: '8px',
    alignItems: 'flex-start',
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4',
    background: 'rgba(255, 255, 255, 0.01)',
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid rgba(255,255,255,0.03)'
  },
  copy: {
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    textAlign: 'center',
    marginTop: '10px'
  }
};
