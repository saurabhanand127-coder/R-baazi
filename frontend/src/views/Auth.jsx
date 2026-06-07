import React, { useState } from 'react';
import { Lock, Mail, User, ShieldCheck } from 'lucide-react';

export default function Auth({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  
  // Input fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Loading & error
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? 'login' : 'register';
    const payload = isLogin 
      ? { email, password } 
      : { name, email, password };

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });


      const data = await response.json();
      if (data.success) {
        onAuthSuccess(data.user, data.token);
      } else {
        setError(data.message || 'Authentication failed. Please check credentials.');
      }
    } catch (err) {
      setError('Connection to server failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div className="glass-panel animate-slide-up" style={styles.card}>
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            <ShieldCheck size={28} color="var(--color-gold)" />
          </div>
          <h2 style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Secure Account'}</h2>
          <p style={styles.subtitle}>
            {isLogin 
              ? 'Access your private dashboard and bookings.' 
              : 'Sign up for discreet access to premium entertainers.'}
          </p>
        </div>

        {error && <div style={styles.errorAlert}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          {!isLogin && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <User size={14} /> Full Name / Alias
              </label>
              <input
                type="text"
                placeholder="Enter your name or alias..."
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={styles.input}
              />
            </div>
          )}

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <Mail size={14} /> Secure Email Address
            </label>
            <input
              type="email"
              placeholder="e.g. discreet@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <Lock size={14} /> Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          {!isLogin && (
            <div style={styles.checkboxContainer}>
              <input type="checkbox" required id="age-check" style={styles.checkbox} />
              <label htmlFor="age-check" style={styles.checkboxLabel}>
                I certify that I am 18 years of age or older and agree to terms.
              </label>
            </div>
          )}

          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? 'Authenticating...' : isLogin ? 'Sign In Securely' : 'Register Secure Account'}
          </button>
        </form>

        <div style={styles.toggleRow}>
          <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
          <button onClick={() => setIsLogin(!isLogin)} style={styles.toggleBtn}>
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 24px 100px 24px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    padding: '36px',
    borderRadius: '16px',
    border: '1px solid var(--color-border)',
    boxShadow: '0 15px 50px rgba(0,0,0,0.6)'
  },
  header: {
    textAlign: 'center',
    marginBottom: '28px'
  },
  iconContainer: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: 'rgba(226, 186, 110, 0.05)',
    border: '1px solid var(--color-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px auto'
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: '6px'
  },
  subtitle: {
    fontSize: '0.88rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4'
  },
  errorAlert: {
    background: 'rgba(255, 74, 128, 0.1)',
    border: '1px solid rgba(255, 74, 128, 0.2)',
    color: 'var(--color-rose)',
    padding: '10px 14px',
    borderRadius: '6px',
    fontSize: '0.88rem',
    fontWeight: '500',
    marginBottom: '20px',
    textAlign: 'center'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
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
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--color-text-muted)'
  },
  input: {
    padding: '11px 14px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'var(--transition-smooth)'
  },
  checkboxContainer: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    marginTop: '4px'
  },
  checkbox: {
    marginTop: '3px',
    accentColor: 'var(--color-gold)',
    cursor: 'pointer'
  },
  checkboxLabel: {
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4',
    cursor: 'pointer'
  },
  submitBtn: {
    background: 'linear-gradient(135deg, var(--color-gold) 0%, #c49a4e 100%)',
    color: '#0c0a0e',
    border: 'none',
    padding: '12px',
    fontSize: '0.95rem',
    fontWeight: '700',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'var(--transition-smooth)'
  },
  toggleRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    marginTop: '24px'
  },
  toggleBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--color-gold)',
    fontWeight: '600',
    cursor: 'pointer',
    padding: 0
  }
};
