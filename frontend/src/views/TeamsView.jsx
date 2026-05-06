import { useState, useMemo } from 'react';
import PlayerProfileView from './PlayerProfileView';
import PlayerAvatar from '../components/PlayerAvatar';

// PaginationControls component - moved outside to avoid redefinition
const PaginationControls = ({ currentPage, totalPages, onPageChange, teamName }) => {
  if (totalPages <= 1) return null;

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '10px',
      marginTop: '30px',
      padding: '20px',
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      borderRadius: '12px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(139, 92, 246, 0.2)'
    }}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          fontWeight: 'bold',
          backgroundColor: currentPage === 1 ? '#475569' : '#8b5cf6',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
          transition: 'all 0.3s',
          boxShadow: currentPage === 1 ? 'none' : '0 4px 15px rgba(139, 92, 246, 0.4)'
        }}
      >
        ← Previous
      </button>
      
      <div style={{
        display: 'flex',
        gap: '5px',
        alignItems: 'center'
      }}>
        <span style={{ color: '#64748b', fontSize: '14px', marginRight: '10px' }}>
          Page {currentPage} of {totalPages}
        </span>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={{
              padding: '8px 12px',
              fontSize: '14px',
              fontWeight: 'bold',
              backgroundColor: currentPage === page ? '#8b5cf6' : '#ffffff',
              color: currentPage === page ? '#fff' : '#1e293b',
              border: currentPage === page ? '2px solid #8b5cf6' : '2px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              minWidth: '40px',
              boxShadow: currentPage === page ? '0 4px 15px rgba(139, 92, 246, 0.4)' : 'none'
            }}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          fontWeight: 'bold',
          backgroundColor: currentPage === totalPages ? '#475569' : '#8b5cf6',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
          transition: 'all 0.3s',
          boxShadow: currentPage === totalPages ? 'none' : '0 4px 15px rgba(139, 92, 246, 0.4)'
        }}
      >
        Next →
      </button>
    </div>
  );
};

