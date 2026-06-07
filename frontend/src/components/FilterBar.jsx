import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function FilterBar({ 
  searchQuery, 
  setSearchQuery, 
  selectedCategory, 
  setSelectedCategory,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy
}) {
  const categories = ['All', 'Call Girl', 'Stripper', 'VIP Companion', 'Event Hostess'];

  return (
    <div className="glass-panel" style={styles.container}>
      {/* Search Bar */}
      <div style={styles.searchRow}>
        <div style={styles.searchContainer}>
          <Search size={18} color="var(--color-text-muted)" style={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search by name, tags, services..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>
        
        {/* Sort Select */}
        <div style={styles.sortContainer}>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={styles.select}
          >
            <option value="distance">Nearest (Proximity)</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Categories Tabs & Price Slider */}
      <div style={styles.filterRow}>
        <div style={styles.categories}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...styles.categoryTab,
                ...(selectedCategory === cat ? styles.categoryTabActive : {})
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pricing Bounds */}
        <div style={styles.priceFilter}>
          <SlidersHorizontal size={14} color="var(--color-gold)" />
          <span style={styles.priceLabel}>Max Price: ₹{priceRange.toLocaleString('en-IN')} / hr</span>
          <input 
            type="range" 
            min="5000" 
            max="30000" 
            step="1000"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            style={styles.rangeInput}
          />
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    marginBottom: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  searchRow: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  searchContainer: {
    position: 'relative',
    flexGrow: 1,
    minWidth: '250px'
  },
  searchIcon: {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)'
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 42px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'var(--transition-smooth)'
  },
  sortContainer: {
    minWidth: '180px'
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    cursor: 'pointer'
  },
  filterRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap'
  },
  categories: {
    display: 'flex',
    gap: '8px',
    overflowX: 'auto',
    paddingBottom: '4px',
    maxWidth: '100%'
  },
  categoryTab: {
    background: 'transparent',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '6px 16px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--color-text-muted)',
    borderRadius: '20px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'var(--transition-fast)'
  },
  categoryTabActive: {
    borderColor: 'var(--color-gold)',
    color: 'var(--color-gold)',
    background: 'rgba(226, 186, 110, 0.08)'
  },
  priceFilter: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'rgba(255,255,255,0.02)',
    padding: '6px 14px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.03)',
    minWidth: '260px'
  },
  priceLabel: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    whiteSpace: 'nowrap'
  },
  rangeInput: {
    flexGrow: 1,
    accentColor: 'var(--color-gold)',
    cursor: 'pointer',
    height: '4px'
  }
};
