import { useState, useMemo } from 'react';
import PlayerAvatar from '../components/PlayerAvatar';

export default function FanRatingsView({ australiaPlayers, newZealandPlayers, indiaPlayers = [] }) {
  const [selectedTeam, setSelectedTeam] = useState('ALL'); // ALL | AUS | NZ | IND
  const [sortBy, setSortBy] = useState('rating'); // rating | name | votes
  const [playerRatings, setPlayerRatings] = useState(() => {
    // Initialize ratings from localStorage or default values
    const saved = localStorage.getItem('playerRatings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  // Combine all players with team info
  const allPlayers = useMemo(() => {
    return [
      ...australiaPlayers.map((p) => ({ ...p, team: 'AUS', teamName: 'Australia' })),
      ...newZealandPlayers.map((p) => ({ ...p, team: 'NZ', teamName: 'New Zealand' })),
      ...indiaPlayers.map((p) => ({ ...p, team: 'IND', teamName: 'India' }))
    ];
  }, [australiaPlayers, newZealandPlayers, indiaPlayers]);

  // Get or initialize rating for a player
  const getPlayerRating = (playerId) => {
    if (!playerRatings[playerId]) {
      return {
        totalVotes: 0,
        totalRating: 0,
        averageRating: 0,
        userVote: null
      };
    }
    return playerRatings[playerId];
  };

  // Handle rating submission
  const handleRate = (playerId, rating) => {
    const current = getPlayerRating(playerId);
    const newRatings = { ...playerRatings };
    
    if (current.userVote !== null) {
      // User already voted, update their vote
      const oldVote = current.userVote;
      newRatings[playerId] = {
        totalVotes: current.totalVotes,
        totalRating: current.totalRating - oldVote + rating,
        averageRating: (current.totalRating - oldVote + rating) / current.totalVotes,
        userVote: rating
      };
    } else {
      // New vote
      const newTotalVotes = current.totalVotes + 1;
      const newTotalRating = current.totalRating + rating;
      newRatings[playerId] = {
        totalVotes: newTotalVotes,
        totalRating: newTotalRating,
        averageRating: newTotalRating / newTotalVotes,
        userVote: rating
      };
    }
    
    setPlayerRatings(newRatings);
    localStorage.setItem('playerRatings', JSON.stringify(newRatings));
  };

  // Filter and sort players
  const filteredAndSortedPlayers = useMemo(() => {
    let filtered = allPlayers;
    
    // Filter by team
    if (selectedTeam !== 'ALL') {
      filtered = filtered.filter(p => p.team === selectedTeam);
    }
    
    // Add ratings to players
    const withRatings = filtered.map(player => {
      const playerId = `${player.team}-${player.profile.name}`;
      const rating = getPlayerRating(playerId);
      return {
        ...player,
        playerId,
        rating: rating.averageRating,
        totalVotes: rating.totalVotes,
        userVote: rating.userVote
      };
    });
    
    // Sort players
    return [...withRatings].sort((a, b) => {
      if (sortBy === 'rating') {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.totalVotes - a.totalVotes; // Tie-breaker: more votes
      } else if (sortBy === 'votes') {
        if (b.totalVotes !== a.totalVotes) return b.totalVotes - a.totalVotes;
        return b.rating - a.rating; // Tie-breaker: higher rating
      } else {
        // Sort by name
        return a.profile.name.localeCompare(b.profile.name);
      }
    });
  }, [allPlayers, selectedTeam, sortBy, playerRatings]);

  // Render star rating component
  const StarRating = ({ playerId, currentRating, userVote, onRate }) => {
    const [hoveredRating, setHoveredRating] = useState(null);
    
    return (
      <div style={{ display: 'flex', gap: '2px', alignItems: 'center', justifyContent: 'center' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => onRate(star)}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(null)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '2px',
              fontSize: '1.2em',
              color: star <= (hoveredRating || userVote || Math.round(currentRating))
                ? '#fbbf24'
                : '#d1d5db',
              transition: 'all 0.2s ease',
              lineHeight: 1
            }}
            title={`Rate ${star} star${star > 1 ? 's' : ''}`}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1800px', margin: '0 auto', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        padding: '30px',
        background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(251, 191, 36, 0.1) 100%)',
        borderRadius: '20px',
        border: '1px solid rgba(239, 68, 68, 0.2)',
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{
          fontSize: '3em',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #ef4444 0%, #fbbf24 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '10px'
        }}>
          ⭐ Fan Ratings
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1em' }}>
          Rate your favorite players and see how they rank among fans
        </p>
      </div>

      {/* Filters and Sort */}
      <div style={{
        background: '#ffffff',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        marginBottom: '30px',
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ fontWeight: 'bold', color: '#64748b' }}>Team:</div>
          <button
            onClick={() => setSelectedTeam('ALL')}
            style={{
              padding: '8px 18px',
              borderRadius: '8px',
              border: selectedTeam === 'ALL' ? 'none' : '1px solid #e2e8f0',
              background: selectedTeam === 'ALL'
                ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                : '#f8fafc',
              color: selectedTeam === 'ALL' ? '#fff' : '#1e293b',
              fontSize: '0.9em',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            All Teams
          </button>
          <button
            onClick={() => setSelectedTeam('AUS')}
            style={{
              padding: '8px 18px',
              borderRadius: '8px',
              border: selectedTeam === 'AUS' ? 'none' : '1px solid #e2e8f0',
              background: selectedTeam === 'AUS'
                ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                : '#f8fafc',
              color: selectedTeam === 'AUS' ? '#1e293b' : '#1e293b',
              fontSize: '0.9em',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            🇦🇺 Australia
          </button>
          <button
            onClick={() => setSelectedTeam('NZ')}
            style={{
              padding: '8px 18px',
              borderRadius: '8px',
              border: selectedTeam === 'NZ' ? 'none' : '1px solid #e2e8f0',
              background: selectedTeam === 'NZ'
                ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                : '#f8fafc',
              color: selectedTeam === 'NZ' ? '#fff' : '#1e293b',
              fontSize: '0.9em',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            🇳🇿 New Zealand
          </button>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ fontWeight: 'bold', color: '#64748b' }}>Sort by:</div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              background: '#ffffff',
              color: '#1e293b',
              fontSize: '0.9em',
              fontWeight: '600',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            <option value="rating">Highest Rating</option>
            <option value="votes">Most Votes</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Player Ratings Table/Grid */}
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        overflow: 'hidden'
      }}>
        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '60px 80px 1fr 120px 150px 120px 100px 100px 100px 100px 180px',
          gap: '15px',
          padding: '20px',
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          borderBottom: '2px solid #e2e8f0',
          fontWeight: 'bold',
          color: '#1e293b',
          fontSize: '0.9em',
          alignItems: 'center'
        }}>
          <div>Rank</div>
          <div>Avatar</div>
          <div>Player Name</div>
          <div>Team</div>
          <div>Role</div>
          <div style={{ textAlign: 'center' }}>Rating</div>
          <div style={{ textAlign: 'center' }}>Votes</div>
          <div style={{ textAlign: 'center' }}>Runs</div>
          <div style={{ textAlign: 'center' }}>Wickets</div>
          <div style={{ textAlign: 'center' }}>Matches</div>
          <div style={{ textAlign: 'center' }}>Rate Player</div>
        </div>

        {/* Table Rows */}
        <div>
          {filteredAndSortedPlayers.map((player, index) => {
            const profile = player.profile;
            const rating = player.rating || 0;
            const totalVotes = player.totalVotes || 0;
            const userVote = player.userVote;
            const rank = index + 1;

            return (
              <div
                key={player.playerId}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '60px 80px 1fr 120px 150px 120px 100px 100px 100px 100px 180px',
                  gap: '15px',
                  padding: '20px',
                  borderBottom: '1px solid #f1f5f9',
                  alignItems: 'center',
                  transition: 'all 0.2s ease',
                  background: index % 2 === 0 ? '#ffffff' : '#f8fafc'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%)';
                  e.currentTarget.style.borderLeft = '4px solid #8b5cf6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = index % 2 === 0 ? '#ffffff' : '#f8fafc';
                  e.currentTarget.style.borderLeft = 'none';
                }}
              >
                {/* Rank */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '1.1em',
                  color: rank <= 3 
                    ? rank === 1 ? '#fbbf24' 
                    : rank === 2 ? '#94a3b8' 
                    : '#f97316'
                    : '#64748b'
                }}>
                  {rank <= 3 ? (
                    <span style={{ fontSize: '1.5em' }}>
                      {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
                    </span>
                  ) : (
                    `#${rank}`
                  )}
                </div>

                {/* Avatar */}
                <div>
                  <PlayerAvatar
                    playerName={profile.name}
                    team={player.team}
                    size={50}
                  />
                </div>

                {/* Player Name */}
                <div>
                  <div style={{
                    fontWeight: 'bold',
                    color: '#1e293b',
                    fontSize: '1em',
                    marginBottom: '3px'
                  }}>
                    {profile.name}
                  </div>
                  <div style={{
                    fontSize: '0.8em',
                    color: '#64748b'
                  }}>
                    {profile.fullName || profile.name}
                  </div>
                </div>

                {/* Team */}
                <div>
                  <div style={{
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '0.85em',
                    fontWeight: '600',
                    display: 'inline-block',
                    background: player.team === 'AUS'
                      ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(251, 191, 36, 0.1) 100%)'
                      : player.team === 'IND'
                      ? 'linear-gradient(135deg, rgba(255, 107, 53, 0.2) 0%, rgba(247, 147, 30, 0.1) 100%)'
                      : 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.1) 100%)',
                    color: player.team === 'AUS' ? '#92400e' : player.team === 'IND' ? '#B83200' : '#5b21b6',
                    border: `1px solid ${player.team === 'AUS' ? 'rgba(251, 191, 36, 0.3)' : player.team === 'IND' ? 'rgba(255, 107, 53, 0.3)' : 'rgba(139, 92, 246, 0.3)'}`
                  }}>
                    {player.team === 'AUS' ? '🇦🇺 AUS' : player.team === 'IND' ? '🇮🇳 IND' : '🇳🇿 NZ'}
                  </div>
                </div>

                {/* Role */}
                <div style={{
                  fontSize: '0.9em',
                  color: '#64748b',
                  textTransform: 'capitalize'
                }}>
                  {profile.role.split(',')[0]}
                </div>

                {/* Rating */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '1.8em',
                    fontWeight: 'bold',
                    color: rating >= 4 ? '#10b981' : rating >= 3 ? '#fbbf24' : rating > 0 ? '#ef4444' : '#94a3b8',
                    marginBottom: '5px'
                  }}>
                    {rating > 0 ? rating.toFixed(1) : '—'}
                  </div>
                  <div style={{
                    fontSize: '0.75em',
                    color: '#64748b'
                  }}>
                    {rating > 0 ? '⭐'.repeat(Math.round(rating)) : 'No rating'}
                  </div>
                </div>

                {/* Votes */}
                <div style={{
                  textAlign: 'center',
                  fontSize: '0.9em',
                  color: '#64748b',
                  fontWeight: '600'
                }}>
                  {totalVotes}
                </div>

                {/* Runs */}
                <div style={{
                  textAlign: 'center',
                  fontSize: '0.9em',
                  color: '#10b981',
                  fontWeight: '600'
                }}>
                  {profile.batting?.runs || 0}
                </div>

                {/* Wickets */}
                <div style={{
                  textAlign: 'center',
                  fontSize: '0.9em',
                  color: '#ef4444',
                  fontWeight: '600'
                }}>
                  {profile.bowling?.wickets || 0}
                </div>

                {/* Matches */}
                <div style={{
                  textAlign: 'center',
                  fontSize: '0.9em',
                  color: '#64748b',
                  fontWeight: '600'
                }}>
                  {(() => {
                    if (profile.matches && typeof profile.matches === 'object') {
                      return (profile.matches.test || 0) + (profile.matches.odi || 0) + (profile.matches.t20i || 0) || 0;
                    }
                    if (typeof profile.matches === 'number') {
                      return profile.matches;
                    }
                    const testMatches = profile.careerStats?.test?.matches || 0;
                    const odiMatches = profile.careerStats?.odi?.matches || 0;
                    const t20iMatches = profile.careerStats?.t20i?.matches || 0;
                    return testMatches + odiMatches + t20iMatches || 0;
                  })()}
                </div>

                {/* Rate Player */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <StarRating
                    playerId={player.playerId}
                    currentRating={rating}
                    userVote={userVote}
                    onRate={(rating) => handleRate(player.playerId, rating)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Stats */}
      {filteredAndSortedPlayers.length > 0 && (
        <div style={{
          marginTop: '40px',
          padding: '25px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
        }}>
          <h3 style={{
            fontSize: '1.5em',
            fontWeight: 'bold',
            color: '#1e293b',
            marginBottom: '20px'
          }}>
            Summary Statistics
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            <div style={{
              padding: '15px',
              background: 'rgba(139, 92, 246, 0.1)',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
                Total Players
              </div>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8b5cf6' }}>
                {filteredAndSortedPlayers.length}
              </div>
            </div>
            <div style={{
              padding: '15px',
              background: 'rgba(251, 191, 36, 0.1)',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
                Total Votes
              </div>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#fbbf24' }}>
                {filteredAndSortedPlayers.reduce((sum, p) => sum + (p.totalVotes || 0), 0)}
              </div>
            </div>
            <div style={{
              padding: '15px',
              background: 'rgba(16, 185, 129, 0.1)',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
                Average Rating
              </div>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#10b981' }}>
                {(() => {
                  const rated = filteredAndSortedPlayers.filter(p => p.rating > 0);
                  if (rated.length === 0) return '—';
                  const avg = rated.reduce((sum, p) => sum + p.rating, 0) / rated.length;
                  return avg.toFixed(1);
                })()}
              </div>
            </div>
            <div style={{
              padding: '15px',
              background: 'rgba(239, 68, 68, 0.1)',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
                Top Rated Player
              </div>
              <div style={{ fontSize: '1.2em', fontWeight: 'bold', color: '#ef4444' }}>
                {filteredAndSortedPlayers.length > 0 && filteredAndSortedPlayers[0].rating > 0
                  ? filteredAndSortedPlayers[0].profile.name
                  : '—'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