export default function TeamsView({ 
  australiaPlayers, 
  newZealandPlayers,
  indiaPlayers = []
}) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [ausPage, setAusPage] = useState(1);
  const [nzPage, setNzPage] = useState(1);
  const [indPage, setIndPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const playersPerPage = 6;

  // AI-Powered Search Function
  const aiSearch = (players, query) => {
    if (!query.trim()) return players;
    
    const lowerQuery = query.toLowerCase().trim();
    const queryWords = lowerQuery.split(/\s+/);
    const isTeamSearch = lowerQuery.includes('team') || lowerQuery.includes('australia') || lowerQuery.includes('zealand') || lowerQuery.includes('india');
    
    return players
    .map(player => {
      const profile = player.profile;
      const name = profile.name.toLowerCase();
      const role = (profile.role || '').toLowerCase();
      let score = 0;
      
      // Exact name match
      if (name === lowerQuery) {
        score += 100;
      }
      
      // Name contains query
      if (name.includes(lowerQuery)) {
        score += 50;
      }
      
      // Role matching
      if (role.includes(lowerQuery)) {
        score += 30;
      }
      
      // Stats-based queries
      if (profile.batting) {
        if (lowerQuery.includes('runs') || lowerQuery.includes('batsman') || lowerQuery.includes('batting')) {
          score += (profile.batting.runs || 0) / 100;
        }
        if (lowerQuery.includes('centur')) {
          score += (profile.batting.centuries || 0) * 10;
        }
        if (lowerQuery.includes('fift')) {
          score += (profile.batting.halfCenturies || 0) * 5;
        }
      }
      
      // Team matching
      if (isTeamSearch) {
        if ((lowerQuery.includes('australia') || lowerQuery.includes('aus')) && player.team === 'AUS') {
          score += 30;
        }
        if ((lowerQuery.includes('zealand') || lowerQuery.includes('nz') || lowerQuery.includes('kiwi')) && player.team === 'NZ') {
          score += 30;
        }
        if ((lowerQuery.includes('india') || lowerQuery.includes('ind') || lowerQuery.includes('indian')) && player.team === 'IND') {
          score += 30;
        }
      }
      
      // Partial word matching
      queryWords.forEach(word => {
        if (word.length > 2) {
          if (name.includes(word)) score += 20;
          if (role.includes(word)) score += 15;
          if (profile.placeOfBirth?.toLowerCase().includes(word)) score += 10;
        }
      });
      
      // Career stats consideration
      if (profile.careerStats) {
        const testMatches = profile.careerStats.test?.matches || 0;
        const odiMatches = profile.careerStats.odi?.matches || 0;
        if (lowerQuery.includes('experienced') || lowerQuery.includes('veteran')) {
          score += (testMatches + odiMatches) / 10;
        }
      }
      
      return { ...player, searchScore: score };
    })
    .filter(player => player.searchScore > 0)
    .sort((a, b) => b.searchScore - a.searchScore)
    .map(({ searchScore, ...player }) => player);
  };

  // Filter players using AI search
  const filteredAustraliaPlayers = useMemo(() => {
    return aiSearch(australiaPlayers.map(p => ({ ...p, team: 'AUS' })), searchQuery);
  }, [australiaPlayers, searchQuery]);

  const filteredNewZealandPlayers = useMemo(() => {
    return aiSearch(newZealandPlayers.map(p => ({ ...p, team: 'NZ' })), searchQuery);
  }, [newZealandPlayers, searchQuery]);

  const filteredIndiaPlayers = useMemo(() => {
    return aiSearch(indiaPlayers.map(p => ({ ...p, team: 'IND' })), searchQuery);
  }, [indiaPlayers, searchQuery]);

  // Reset pagination when search changes
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setAusPage(1);
    setNzPage(1);
    setIndPage(1);
  };

  // Pagination logic
  const ausTotalPages = Math.ceil(filteredAustraliaPlayers.length / playersPerPage);
  const nzTotalPages = Math.ceil(filteredNewZealandPlayers.length / playersPerPage);
  const indTotalPages = Math.ceil(filteredIndiaPlayers.length / playersPerPage);
  
  const ausStartIndex = (ausPage - 1) * playersPerPage;
  const ausEndIndex = ausStartIndex + playersPerPage;
  const ausCurrentPlayers = filteredAustraliaPlayers.slice(ausStartIndex, ausEndIndex);

  const nzStartIndex = (nzPage - 1) * playersPerPage;
  const nzEndIndex = nzStartIndex + playersPerPage;
  const nzCurrentPlayers = filteredNewZealandPlayers.slice(nzStartIndex, nzEndIndex);

  const indStartIndex = (indPage - 1) * playersPerPage;
  const indEndIndex = indStartIndex + playersPerPage;
  const indCurrentPlayers = filteredIndiaPlayers.slice(indStartIndex, indEndIndex);

  // Early return for selected player - MUST be after all hooks
  if (selectedPlayer) {
    console.log('Selected player:', selectedPlayer);
    console.log('Player profile:', selectedPlayer.profile);
    console.log('Batting data:', selectedPlayer.battingData);
    console.log('Match performance:', selectedPlayer.matchPerformance);
    console.log('Career comparison:', selectedPlayer.careerComparison);
    
    return (
      <div>
        <button
          onClick={() => setSelectedPlayer(null)}
          style={{
            margin: '20px',
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#8b5cf6',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)'
          }}
        >
          ← Back to Teams
        </button>
        {selectedPlayer.profile ? (
          <div style={{ minHeight: '100vh' }}>
            <PlayerProfileView
              profile={selectedPlayer.profile}
              battingData={selectedPlayer.battingData}
              matchPerformance={selectedPlayer.matchPerformance}
              careerComparison={selectedPlayer.careerComparison}
            />
          </div>
        ) : (
          <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '10px', margin: '20px' }}>
            <h2 style={{ color: '#ef4444' }}>Error: Player profile data not available</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>The selected player does not have profile data.</p>
            <button 
              onClick={() => setSelectedPlayer(null)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#8b5cf6',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Go Back to Teams
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1800px', margin: '0 auto', minHeight: '100vh' }}>
      {/* Header with Dream11 Style - Light Theme */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '50px',
        padding: '30px',
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)',
        borderRadius: '20px',
        border: '1px solid rgba(139, 92, 246, 0.2)',
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{ 
          fontSize: '3em', 
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '10px'
        }}>
          Team Profiles
        </h1>
        <p style={{ color: '#475569', fontSize: '1.2em', marginBottom: '25px' }}>
          Select players to view detailed statistics
        </p>
        
        {/* AI Search Bar */}
        <div style={{
          maxWidth: '700px',
          margin: '0 auto',
          position: 'relative'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '10px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <div style={{
              padding: '6px 12px',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
              color: '#fff',
              borderRadius: '20px',
              fontSize: '0.75em',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <span>🤖</span>
              <span>AI Search</span>
            </div>
            <div style={{
              fontSize: '0.85em',
              color: '#64748b',
              fontStyle: 'italic'
            }}>
              Try: "best bowlers", "left-handed batsmen", "most runs", "experienced players"
            </div>
          </div>
          <input
            type="text"
            placeholder="Ask AI: Find players by name, role, stats, or team... (e.g., 'show me bowlers with best economy')"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            style={{
              width: '100%',
              padding: '15px 50px 15px 20px',
              fontSize: '1em',
              borderRadius: '12px',
              border: '2px solid rgba(139, 92, 246, 0.3)',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
              color: '#1e293b',
              outline: 'none',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(139, 92, 246, 0.15)'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgba(139, 92, 246, 0.8)';
              e.target.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.3)';
              e.target.style.background = '#ffffff';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(139, 92, 246, 0.3)';
              e.target.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.15)';
              e.target.style.background = 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)';
            }}
          />
          <div style={{
            position: 'absolute',
            right: '15px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '1.3em',
            color: '#8b5cf6',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            <span>🤖</span>
            <span style={{ fontSize: '0.7em' }}>AI</span>
          </div>
          {searchQuery && (
            <button
              onClick={() => handleSearchChange('')}
              style={{
                position: 'absolute',
                right: '60px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'transparent',
                border: 'none',
                fontSize: '1.2em',
                color: '#64748b',
                cursor: 'pointer',
                padding: '5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => e.target.style.color = '#ef4444'}
              onMouseLeave={(e) => e.target.style.color = '#64748b'}
            >
              ✕
            </button>
          )}
        </div>
        {searchQuery && (
          <div style={{
            marginTop: '15px',
            padding: '10px 20px',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)',
            borderRadius: '10px',
            color: '#1e293b',
            fontSize: '0.9em',
            display: 'inline-block'
          }}>
            <strong>AI Found:</strong> {filteredAustraliaPlayers.length + filteredNewZealandPlayers.length + filteredIndiaPlayers.length} player(s) matching your query
          </div>
        )}
      </div>

      {/* Australia Team - Dream11 Style - Light Theme */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '40px', 
        borderRadius: '20px', 
        marginBottom: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(251, 191, 36, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '2px solid rgba(251, 191, 36, 0.5)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000',
              fontWeight: 'bold',
              fontSize: '24px',
              boxShadow: '0 10px 30px rgba(251, 191, 36, 0.5)'
            }}>
              AUS
            </div>
            <div>
              <h2 style={{ 
                color: '#1e293b', 
                margin: 0, 
                fontSize: '2.5em',
                fontWeight: 'bold'
              }}>
                Australia
              </h2>
              <p style={{ color: '#64748b', fontSize: '1.1em', marginTop: '5px' }}>
                {searchQuery ? `${filteredAustraliaPlayers.length} of ${australiaPlayers.length}` : australiaPlayers.length} Players
              </p>
            </div>
          </div>
        </div>
        
        {filteredAustraliaPlayers.length === 0 && searchQuery ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#64748b',
            fontSize: '1.1em'
          }}>
            No players found matching "{searchQuery}"
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
              {ausCurrentPlayers.map((player, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlayer(player)}
              className="card-hover"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
                padding: '25px',
                borderRadius: '15px',
                cursor: 'pointer',
                border: '2px solid rgba(251, 191, 36, 0.3)',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(251, 191, 36, 0.8)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(251, 191, 36, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(251, 191, 36, 0.3)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
              }}
            >
              {/* Glow effect background */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)',
                pointerEvents: 'none'
              }}></div>
              
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                {/* Player Profile Picture */}
                <div style={{ marginBottom: '20px', position: 'relative' }}>
                  <PlayerAvatar playerName={player.profile.name} team="AUS" size={140} />
                  <div style={{
                    position: 'absolute',
                    bottom: '-5px',
                    right: '-5px',
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: '18px',
                    boxShadow: '0 5px 15px rgba(16, 185, 129, 0.5)',
                    border: '3px solid #0f172a'
                  }}>
                    {player.profile.batting.runs > 100 ? '⭐' : '🏏'}
                  </div>
                </div>
                
                <h3 style={{ 
                  color: '#1e293b', 
                  marginBottom: '10px', 
                  fontSize: '1.4em',
                  fontWeight: 'bold'
                }}>
                  {player.profile.name}
                </h3>
                <p style={{ 
                  color: '#64748b', 
                  marginBottom: '15px', 
                  fontSize: '0.9em',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {player.profile.role.split(',')[0]}
                </p>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '15px', 
                  width: '100%',
                  marginTop: '15px'
                }}>
                  {/* Determine if player is primarily a bowler */}
                  {(() => {
                    const isBowler = player.profile.bowling.wickets > 0 && 
                                    (player.profile.bowling.wickets >= player.profile.batting.runs / 10 || 
                                     player.profile.role.toLowerCase().includes('bowler'));
                    const isBatsman = !isBowler && player.profile.batting.runs > 0;
                    
                    if (isBowler) {
                      // Show bowling stats for bowlers
                      return (
                        <>
                          <div style={{
                            background: 'rgba(239, 68, 68, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ef4444' }}>
                              {player.profile.bowling.wickets}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Wickets</div>
                          </div>
                          <div style={{
                            background: 'rgba(139, 92, 246, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8b5cf6' }}>
                              {player.profile.bowling.economy.toFixed(1)}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Economy</div>
                          </div>
                        </>
                      );
                    } else {
                      // Show batting stats for batsmen
                      return (
                        <>
                          <div style={{
                            background: 'rgba(16, 185, 129, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#10b981' }}>
                              {player.profile.batting.runs}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Runs</div>
                          </div>
                          <div style={{
                            background: 'rgba(139, 92, 246, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8b5cf6' }}>
                              {player.profile.batting.strikeRate.toFixed(0)}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Strike Rate</div>
                          </div>
                        </>
                      );
                    }
                  })()}
                </div>
                
                <div style={{ 
                  marginTop: '20px', 
                  padding: '12px 20px', 
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(16, 185, 129, 0.3) 100%)',
                  borderRadius: '8px',
                  textAlign: 'center',
                  color: '#fff',
                  fontSize: '0.9em',
                  fontWeight: 'bold',
                  width: '100%',
                  border: '1px solid rgba(139, 92, 246, 0.5)'
                }}>
                  View Profile →
                </div>
              </div>
            </div>
              ))}
            </div>

            {ausTotalPages > 0 && (
              <PaginationControls
                currentPage={ausPage}
                totalPages={ausTotalPages}
                onPageChange={setAusPage}
                teamName="Australia"
              />
            )}
          </>
        )}
      </div>

      {/* New Zealand Team - Dream11 Style - Light Theme */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '40px', 
        borderRadius: '20px', 
        marginBottom: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '2px solid rgba(139, 92, 246, 0.5)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: '24px',
              boxShadow: '0 10px 30px rgba(139, 92, 246, 0.5)',
              border: '2px solid rgba(139, 92, 246, 0.5)'
            }}>
              NZ
            </div>
            <div>
              <h2 style={{ 
                color: '#1e293b', 
                margin: 0, 
                fontSize: '2.5em',
                fontWeight: 'bold'
              }}>
                New Zealand
              </h2>
              <p style={{ color: '#64748b', fontSize: '1.1em', marginTop: '5px' }}>
                {searchQuery ? `${filteredNewZealandPlayers.length} of ${newZealandPlayers.length}` : newZealandPlayers.length} Players
              </p>
            </div>
          </div>
        </div>
        
        {filteredNewZealandPlayers.length === 0 && searchQuery ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#64748b',
            fontSize: '1.1em'
          }}>
            No players found matching "{searchQuery}"
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
              {nzCurrentPlayers.map((player, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlayer(player)}
              className="card-hover"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
                padding: '25px',
                borderRadius: '15px',
                cursor: 'pointer',
                border: '2px solid rgba(139, 92, 246, 0.3)',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.8)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(139, 92, 246, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.3)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
              }}
            >
              {/* Glow effect background */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
                pointerEvents: 'none'
              }}></div>
              
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                {/* Player Profile Picture */}
                <div style={{ marginBottom: '20px', position: 'relative' }}>
                  <PlayerAvatar playerName={player.profile.name} team="NZ" size={140} />
                  <div style={{
                    position: 'absolute',
                    bottom: '-5px',
                    right: '-5px',
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: '18px',
                    boxShadow: '0 5px 15px rgba(239, 68, 68, 0.5)',
                    border: '3px solid #0f172a'
                  }}>
                    {player.profile.bowling.wickets > 0 ? '⚡' : '🏏'}
                  </div>
                </div>
                
                <h3 style={{ 
                  color: '#1e293b', 
                  marginBottom: '10px', 
                  fontSize: '1.4em',
                  fontWeight: 'bold'
                }}>
                  {player.profile.name}
                </h3>
                <p style={{ 
                  color: '#64748b', 
                  marginBottom: '15px', 
                  fontSize: '0.9em',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {player.profile.role.split(',')[0]}
                </p>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '15px', 
                  width: '100%',
                  marginTop: '15px'
                }}>
                  {/* Determine if player is primarily a bowler */}
                  {(() => {
                    const isBowler = player.profile.bowling.wickets > 0 && 
                                    (player.profile.bowling.wickets >= player.profile.batting.runs / 10 || 
                                     player.profile.role.toLowerCase().includes('bowler'));
                    const isBatsman = !isBowler && player.profile.batting.runs > 0;
                    
                    if (isBowler) {
                      // Show bowling stats for bowlers
                      return (
                        <>
                          <div style={{
                            background: 'rgba(239, 68, 68, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ef4444' }}>
                              {player.profile.bowling.wickets}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Wickets</div>
                          </div>
                          <div style={{
                            background: 'rgba(139, 92, 246, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8b5cf6' }}>
                              {player.profile.bowling.economy.toFixed(1)}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Economy</div>
                          </div>
                        </>
                      );
                    } else {
                      // Show batting stats for batsmen
                      return (
                        <>
                          <div style={{
                            background: 'rgba(16, 185, 129, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#10b981' }}>
                              {player.profile.batting.runs}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Runs</div>
                          </div>
                          <div style={{
                            background: 'rgba(139, 92, 246, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8b5cf6' }}>
                              {player.profile.batting.strikeRate.toFixed(0)}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Strike Rate</div>
                          </div>
                        </>
                      );
                    }
                  })()}
                </div>
                
                <div style={{ 
                  marginTop: '20px', 
                  padding: '12px 20px', 
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(16, 185, 129, 0.3) 100%)',
                  borderRadius: '8px',
                  textAlign: 'center',
                  color: '#fff',
                  fontSize: '0.9em',
                  fontWeight: 'bold',
                  width: '100%',
                  border: '1px solid rgba(139, 92, 246, 0.5)'
                }}>
                  View Profile →
                </div>
              </div>
            </div>
              ))}
            </div>

            {nzTotalPages > 0 && (
              <PaginationControls
                currentPage={nzPage}
                totalPages={nzTotalPages}
                onPageChange={setNzPage}
                teamName="New Zealand"
              />
            )}
          </>
        )}
      </div>

      {/* India Team - Dream11 Style - Light Theme */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '40px', 
        borderRadius: '20px', 
        marginBottom: '40px',
        border: '2px solid rgba(255, 165, 0, 0.3)',
        boxShadow: '0 10px 40px rgba(255, 165, 0, 0.1)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '30px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h2 style={{ 
              fontSize: '2.5em', 
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '10px'
            }}>
              🇮🇳 India Team
            </h2>
            <p style={{ 
              color: '#64748b', 
              fontSize: '1.1em',
              fontWeight: '500'
            }}>
              {searchQuery ? `${filteredIndiaPlayers.length} of ${indiaPlayers.length}` : indiaPlayers.length} Players
            </p>
          </div>
        </div>
        
        {filteredIndiaPlayers.length === 0 && searchQuery ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#64748b',
            fontSize: '1.1em'
          }}>
            No players found matching "{searchQuery}"
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
              {indCurrentPlayers.map((player, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlayer(player)}
              className="card-hover"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
                padding: '25px',
                borderRadius: '15px',
                cursor: 'pointer',
                border: '2px solid rgba(255, 165, 0, 0.3)',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 165, 0, 0.8)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 165, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 165, 0, 0.3)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
              }}
            >
              {/* Glow effect background */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(255, 165, 0, 0.1) 0%, transparent 70%)',
                pointerEvents: 'none'
              }}></div>
              
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                {/* Player Profile Picture */}
                <div style={{ marginBottom: '20px', position: 'relative' }}>
                  <PlayerAvatar playerName={player.profile.name} team="IND" size={140} />
                  <div style={{
                    position: 'absolute',
                    bottom: '-5px',
                    right: '-5px',
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: '18px',
                    boxShadow: '0 5px 15px rgba(255, 107, 53, 0.5)',
                    border: '3px solid #0f172a'
                  }}>
                    {player.profile.bowling?.wickets > 0 ? '⚡' : '🏏'}
                  </div>
                </div>
                
                <h3 style={{ 
                  color: '#1e293b', 
                  marginBottom: '10px', 
                  fontSize: '1.4em',
                  fontWeight: 'bold'
                }}>
                  {player.profile.name}
                </h3>
                <p style={{ 
                  color: '#64748b', 
                  marginBottom: '15px', 
                  fontSize: '0.9em',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {player.profile.role.split(',')[0]}
                </p>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '15px', 
                  width: '100%',
                  marginTop: '15px'
                }}>
                  {/* Determine if player is primarily a bowler */}
                  {(() => {
                    const isBowler = player.profile.bowling?.wickets > 0 && 
                                    (player.profile.bowling.wickets >= (player.profile.batting?.runs || 0) / 10 || 
                                     player.profile.role.toLowerCase().includes('bowler'));
                    const isBatsman = !isBowler && (player.profile.batting?.runs || 0) > 0;
                    
                    if (isBowler) {
                      // Show bowling stats for bowlers
                      return (
                        <>
                          <div style={{
                            background: 'rgba(255, 107, 53, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 107, 53, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#FF6B35' }}>
                              {player.profile.bowling?.wickets || 0}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Wickets</div>
                          </div>
                          <div style={{
                            background: 'rgba(255, 165, 0, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 165, 0, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#F7931E' }}>
                              {player.profile.bowling?.economy?.toFixed(1) || '0.0'}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Economy</div>
                          </div>
                        </>
                      );
                    } else {
                      // Show batting stats for batsmen
                      return (
                        <>
                          <div style={{
                            background: 'rgba(16, 185, 129, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#10b981' }}>
                              {player.profile.batting?.runs || 0}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Runs</div>
                          </div>
                          <div style={{
                            background: 'rgba(255, 165, 0, 0.2)',
                            padding: '15px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 165, 0, 0.3)',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#F7931E' }}>
                              {player.profile.batting?.strikeRate?.toFixed(0) || '0'}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.85em', marginTop: '5px' }}>Strike Rate</div>
                          </div>
                        </>
                      );
                    }
                  })()}
                </div>
                
                <div style={{ 
                  marginTop: '20px', 
                  padding: '12px 20px', 
                  background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.3) 0%, rgba(255, 165, 0, 0.3) 100%)',
                  borderRadius: '8px',
                  textAlign: 'center',
                  color: '#fff',
                  fontSize: '0.9em',
                  fontWeight: 'bold',
                  width: '100%',
                  border: '1px solid rgba(255, 165, 0, 0.5)'
                }}>
                  View Profile →
                </div>
              </div>
            </div>
              ))}
            </div>

            {indTotalPages > 0 && (
              <PaginationControls
                currentPage={indPage}
                totalPages={indTotalPages}
                onPageChange={setIndPage}
                teamName="India"
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
