import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, DollarSign, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingModal({ entertainer, onClose, user, token, setView, onBookingSuccess }) {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(entertainer.availableSlots[0] || '18:00 - 20:00');
  const [duration, setDuration] = useState(2);
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const hourlyRate = entertainer.pricePerHour;
  const subtotal = hourlyRate * duration;
  const serviceFee = Math.round(subtotal * 0.05); // 5% service fee
  const total = subtotal + serviceFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first to book an appointment.");
      setView('auth');
      onClose();
      return;
    }

    if (!date || !address) {
      setError("Please fill out all fields.");
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },

        body: JSON.stringify({
          entertainerId: entertainer._id,
          bookingDate: date,
          timeSlot,
          durationHours: Number(duration),
          locationAddress: address
        })
      });

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#e2ba6e', '#ff4a80', '#ffffff']
        });
        if (onBookingSuccess) {
          onBookingSuccess();
        }
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to reach server. Is backend running?");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.backdrop}>
      <div className="glass-panel animate-slide-up" style={styles.modal}>
        {/* Close Button */}
        <button onClick={onClose} style={styles.closeBtn}>
          <X size={20} />
        </button>

        {!success ? (
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.header}>
              <h2 style={styles.title}>Book Appointment</h2>
              <p style={styles.subtitle}>with <span style={{color: 'var(--color-gold)'}}>{entertainer.name}</span></p>
            </div>

            {error && <div style={styles.errorAlert}>{error}</div>}

            {/* Date Picker */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Calendar size={14} /> Select Date
              </label>
              <input 
                type="date" 
                required
                min={new Date().toISOString().split('T')[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={styles.input}
              />
            </div>

            {/* Time Slot Select */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Clock size={14} /> Time Slot
              </label>
              <select 
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                style={styles.select}
              >
                {entertainer.availableSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>

            {/* Duration select */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Clock size={14} /> Duration (Hours)
              </label>
              <select 
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                style={styles.select}
              >
                {[1, 2, 3, 4, 5, 6, 8, 12].map((hr) => (
                  <option key={hr} value={hr}>{hr} {hr === 1 ? 'hour' : 'hours'}</option>
                ))}
              </select>
            </div>

            {/* Meeting address */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <MapPin size={14} /> Meeting Location / Full Address
              </label>
              <input 
                type="text" 
                placeholder="Hotel Name & Room No., or Private Villa Address..."
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={styles.input}
              />
            </div>

            {/* Price breakdown */}
            <div style={styles.invoice}>
              <div style={styles.invoiceRow}>
                <span>Hourly Booking Rate</span>
                <span>₹{hourlyRate.toLocaleString('en-IN')} / hr</span>
              </div>
              <div style={styles.invoiceRow}>
                <span>Duration</span>
                <span>{duration} hrs</span>
              </div>
              <div style={styles.invoiceRow}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={styles.invoiceRow}>
                <span>Safety & Convenience Fee (5%)</span>
                <span>₹{serviceFee.toLocaleString('en-IN')}</span>
              </div>
              <div style={{...styles.invoiceRow, ...styles.invoiceTotal}}>
                <span>Total Charges</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button type="submit" disabled={isSubmitting} style={styles.submitBtn}>
              {isSubmitting ? 'Securing booking...' : `Confirm & Book Appointment - ₹${total.toLocaleString('en-IN')}`}
            </button>
          </form>
        ) : (
          <div style={styles.successContainer}>
            <CheckCircle size={64} color="var(--color-gold)" style={styles.successIcon} />
            <h2 style={styles.successTitle}>Booking Confirmed!</h2>
            <p style={styles.successText}>
              Your appointment with <strong>{entertainer.name}</strong> has been secured successfully.
            </p>
            <div style={styles.successInvoice}>
              <div style={styles.invoiceRow}>
                <span>Date:</span>
                <span>{date}</span>
              </div>
              <div style={styles.invoiceRow}>
                <span>Time Slot:</span>
                <span>{timeSlot}</span>
              </div>
              <div style={styles.invoiceRow}>
                <span>Duration:</span>
                <span>{duration} Hours</span>
              </div>
              <div style={{...styles.invoiceRow, fontWeight: 'bold', color: 'var(--color-gold)'}}>
                <span>Paid amount:</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <p style={styles.disclaimer}>
              Discreet billing name will appear on your dashboard. Complete details sent via secure channel.
            </p>
            <div style={styles.successActions}>
              <button 
                onClick={() => {
                  setView('dashboard');
                  onClose();
                }} 
                style={styles.btnPrimary}
              >
                Go to Dashboard
              </button>
              <button onClick={onClose} style={styles.btnSecondary}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  backdrop: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    overflowY: 'auto'
  },
  modal: {
    width: '100%',
    maxWidth: '500px',
    padding: '30px',
    position: 'relative',
    borderRadius: '16px',
    border: '1px solid var(--color-border)',
    boxShadow: '0 20px 80px rgba(0, 0, 0, 0.8)'
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'transparent',
    border: 'none',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
    transition: 'var(--transition-fast)'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  header: {
    marginBottom: '8px'
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.75rem',
    fontWeight: 'bold',
    color: '#fff'
  },
  subtitle: {
    fontSize: '0.95rem',
    color: 'var(--color-text-muted)'
  },
  errorAlert: {
    background: 'rgba(255, 74, 128, 0.1)',
    border: '1px solid rgba(255, 74, 128, 0.2)',
    color: 'var(--color-rose)',
    padding: '10px 14px',
    borderRadius: '6px',
    fontSize: '0.9rem',
    fontWeight: '500'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--color-text-muted)'
  },
  input: {
    padding: '10px 14px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'var(--transition-smooth)'
  },
  select: {
    padding: '10px 14px',
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    cursor: 'pointer'
  },
  invoice: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255,255,255,0.04)',
    borderRadius: '8px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '10px'
  },
  invoiceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)'
  },
  invoiceTotal: {
    borderTop: '1px solid rgba(255,255,255,0.1)',
    paddingTop: '8px',
    marginTop: '4px',
    fontSize: '1.05rem',
    fontWeight: 'bold',
    color: 'var(--color-gold)'
  },
  submitBtn: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0c0a0e',
    border: 'none',
    padding: '14px',
    fontSize: '0.95rem',
    fontWeight: '700',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'var(--transition-smooth)'
  },
  successContainer: {
    textAlign: 'center',
    padding: '10px 0'
  },
  successIcon: {
    marginBottom: '16px',
    filter: 'drop-shadow(0 0 10px rgba(226, 186, 110, 0.3))'
  },
  successTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2rem',
    color: '#fff',
    marginBottom: '8px'
  },
  successText: {
    color: 'var(--color-text-muted)',
    fontSize: '0.95rem',
    marginBottom: '20px',
    lineHeight: '1.5'
  },
  successInvoice: {
    background: 'rgba(226, 186, 110, 0.03)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '20px'
  },
  disclaimer: {
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    fontStyle: 'italic',
    marginBottom: '24px',
    lineHeight: '1.4'
  },
  successActions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px'
  },
  btnPrimary: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0a090b',
    padding: '10px 20px',
    fontSize: '0.9rem',
    fontWeight: '600',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  btnSecondary: {
    background: 'var(--bg-tertiary)',
    color: '#fff',
    border: '1px solid var(--color-border)',
    padding: '10px 20px',
    fontSize: '0.9rem',
    fontWeight: '600',
    borderRadius: '6px',
    cursor: 'pointer'
  }
};
