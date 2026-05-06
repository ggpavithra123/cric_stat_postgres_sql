import { useState } from 'react';

export default function LoginView({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (username.trim() === '' || password.trim() === '') {
      setError('Please enter both username and password');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    setError('');
    onLogin(username);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background effects */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)',
        animation: 'rotate 20s linear infinite'
      }}></div>
      
      <div style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '50px',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '450px',
        border: '1px solid rgba(139, 92, 246, 0.2)',
        backdropFilter: 'blur(10px)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '40px',
            margin: '0 auto 20px',
            boxShadow: '0 10px 30px rgba(139, 92, 246, 0.5)'
          }}>
            🏏
          </div>
          <h1 style={{ 
            color: '#1e293b', 
            marginBottom: '15px', 
            fontSize: '2.5em',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Cricket Stats
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1em' }}>
            Sign in to access player profiles and statistics
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '25px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '10px', 
              color: '#1e293b', 
              fontWeight: 'bold',
              fontSize: '0.95em'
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
                padding: '15px',
                background: '#ffffff',
                border: '2px solid rgba(139, 92, 246, 0.3)',
                borderRadius: '10px',
                fontSize: '1em',
                color: '#1e293b',
                boxSizing: 'border-box',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#8b5cf6';
                e.target.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.3)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(139, 92, 246, 0.3)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '10px', 
              color: '#1e293b', 
              fontWeight: 'bold',
              fontSize: '0.95em'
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
                padding: '15px',
                background: '#ffffff',
                border: '2px solid rgba(139, 92, 246, 0.3)',
                borderRadius: '10px',
                fontSize: '1em',
                color: '#1e293b',
                boxSizing: 'border-box',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#8b5cf6';
                e.target.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.3)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(139, 92, 246, 0.3)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {error && (
            <div style={{
              padding: '15px',
              background: 'rgba(239, 68, 68, 0.1)',
              color: '#dc2626',
              borderRadius: '10px',
              marginBottom: '25px',
              fontSize: '0.9em',
              border: '1px solid rgba(239, 68, 68, 0.3)'
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1.1em',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 5px 20px rgba(139, 92, 246, 0.4)',
              marginBottom: '20px'
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.6)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = '0 5px 20px rgba(139, 92, 246, 0.4)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Sign In
          </button>
        </form>

        <div style={{ 
          marginTop: '30px', 
          padding: '20px',
          background: 'rgba(16, 185, 129, 0.05)',
          borderRadius: '10px',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }}>
          <p style={{ 
            margin: '0 0 15px 0', 
            fontWeight: 'bold', 
            color: '#10b981',
            fontSize: '0.95em'
          }}>
            Demo Credentials:
          </p>
          <div style={{ fontSize: '0.9em', color: '#475569', lineHeight: '1.8' }}>
            <p style={{ margin: '8px 0' }}>
              <strong style={{ color: '#1e293b' }}>Username:</strong>{' '}
              <code style={{ 
                background: '#f1f5f9', 
                padding: '4px 8px', 
                borderRadius: '5px',
                color: '#10b981',
                fontWeight: 'bold'
              }}>admin</code>
            </p>
            <p style={{ margin: '8px 0' }}>
              <strong style={{ color: '#1e293b' }}>Password:</strong>{' '}
              <code style={{ 
                background: '#f1f5f9', 
                padding: '4px 8px', 
                borderRadius: '5px',
                color: '#10b981',
                fontWeight: 'bold'
              }}>admin123</code>
            </p>
            <p style={{ 
              margin: '15px 0 0 0', 
              fontSize: '0.85em', 
              color: '#64748b', 
              fontStyle: 'italic' 
            }}>
              Or use any username and password (min 4 characters)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
