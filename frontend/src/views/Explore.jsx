import React, { useState, useEffect } from 'react';
import FilterBar from '../components/FilterBar';
import Card from '../components/Card';
import { Sparkles, MapPin, AlertCircle } from 'lucide-react';

export default function Explore({ 
  userCoordinates, 
  onViewProfile, 
  onBook,
  locationName
}) {
  const [entertainers, setEntertainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(30000);
  const [sortBy, setSortBy] = useState('distance');


  // Trigger search on filter changes
  useEffect(() => {
    const fetchEntertainers = async () => {
      setLoading(true);
      setError('');
      try {
        const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        let url = `${apiBase}/api/entertainers?lat=${lat}&lng=${lng}`;

        if (selectedCategory && selectedCategory !== 'All') {
          url += `&category=${encodeURIComponent(selectedCategory)}`;
        }
        if (priceRange) {
          url += `&maxPrice=${priceRange}`;
        }
        if (searchQuery) {
          url += `&search=${encodeURIComponent(searchQuery)}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success) {
          let results = data.data;
          
          // Apply client-side sorting if needed (since distance sort is done on backend when coords exist)
          if (sortBy === 'priceLow') {
            results.sort((a, b) => a.pricePerHour - b.pricePerHour);
          } else if (sortBy === 'priceHigh') {
            results.sort((a, b) => b.pricePerHour - a.pricePerHour);
          } else if (sortBy === 'rating') {
            results.sort((a, b) => b.rating - a.rating);
          } else if (sortBy === 'distance') {
            results.sort((a, b) => a.distance - b.distance);
          }

          setEntertainers(results);
        } else {
          setError(data.message || "Failed to load profiles");
        }
      } catch (err) {
        setError("Error loading profiles. Is the backend server running?");
      } finally {
        setLoading(false);
      }
    };

    fetchEntertainers();
  }, [selectedCategory, priceRange, searchQuery, sortBy, userCoordinates]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.titleGroup}>
          <Sparkles size={20} color="var(--color-gold)" />
          <h2 style={styles.title}>Elite Directory</h2>
        </div>
        <p style={styles.subtitle}>
          Showing profiles near <span style={styles.locationHighlight}>📍 {locationName}</span>
        </p>
      </div>

      {/* Filters */}
      <FilterBar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Loading state */}
      {loading && (
        <div style={styles.loaderContainer}>
          <div style={styles.spinner}></div>
          <p style={{marginTop: '16px', color: 'var(--color-text-muted)'}}>Searching nearby verified files...</p>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="glass-panel" style={styles.errorContainer}>
          <AlertCircle size={32} color="var(--color-rose)" />
          <p style={{fontWeight: '600', marginTop: '12px'}}>{error}</p>
          <p style={{fontSize: '0.85rem', color: 'var(--color-text-muted)'}}>
            Ensure the backend is started via <code>npm run dev</code> and MongoDB is running.
          </p>
        </div>
      )}

      {/* Results grid */}
      {!loading && !error && (
        <>
          {entertainers.length > 0 ? (
            <div className="grid-container animate-fade-in">
              {entertainers.map((ent) => (
                <Card 
                  key={ent._id} 
                  entertainer={ent} 
                  onViewProfile={onViewProfile}
                  onBook={onBook}
                />
              ))}
            </div>
          ) : (
            <div className="glass-panel" style={styles.emptyContainer}>
              <MapPin size={40} color="var(--color-text-muted)" />
              <p style={{fontWeight: '600', marginTop: '16px'}}>No companions found nearby</p>
              <p style={{fontSize: '0.85rem', color: 'var(--color-text-muted)', maxWidth: '400px', margin: '8px auto 0 auto'}}>
                Try adjusting your filters, increasing the price limit, or changing your simulated city location above.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '30px 24px 80px 24px',
  },
  header: {
    marginBottom: '20px'
  },
  titleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '4px'
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#fff'
  },
  subtitle: {
    color: 'var(--color-text-muted)',
    fontSize: '0.95rem'
  },
  locationHighlight: {
    color: 'var(--color-gold)',
    fontWeight: '600'
  },
  loaderContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '100px 0'
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '3px solid rgba(226, 186, 110, 0.1)',
    borderTop: '3px solid var(--color-gold)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  errorContainer: {
    padding: '40px',
    textAlign: 'center',
    border: '1px solid rgba(255, 74, 128, 0.2)',
    marginTop: '20px'
  },
  emptyContainer: {
    padding: '60px 40px',
    textAlign: 'center',
    marginTop: '20px'
  }
};

// Add keyframes inline via script injection since it's a component
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}
