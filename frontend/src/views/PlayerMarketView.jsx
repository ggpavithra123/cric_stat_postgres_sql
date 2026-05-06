import { useMemo, useState, useEffect } from 'react';
import PlayerAvatar from '../components/PlayerAvatar';
import { paymentsAPI } from '../services/api';

export default function PlayerMarketView({ australiaPlayers, newZealandPlayers, indiaPlayers = [] }) {
  const [budget, setBudget] = useState(100);
  const [spent, setSpent] = useState(0);
  const [squad, setSquad] = useState([]);
  const [teamFilter, setTeamFilter] = useState('ALL'); // ALL | AUS | NZ | IND
  const [roleFilter, setRoleFilter] = useState('ALL'); // ALL | BAT | BOWL | AR
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState(null);

  const allPlayers = useMemo(() => {
    const withTeam = [
      ...australiaPlayers.map((p) => ({ ...p, team: 'AUS' })),
      ...newZealandPlayers.map((p) => ({ ...p, team: 'NZ' })),
      ...indiaPlayers.map((p) => ({ ...p, team: 'IND' }))
    ];

    const addPrice = (player) => {
      try {
        const profile = player.profile;
        if (!profile) {
          console.warn('Player missing profile:', player);
          return { ...player, price: 7, isBowler: false };
        }

        const roleLower = (profile.role || '').toLowerCase();
        const bowlingWickets = profile.bowling?.wickets || 0;
        const battingRuns = profile.batting?.runs || 0;
        const isBowler = bowlingWickets > 0 && (roleLower.includes('bowler') || bowlingWickets > battingRuns / 10);

        let price = 7;
        if (isBowler) {
          const wicketsScore = Math.min(bowlingWickets / 15, 4);
          const economy = profile.bowling?.economy || 6.5;
          const econScore = Math.max(0, (6.5 - economy) / 2);
          price += wicketsScore + econScore;
        } else {
          const runsScore = Math.min(battingRuns / 400, 4);
          const strikeRate = profile.batting?.strikeRate || 80;
          const srScore = Math.min(strikeRate / 80, 3);
          price += runsScore + srScore;
        }

        price = Math.max(6, Math.min(15, Math.round(price * 2) / 2)); // 6.0 - 15.0 in 0.5 steps
        return { ...player, price, isBowler };
      } catch (error) {
        console.error('Error calculating price for player:', player, error);
        return { ...player, price: 7, isBowler: false };
      }
    };

    return withTeam.map(addPrice);
  }, [australiaPlayers, newZealandPlayers]);

  const filteredPlayers = useMemo(() => {
    return allPlayers.filter((player) => {
      if (!player || !player.profile) return false;
      
      if (teamFilter !== 'ALL' && player.team !== teamFilter) return false;

      const roleLower = (player.profile.role || '').toLowerCase();
      if (roleFilter === 'BAT' && !roleLower.includes('bat')) return false;
      if (roleFilter === 'BOWL' && !roleLower.includes('bowl')) return false;
      if (roleFilter === 'AR' && !roleLower.includes('all')) return false;

      return true;
    });
  }, [allPlayers, teamFilter, roleFilter]);

  const remaining = useMemo(() => budget - spent, [budget, spent]);

  // Handle payment cancel from URL params (success is now handled by PaymentSuccessView)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('canceled') === 'true') {
      setPaymentMessage({
        type: 'error',
        text: 'Payment was canceled. Please try again.'
      });
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const handleBuy = (player) => {
    if (squad.find((p) => p.profile.name === player.profile.name && p.team === player.team)) {
      return;
    }
    if (player.price > remaining) {
      return;
    }
    setSquad([...squad, player]);
    setSpent(spent + player.price);
    setPaymentMessage(null); // Clear any previous messages
  };

  const handleRemove = (player) => {
    const updated = squad.filter(
      (p) => !(p.profile.name === player.profile.name && p.team === player.team)
    );
    setSquad(updated);
    setSpent(spent - player.price);
  };

  const handleCheckout = async () => {
    if (squad.length === 0) {
      setPaymentMessage({
        type: 'error',
        text: 'Please add at least one player to your squad before checkout.'
      });
      return;
    }

    setIsProcessing(true);
    setPaymentMessage(null);

    try {
      // Convert credits to USD (1 credit = $1 USD)
      const totalAmountUSD = spent;

      const playerIds = squad.map((p) => `${p.team}-${p.profile.name}`);
      const playerNames = squad.map((p) => p.profile.name);

      const response = await paymentsAPI.createCheckoutSession({
        playerIds,
        totalAmount: totalAmountUSD,
        playerNames
      });

      if (response.data.success && response.data.url) {
        // Redirect to Stripe Checkout
        window.location.href = response.data.url;
      } else {
        throw new Error('Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setPaymentMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to process payment. Please try again.'
      });
      setIsProcessing(false);
    }
  };

  // Show error state if no players (check after allPlayers is calculated)
  if (!australiaPlayers || !newZealandPlayers) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ fontSize: '2em', color: '#ef4444', marginBottom: '10px' }}>⚠️</div>
        <div style={{ fontSize: '1.5em', color: '#1e293b', marginBottom: '10px' }}>Player Market Unavailable</div>
        <div style={{ color: '#64748b' }}>Player data is not available. Please try refreshing the page.</div>
      </div>
    );
  }

  if (allPlayers.length === 0) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ fontSize: '2em', color: '#fbbf24', marginBottom: '10px' }}>⏳</div>
        <div style={{ fontSize: '1.5em', color: '#1e293b', marginBottom: '10px' }}>Loading Players...</div>
        <div style={{ color: '#64748b' }}>Please wait while we load the player market.</div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '1800px',
        margin: '0 auto',
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '25px'
      }}
    >
      {/* Left: Market */}
      <div>
        <div
          style={{
            marginBottom: '25px',
            padding: '25px',
            background: '#ffffff',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
            flexWrap: 'wrap'
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '2.2em',
                margin: 0,
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Player Market
            </h1>
            <p style={{ marginTop: '8px', color: '#64748b' }}>
              Build your fantasy squad by buying players based on their real stats.
            </p>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '6px',
              minWidth: '220px'
            }}
          >
            <div style={{ fontSize: '0.9em', color: '#64748b' }}>Budget (credits)</div>
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                fontWeight: 'bold'
              }}
            >
              <span style={{ color: '#1e293b' }}>Total:</span>
              <span>{budget.toFixed(1)}</span>
              <span style={{ color: '#1e293b', marginLeft: '12px' }}>Spent:</span>
              <span style={{ color: '#ef4444' }}>{spent.toFixed(1)}</span>
              <span style={{ color: '#1e293b', marginLeft: '12px' }}>Left:</span>
              <span
                style={{
                  color: remaining < 0 ? '#ef4444' : '#10b981',
                  fontSize: '1.2em'
                }}
              >
                {remaining.toFixed(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div
          style={{
            marginBottom: '20px',
            padding: '18px 22px',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.06)',
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}
        >
          <div style={{ fontWeight: 'bold', color: '#64748b', fontSize: '0.95em' }}>
            Filters:
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setTeamFilter('ALL')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  teamFilter === 'ALL' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  teamFilter === 'ALL'
                    ? 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)'
                    : '#f8fafc',
                color: teamFilter === 'ALL' ? '#fff' : '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              All Teams
            </button>
            <button
              onClick={() => setTeamFilter('AUS')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  teamFilter === 'AUS' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  teamFilter === 'AUS'
                    ? 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)'
                    : '#f8fafc',
                color: teamFilter === 'AUS' ? '#1e293b' : '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Australia
            </button>
            <button
              onClick={() => setTeamFilter('NZ')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  teamFilter === 'NZ' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  teamFilter === 'NZ'
                    ? 'linear-gradient(135deg, #8b5cf6 0%, #4f46e5 100%)'
                    : '#f8fafc',
                color: '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              New Zealand
            </button>
            <button
              onClick={() => setTeamFilter('IND')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  teamFilter === 'IND' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  teamFilter === 'IND'
                    ? 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)'
                    : '#f8fafc',
                color: teamFilter === 'IND' ? '#fff' : '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              🇮🇳 India
            </button>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setRoleFilter('ALL')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  roleFilter === 'ALL' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  roleFilter === 'ALL'
                    ? 'linear-gradient(135deg, #22c55e 0%, #14b8a6 100%)'
                    : '#f8fafc',
                color: roleFilter === 'ALL' ? '#fff' : '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              All Roles
            </button>
            <button
              onClick={() => setRoleFilter('BAT')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  roleFilter === 'BAT' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  roleFilter === 'BAT'
                    ? 'linear-gradient(135deg, #f97316 0%, #f59e0b 100%)'
                    : '#f8fafc',
                color: '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Batsmen
            </button>
            <button
              onClick={() => setRoleFilter('BOWL')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  roleFilter === 'BOWL' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  roleFilter === 'BOWL'
                    ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                    : '#f8fafc',
                color: '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Bowlers
            </button>
            <button
              onClick={() => setRoleFilter('AR')}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border:
                  roleFilter === 'AR' ? 'none' : '1px solid rgba(148, 163, 184, 0.6)',
                background:
                  roleFilter === 'AR'
                    ? 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)'
                    : '#f8fafc',
                color: '#1e293b',
                fontSize: '0.85em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              All-rounders
            </button>
          </div>
        </div>

        {/* Player list */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px'
          }}
        >
          {filteredPlayers.map((player) => {
            const inSquad = squad.some(
              (p) => p.profile.name === player.profile.name && p.team === player.team
            );
            const disabled = inSquad || player.price > remaining;
            const profile = player.profile;

            return (
              <div
                key={`${player.team}-${profile.name}`}
                className="card-hover"
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  padding: '18px',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'center'
                  }}
                >
                  <PlayerAvatar
                    playerName={profile.name}
                    team={player.team}
                    size={70}
                  />
                  <div>
                    <div
                      style={{
                        fontWeight: 'bold',
                        color: '#1e293b',
                        fontSize: '1em'
                      }}
                    >
                      {profile.name}
                    </div>
                    <div
                      style={{
                        fontSize: '0.8em',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: '#64748b'
                      }}
                    >
                      {profile.role}
                    </div>
                    <div
                      style={{
                        marginTop: '4px',
                        fontSize: '0.8em',
                        color: '#0f172a'
                      }}
                    >
                      {player.team === 'AUS' ? 'Australia' : 'New Zealand'}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '8px'
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '0.8em',
                        color: '#64748b',
                        marginBottom: '2px'
                      }}
                    >
                      Price
                    </div>
                    <div
                      style={{
                        fontWeight: 'bold',
                        fontSize: '1.1em',
                        color: '#22c55e'
                      }}
                    >
                      {player.price.toFixed(1)} cr
                    </div>
                  </div>
                  <button
                    onClick={() => handleBuy(player)}
                    disabled={disabled}
                    style={{
                      padding: '8px 18px',
                      borderRadius: '999px',
                      border: 'none',
                      background: disabled
                        ? '#cbd5e1'
                        : 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
                      color: '#fff',
                      fontSize: '0.85em',
                      fontWeight: '600',
                      cursor: disabled ? 'not-allowed' : 'pointer',
                      boxShadow: disabled
                        ? 'none'
                        : '0 4px 12px rgba(59, 130, 246, 0.4)'
                    }}
                  >
                    {inSquad ? 'Added' : player.price > remaining ? 'No Budget' : 'Buy'}
                  </button>
                </div>

                <div
                  style={{
                    marginTop: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.78em',
                    color: '#64748b'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: '600', color: '#0f172a' }}>
                      {player.isBowler ? `${profile.bowling.wickets} wkts` : `${profile.batting.runs} runs`}
                    </div>
                    <div>
                      {player.isBowler
                        ? `Eco ${profile.bowling.economy.toFixed(1)}`
                        : `SR ${profile.batting.strikeRate.toFixed(0)}`}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div>
                      Avg{' '}
                      {player.isBowler
                        ? profile.bowling.average.toFixed(1)
                        : profile.batting.average.toFixed(1)}
                    </div>
                    <div>
                      Matches{' '}
                      {(() => {
                        // Handle matches as object (from updated Travis Head profile)
                        if (profile.matches && typeof profile.matches === 'object') {
                          return (profile.matches.test || 0) + (profile.matches.odi || 0) + (profile.matches.t20i || 0) || 0;
                        }
                        // Handle matches as number
                        if (typeof profile.matches === 'number') {
                          return profile.matches;
                        }
                        // Fallback to careerStats
                        const testMatches = profile.careerStats?.test?.matches || 0;
                        const odiMatches = profile.careerStats?.odi?.matches || 0;
                        const t20iMatches = profile.careerStats?.t20i?.matches || 0;
                        return testMatches + odiMatches + t20iMatches || 0;
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Squad */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          padding: '20px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
          position: 'sticky',
          top: '90px',
          alignSelf: 'flex-start',
          maxHeight: 'calc(100vh - 110px)',
          overflowY: 'auto'
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: '10px',
            fontSize: '1.4em',
            fontWeight: 'bold',
            color: '#1e293b'
          }}
        >
          My Squad ({squad.length})
        </h2>
        <p style={{ marginTop: 0, marginBottom: '15px', fontSize: '0.85em', color: '#64748b' }}>
          Add players to your squad and checkout with Stripe to complete your purchase.
        </p>

        {/* Payment Message */}
        {paymentMessage && (
          <div
            style={{
              marginBottom: '15px',
              padding: '12px 16px',
              borderRadius: '12px',
              background:
                paymentMessage.type === 'success'
                  ? 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)'
                  : 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
              border: `1px solid ${paymentMessage.type === 'success' ? '#10b981' : '#ef4444'}`,
              color: paymentMessage.type === 'success' ? '#065f46' : '#991b1b',
              fontSize: '0.85em',
              fontWeight: '500'
            }}
          >
            {paymentMessage.text}
          </div>
        )}

        <div
          style={{
            marginBottom: '15px',
            padding: '10px 12px',
            borderRadius: '12px',
            background:
              remaining < 10
                ? 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)'
                : 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
            border: '1px solid rgba(148, 163, 184, 0.6)',
            fontSize: '0.85em',
            color: '#0f172a',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>
            Credits left: <strong>{remaining.toFixed(1)}</strong>
          </span>
          <span>
            Spent: <strong>{spent.toFixed(1)}</strong> / {budget.toFixed(1)}
          </span>
        </div>

        {/* Total Amount Display */}
        {squad.length > 0 && (
          <div
            style={{
              marginBottom: '15px',
              padding: '15px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
              border: '1px solid #0ea5e9',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
              Total Amount
            </div>
            <div
              style={{
                fontSize: '1.8em',
                fontWeight: 'bold',
                color: '#0ea5e9',
                marginBottom: '3px'
              }}
            >
              ${spent.toFixed(2)} USD
            </div>
            <div style={{ fontSize: '0.75em', color: '#64748b' }}>
              {spent.toFixed(1)} credits
            </div>
          </div>
        )}

        {/* Checkout Button */}
        {squad.length > 0 && (
          <button
            onClick={handleCheckout}
            disabled={isProcessing}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              background: isProcessing
                ? '#cbd5e1'
                : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              color: '#fff',
              fontSize: '1em',
              fontWeight: 'bold',
              cursor: isProcessing ? 'not-allowed' : 'pointer',
              boxShadow: isProcessing
                ? 'none'
                : '0 6px 20px rgba(16, 185, 129, 0.4)',
              marginBottom: '15px',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              if (!isProcessing) {
                e.target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.5)';
                e.target.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isProcessing) {
                e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                e.target.style.transform = 'translateY(0)';
              }
            }}
          >
            {isProcessing ? (
              <>
                <span>Processing...</span>
                <span style={{ fontSize: '0.9em' }}>⏳</span>
              </>
            ) : (
              <>
                <span>Checkout with Stripe</span>
                <span style={{ fontSize: '1.1em' }}>💳</span>
              </>
            )}
          </button>
        )}

        {squad.length === 0 ? (
          <div
            style={{
              padding: '18px',
              borderRadius: '14px',
              background: '#f8fafc',
              border: '1px dashed #cbd5e1',
              fontSize: '0.9em',
              color: '#64748b'
            }}
          >
            You have not bought any players yet. Use the market on the left to add players
            to your squad.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {squad.map((player) => (
              <div
                key={`${player.team}-${player.profile.name}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  borderRadius: '12px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0'
                }}
              >
                <PlayerAvatar
                  playerName={player.profile.name}
                  team={player.team}
                  size={40}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: '0.9em',
                      fontWeight: '600',
                      color: '#0f172a'
                    }}
                  >
                    {player.profile.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.75em',
                      color: '#64748b'
                    }}
                  >
                    {player.team === 'AUS' ? 'Australia' : 'New Zealand'} •{' '}
                    {player.profile.role}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: '0.8em',
                    fontWeight: '600',
                    color: '#22c55e',
                    marginRight: '6px'
                  }}
                >
                  {player.price.toFixed(1)} cr
                </div>
                <button
                  onClick={() => handleRemove(player)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#ef4444',
                    cursor: 'pointer',
                    fontSize: '0.85em',
                    fontWeight: '600'
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


