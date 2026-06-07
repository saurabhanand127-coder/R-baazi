import React from 'react';
import { Compass, User, LogOut, MapPin, Sparkles } from 'lucide-react';

export default function Navbar({ 
  currentView, 
  setView, 
  user, 
  logout, 
  locationName, 
  setLocationName, 
  userCoordinates, 
  setUserCoordinates 
}) {
  const cities = {
    "Mumbai": [72.8777, 19.0760],
    "Delhi": [77.2167, 28.6667],
    "Goa": [73.8124, 15.4909],
    "Bangalore": [77.5946, 12.9716],
    "Pune": [73.8567, 18.5204],
    "Kolkata": [88.3639, 22.5726],
    "Hyderabad": [78.4867, 17.3850],
    "Chennai": [80.2707, 13.0827],
    "Jaipur": [75.7873, 26.9124]
  };

  const handleCityChange = (e) => {
    const cityName = e.target.value;
    if (cityName === "custom") {
      // Try to get real location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { longitude, latitude } = position.coords;
            setUserCoordinates([longitude, latitude]);
            setLocationName("Nearby Me");
          },
          (error) => {
            alert("Could not access your location. Defaulting to Mumbai.");
            setUserCoordinates(cities["Mumbai"]);
            setLocationName("Mumbai");
          }
        );
      } else {
        alert("Geolocation not supported by your browser.");
      }
    } else {
      setUserCoordinates(cities[cityName]);
      setLocationName(cityName);
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.logoGroup} onClick={() => setView('home')}>
          <Sparkles size={24} color="var(--color-gold)" />
          <h1 style={styles.logoText}>R-Baazi</h1>
        </div>

        {/* Location Proximity Selector */}
        <div style={styles.locationContainer}>
          <MapPin size={16} color="var(--color-gold)" />
          <select 
            value={locationName === "Nearby Me" ? "custom" : locationName} 
            onChange={handleCityChange} 
            style={styles.locationSelect}
          >
            <option value="Mumbai">Mumbai (Center)</option>
            <option value="Delhi">Delhi</option>
            <option value="Goa">Goa</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Pune">Pune</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
            <option value="Jaipur">Jaipur</option>
            <option value="custom">📍 Detect My Location</option>
          </select>
        </div>


        <nav style={styles.nav}>
          <button 
            onClick={() => setView('home')} 
            style={{...styles.navLink, ...(currentView === 'home' ? styles.activeLink : {})}}
          >
            Home
          </button>
          <button 
            onClick={() => setView('explore')} 
            style={{...styles.navLink, ...(currentView === 'explore' ? styles.activeLink : {})}}
          >
            <Compass size={16} /> Explore
          </button>
          
          {user ? (
            <>
              <button 
                onClick={() => setView('dashboard')} 
                style={{...styles.navLink, ...(currentView === 'dashboard' ? styles.activeLink : {})}}
              >
                <User size={16} /> Dashboard ({user.name.split(' ')[0]})
              </button>
              <button onClick={logout} style={styles.logoutBtn} title="Sign Out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <button onClick={() => setView('auth')} style={styles.loginBtn}>
              Sign In
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(10, 9, 11, 0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--color-border)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    flexWrap: 'wrap'
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer'
  },
  logoText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.75rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #fff 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  locationContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid var(--glass-border)',
    borderRadius: '20px',
    padding: '4px 12px',
    fontSize: '0.9rem'
  },
  locationSelect: {
    background: 'transparent',
    border: 'none',
    color: 'var(--color-text-main)',
    cursor: 'pointer',
    outline: 'none',
    fontWeight: '500',
    fontSize: '0.85rem'
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  navLink: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--color-text-muted)',
    fontSize: '0.95rem',
    fontWeight: '500',
    padding: '8px 12px',
    borderRadius: '6px',
    transition: 'var(--transition-fast)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  activeLink: {
    color: 'var(--color-gold)',
    background: 'rgba(226, 186, 110, 0.05)',
  },
  loginBtn: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0a090b',
    border: 'none',
    padding: '8px 16px',
    fontWeight: '600',
    fontSize: '0.9rem',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)'
  },
  logoutBtn: {
    background: 'rgba(255, 74, 128, 0.1)',
    color: 'var(--color-rose)',
    border: '1px solid rgba(255, 74, 128, 0.2)',
    padding: '8px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-fast)'
  }
};
