import { useState, useEffect } from 'react';
import PlayerAvatar from '../components/PlayerAvatar';
import { paymentsAPI } from '../services/api';

export default function PaymentSuccessView({ sessionId, onBackToMarket, onViewSquad }) {
  const [loading, setLoading] = useState(true);
  const [paymentData, setPaymentData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessionDetails = async () => {
      if (!sessionId) {
        setError('No session ID provided');
        setLoading(false);
        return;
      }

      try {
        const response = await paymentsAPI.getSessionDetails(sessionId);
        
        if (response.data.success) {
          setPaymentData({
            sessionId: response.data.sessionId,
            amount: response.data.amount,
            playerIds: response.data.playerIds || [],
            timestamp: response.data.timestamp,
            currency: response.data.currency,
            status: response.data.status
          });
        } else {
          setError('Failed to load payment details');
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching session details:', err);
        setError(err.response?.data?.error || 'Failed to load payment details');
        setLoading(false);
      }
    };

    fetchSessionDetails();
  }, [sessionId]);

  // Parse player information from playerIds format: "TEAM-PlayerName"
  const parsePlayers = (playerIds) => {
    if (!playerIds || !Array.isArray(playerIds)) return [];
    return playerIds.map(id => {
      const [team, ...nameParts] = id.split('-');
      return {
        team: team,
        name: nameParts.join('-')
      };
    });
  };

  const players = paymentData ? parsePlayers(paymentData.playerIds) : [];

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px'
        }}
      >
        <div
          style={{
            textAlign: 'center',
            padding: '40px',
            background: '#ffffff',
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
          }}
        >
          <div
            style={{
              fontSize: '3em',
              marginBottom: '20px',
              animation: 'spin 1s linear infinite'
            }}
          >
            ⏳
          </div>
          <div style={{ color: '#64748b', fontSize: '1.1em' }}>
            Loading payment details...
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px'
        }}
      >
        <div
          style={{
            textAlign: 'center',
            padding: '40px',
            background: '#ffffff',
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
            maxWidth: '500px'
          }}
        >
          <div style={{ fontSize: '3em', marginBottom: '20px' }}>❌</div>
          <div style={{ color: '#ef4444', fontSize: '1.2em', marginBottom: '20px' }}>
            {error}
          </div>
          {onBackToMarket && (
            <button
              onClick={onBackToMarket}
              style={{
                padding: '12px 24px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
                color: '#fff',
                fontSize: '1em',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 5px 15px rgba(59, 130, 246, 0.4)'
              }}
            >
              Back to Market
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '40px 20px',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          width: '100%',
          background: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          overflow: 'hidden'
        }}
      >
        {/* Success Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            padding: '40px',
            textAlign: 'center',
            color: '#fff'
          }}
        >
          <div
            style={{
              width: '100px',
              height: '100px',
              margin: '0 auto 20px',
              background: '#fff',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4em',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}
          >
            ✓
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: '2.5em',
              fontWeight: 'bold',
              marginBottom: '10px'
            }}
          >
            Payment Successful!
          </h1>
          <p style={{ margin: 0, fontSize: '1.2em', opacity: 0.9 }}>
            Your purchase has been completed successfully
          </p>
        </div>

        {/* Payment Details */}
        <div style={{ padding: '30px 40px' }}>
          <div
            style={{
              marginBottom: '30px',
              padding: '20px',
              background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
              borderRadius: '16px',
              border: '1px solid #0ea5e9'
            }}
          >
            <h2
              style={{
                margin: '0 0 15px 0',
                fontSize: '1.3em',
                color: '#1e293b',
                fontWeight: 'bold'
              }}
            >
              Payment Details
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '15px',
                fontSize: '0.95em'
              }}
            >
              <div>
                <div style={{ color: '#64748b', marginBottom: '5px' }}>
                  Transaction ID
                </div>
                <div
                  style={{
                    color: '#1e293b',
                    fontWeight: '600',
                    wordBreak: 'break-all',
                    fontSize: '0.9em'
                  }}
                >
                  {sessionId || 'N/A'}
                </div>
              </div>
              {paymentData?.amount && (
                <div>
                  <div style={{ color: '#64748b', marginBottom: '5px' }}>
                    Amount Paid
                  </div>
                  <div
                    style={{
                      color: '#10b981',
                      fontWeight: 'bold',
                      fontSize: '1.2em'
                    }}
                  >
                    ${paymentData.amount.toFixed(2)} {paymentData.currency?.toUpperCase() || 'USD'}
                  </div>
                </div>
              )}
              {paymentData?.timestamp && (
                <div>
                  <div style={{ color: '#64748b', marginBottom: '5px' }}>
                    Date & Time
                  </div>
                  <div style={{ color: '#1e293b', fontWeight: '600' }}>
                    {new Date(paymentData.timestamp).toLocaleString()}
                  </div>
                </div>
              )}
              {players.length > 0 && (
                <div>
                  <div style={{ color: '#64748b', marginBottom: '5px' }}>
                    Players Purchased
                  </div>
                  <div
                    style={{
                      color: '#1e293b',
                      fontWeight: 'bold',
                      fontSize: '1.1em'
                    }}
                  >
                    {players.length} {players.length === 1 ? 'Player' : 'Players'}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Purchased Players */}
          {players.length > 0 ? (
            <div style={{ marginBottom: '30px' }}>
              <h2
                style={{
                  margin: '0 0 20px 0',
                  fontSize: '1.3em',
                  color: '#1e293b',
                  fontWeight: 'bold'
                }}
              >
                Purchased Players
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '15px'
                }}
              >
                {players.map((player, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '15px',
                      background: '#f8fafc',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <PlayerAvatar
                      playerName={player.name}
                      team={player.team}
                      size={60}
                    />
                    <div style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          fontWeight: 'bold',
                          color: '#1e293b',
                          fontSize: '0.95em',
                          marginBottom: '4px'
                        }}
                      >
                        {player.name}
                      </div>
                      <div
                        style={{
                          fontSize: '0.8em',
                          color: '#64748b',
                          textTransform: 'uppercase'
                        }}
                      >
                        {player.team === 'AUS' ? 'Australia' : 'New Zealand'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              style={{
                marginBottom: '30px',
                padding: '20px',
                background: '#f8fafc',
                borderRadius: '12px',
                border: '1px dashed #cbd5e1',
                textAlign: 'center',
                color: '#64748b'
              }}
            >
              Player details will be available once payment is processed.
            </div>
          )}

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              gap: '15px',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}
          >
            {onBackToMarket && (
              <button
                onClick={onBackToMarket}
                style={{
                  padding: '14px 28px',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
                  color: '#fff',
                  fontSize: '1em',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(59, 130, 246, 0.4)',
                  transition: 'all 0.3s ease',
                  minWidth: '180px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.5)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Back to Market
              </button>
            )}
            {onViewSquad && (
              <button
                onClick={onViewSquad}
                style={{
                  padding: '14px 28px',
                  borderRadius: '12px',
                  border: '2px solid #10b981',
                  background: '#fff',
                  color: '#10b981',
                  fontSize: '1em',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  minWidth: '180px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#10b981';
                  e.target.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#fff';
                  e.target.style.color = '#10b981';
                }}
              >
                View My Squad
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

