import { useState } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation - in production, this would connect to an authentication service
    if (username.trim() === '' || password.trim() === '') {
      setError('Please enter both username and password');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    // Simulate login - accept any username/password for demo
    // In production, this would verify credentials with a backend
    setError('');
    onLogin(username);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#f5f5f5',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#333', marginBottom: '10px', fontSize: '2em' }}>
            Cricket Stats Dashboard
          </h1>
          <p style={{ color: '#666', fontSize: '1em' }}>
            Sign in to access player profiles and statistics
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              color: '#333', 
              fontWeight: 'bold',
              fontSize: '0.9em'
            }}>
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #ddd',
                borderRadius: '5px',
                fontSize: '1em',
                boxSizing: 'border-box',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#4a90e2'}
              onBlur={(e) => e.target.style.borderColor = '#ddd'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              color: '#333', 
              fontWeight: 'bold',
              fontSize: '0.9em'
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #ddd',
                borderRadius: '5px',
                fontSize: '1em',
                boxSizing: 'border-box',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#4a90e2'}
              onBlur={(e) => e.target.style.borderColor = '#ddd'}
            />
          </div>

          {error && (
            <div style={{
              padding: '10px',
              backgroundColor: '#fee',
              color: '#c33',
              borderRadius: '5px',
              marginBottom: '20px',
              fontSize: '0.9em'
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#4a90e2',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              fontSize: '1.1em',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#357abd'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#4a90e2'}
          >
            Sign In
          </button>
        </form>

        <div style={{ 
          marginTop: '20px', 
          padding: '15px',
          backgroundColor: '#e3f2fd',
          borderRadius: '5px',
          borderLeft: '4px solid #2196f3'
        }}>
          <p style={{ 
            margin: '0 0 10px 0', 
            fontWeight: 'bold', 
            color: '#1976d2',
            fontSize: '0.9em'
          }}>
            Demo Credentials:
          </p>
          <div style={{ fontSize: '0.85em', color: '#333', lineHeight: '1.6' }}>
            <p style={{ margin: '5px 0' }}>
              <strong>Username:</strong> <code style={{ backgroundColor: '#fff', padding: '2px 6px', borderRadius: '3px' }}>admin</code>
            </p>
            <p style={{ margin: '5px 0' }}>
              <strong>Password:</strong> <code style={{ backgroundColor: '#fff', padding: '2px 6px', borderRadius: '3px' }}>admin123</code>
            </p>
            <p style={{ margin: '10px 0 0 0', fontSize: '0.8em', color: '#666', fontStyle: 'italic' }}>
              Or use any username and password (min 4 characters)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

