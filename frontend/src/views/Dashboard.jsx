import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, IndianRupee, CheckCircle2, ShieldCheck, HelpCircle, XCircle } from 'lucide-react';

export default function Dashboard({ user, token, setView }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelLoadingId, setCancelLoadingId] = useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/bookings`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setBookings(data.data);
      } else {
        setError(data.message || 'Failed to load bookings.');
      }
    } catch (err) {
      setError('Could not connect to server to fetch bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchBookings();
    }
  }, [token]);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    setCancelLoadingId(bookingId);
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/bookings/${bookingId}/cancel`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        alert("Booking cancelled successfully.");
        // Refresh bookings
        await fetchBookings();
      } else {
        alert(data.message || "Failed to cancel booking.");
      }
    } catch (err) {
      alert("Failed to reach server.");
    } finally {
      setCancelLoadingId(null);
    }
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.header}>
        <h2 style={styles.title}>Private Dashboard</h2>
        <p style={styles.subtitle}>Welcome back, <strong style={{color: '#fff'}}>{user.name}</strong>. Manage your secure appointments.</p>
      </div>

      <div style={styles.layout}>
        {/* Left column - Bookings */}
        <div style={styles.bookingsCol}>
          <h3 style={styles.colTitle}>Your Bookings ({bookings.length})</h3>

          {loading ? (
            <div style={styles.loaderContainer}>
              <div style={styles.spinner}></div>
            </div>
          ) : error ? (
            <div className="glass-panel" style={styles.errorBox}>
              <p>{error}</p>
              <button onClick={fetchBookings} style={styles.btnSecondary}>Retry</button>
            </div>
          ) : bookings.length === 0 ? (
            <div className="glass-panel" style={styles.emptyBox}>
              <Calendar size={36} color="var(--color-text-muted)" />
              <p style={{fontWeight: '600', marginTop: '12px'}}>No active appointments scheduled</p>
              <p style={{fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '16px'}}>
                Securely book top-rated call girls or strippers nearby in just a few clicks.
              </p>
              <button onClick={() => setView('explore')} style={styles.btnPrimary}>Browse Directory</button>
            </div>
          ) : (
            <div style={styles.bookingsList}>
              {bookings.map((booking) => {
                const ent = booking.entertainer;
                if (!ent) return null;
                const imageSrc = ent.photos && ent.photos.length > 0 ? ent.photos[0] : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80';

                return (
                  <div key={booking._id} className="glass-panel" style={styles.bookingCard}>
                    <div style={styles.entThumbCol}>
                      <img 
                        src={imageSrc} 
                        alt={ent.name} 
                        style={styles.entThumb} 
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'; }}
                      />
                    </div>
                    <div style={styles.bookingDetails}>
                      <div style={styles.bookingHeader}>
                        <h4 style={styles.entName}>{ent.name}</h4>
                        <span style={{
                          ...styles.statusBadge,
                          ...(booking.status === 'Cancelled' ? styles.statusCancelled : {})
                        }}>
                          {booking.status}
                        </span>
                      </div>
                      
                      <div style={styles.bookingGrid}>
                        <div style={styles.gridItem}>
                          <Calendar size={13} color="var(--color-gold)" />
                          <span>{new Date(booking.bookingDate).toLocaleDateString()}</span>
                        </div>
                        <div style={styles.gridItem}>
                          <Clock size={13} color="var(--color-gold)" />
                          <span>{booking.timeSlot} ({booking.durationHours} hrs)</span>
                        </div>
                        <div style={{...styles.gridItem, gridColumn: 'span 2'}}>
                          <MapPin size={13} color="var(--color-gold)" />
                          <span style={styles.truncateText} title={booking.locationAddress}>
                            {booking.locationAddress}
                          </span>
                        </div>
                      </div>

                      <div style={styles.bookingFooter}>
                        <div style={styles.priceContainer}>
                          <IndianRupee size={14} color="var(--color-gold)" />
                          <span style={styles.totalPrice}>Total Paid: ₹{booking.totalPrice.toLocaleString('en-IN')}</span>
                        </div>

                        {booking.status !== 'Cancelled' && (
                          <button
                            onClick={() => handleCancelBooking(booking._id)}
                            disabled={cancelLoadingId === booking._id}
                            style={styles.cancelBtn}
                          >
                            {cancelLoadingId === booking._id ? 'Cancelling...' : 'Cancel Booking'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right column - Safety checklist */}
        <div style={styles.sidebarCol}>
          <div className="glass-panel" style={styles.checklistCard}>
            <div style={styles.sidebarHeader}>
              <ShieldCheck size={20} color="var(--color-gold)" />
              <h4 style={styles.sidebarTitle}>Security & Safety Guidelines</h4>
            </div>
            
            <ul style={styles.checklist}>
              <li style={styles.checkItem}>
                <strong>Verify Profiles</strong>: Ask companions to verify matching portfolio photos upon private meeting.
              </li>
              <li style={styles.checkItem}>
                <strong>Strictly 18+</strong>: All users and providers must be 18+. Report underage solicitations.
              </li>
              <li style={styles.checkItem}>
                <strong>Safe Meeting Places</strong>: Host meetings in high-end, reputable hotel rooms or verified residential villas.
              </li>
              <li style={styles.checkItem}>
                <strong>Absolute Privacy</strong>: Your details are encrypted. We never share billing statements with third parties.
              </li>
            </ul>
          </div>

          <div className="glass-panel" style={styles.supportCard}>
            <HelpCircle size={20} color="var(--color-gold)" />
            <div>
              <h5 style={{color: '#fff', fontSize: '0.9rem', marginBottom: '4px'}}>24/7 Premium Support</h5>
              <p style={{fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: '1.4'}}>
                Experiencing booking issues or safety concerns? Message our operations team in complete confidentiality.
              </p>
            </div>
          </div>
        </div>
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
  header: {
    marginBottom: '32px'
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2.2rem',
    fontWeight: 'bold',
    color: '#fff'
  },
  subtitle: {
    color: 'var(--color-text-muted)',
    fontSize: '0.95rem'
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1.8fr 1.2fr',
    gap: '30px'
  },
  bookingsCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  colTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--color-gold)',
    marginBottom: '16px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    paddingBottom: '8px'
  },
  bookingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  bookingCard: {
    display: 'flex',
    overflow: 'hidden',
    border: '1px solid rgba(226,186,110,0.1)',
    transition: 'var(--transition-smooth)'
  },
  entThumbCol: {
    width: '120px',
    height: '140px',
    flexShrink: 0
  },
  entThumb: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  bookingDetails: {
    flexGrow: 1,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minWidth: 0
  },
  bookingHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px'
  },
  entName: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#fff'
  },
  statusBadge: {
    background: 'rgba(0, 200, 83, 0.15)',
    color: '#00e676',
    border: '1px solid rgba(0, 200, 83, 0.3)',
    fontSize: '0.75rem',
    padding: '2px 8px',
    borderRadius: '4px',
    fontWeight: 'bold'
  },
  statusCancelled: {
    background: 'rgba(255, 74, 128, 0.15)',
    color: 'var(--color-rose)',
    border: '1px solid rgba(255, 74, 128, 0.3)'
  },
  bookingGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
    margin: '10px 0',
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)'
  },
  gridItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    minWidth: 0
  },
  truncateText: {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  bookingFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid rgba(255,255,255,0.04)',
    paddingTop: '8px',
    marginTop: '4px'
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px'
  },
  totalPrice: {
    fontSize: '0.9rem',
    fontWeight: 'bold',
    color: 'var(--color-gold)'
  },
  cancelBtn: {
    background: 'transparent',
    color: 'var(--color-text-muted)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '4px',
    padding: '4px 10px',
    fontSize: '0.8rem',
    cursor: 'pointer',
    transition: 'var(--transition-fast)'
  },
  sidebarCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  checklistCard: {
    padding: '24px',
    border: '1px solid var(--color-border)'
  },
  sidebarHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px'
  },
  sidebarTitle: {
    fontSize: '1.05rem',
    fontWeight: 'bold',
    color: '#fff'
  },
  checklist: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  checkItem: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.5',
    borderBottom: '1px solid rgba(255,255,255,0.02)',
    paddingBottom: '8px'
  },
  supportCard: {
    padding: '20px',
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start'
  },
  loaderContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 0'
  },
  spinner: {
    width: '36px',
    height: '36px',
    border: '3px solid rgba(226, 186, 110, 0.1)',
    borderTop: '3px solid var(--color-gold)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  errorBox: {
    padding: '24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px'
  },
  emptyBox: {
    padding: '40px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px'
  },
  btnPrimary: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0c0a0e',
    border: 'none',
    padding: '8px 16px',
    fontSize: '0.88rem',
    fontWeight: '600',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  btnSecondary: {
    background: 'var(--bg-tertiary)',
    color: '#fff',
    border: '1px solid var(--color-border)',
    padding: '8px 16px',
    fontSize: '0.88rem',
    fontWeight: '600',
    borderRadius: '6px',
    cursor: 'pointer'
  }
};

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @media (max-width: 768px) {
      div[style*="gridTemplateColumns: 1.8fr 1.2fr"] {
        grid-template-columns: 1fr !important;
        gap: 24px !important;
      }
    }
  `;
  document.head.appendChild(style);
}
