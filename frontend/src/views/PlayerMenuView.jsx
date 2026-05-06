import { useState, useMemo } from 'react';
import PlayerAvatar from '../components/PlayerAvatar';
import PlayerProfileView from './PlayerProfileView';

export default function PlayerMenuView({ australiaPlayers, newZealandPlayers, indiaPlayers = [] }) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [viewMode, setViewMode] = useState('menu'); // 'menu', 'alphabetical', 'team', 'search'

  // Combine all players with team info
  const allPlayers = useMemo(() => {
    return [
      ...australiaPlayers.map((p) => ({ ...p, team: 'AUS', teamName: 'Australia' })),
      ...newZealandPlayers.map((p) => ({ ...p, team: 'NZ', teamName: 'New Zealand' })),
      ...indiaPlayers.map((p) => ({ ...p, team: 'IND', teamName: 'India' }))
    ];
  }, [australiaPlayers, newZealandPlayers, indiaPlayers]);

  // Filter players by search query
  const filteredPlayers = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();
    return allPlayers.filter(player =>
      player.profile.name.toLowerCase().includes(query) ||
      player.profile.role.toLowerCase().includes(query) ||
      player.teamName.toLowerCase().includes(query)
    );
  }, [allPlayers, searchQuery]);

  // Group players by first letter of surname
  const playersByLetter = useMemo(() => {
    const grouped = {};
    allPlayers.forEach(player => {
      const nameParts = player.profile.name.split(' ');
      const surname = nameParts[nameParts.length - 1];
      const firstLetter = surname[0].toUpperCase();
      if (!grouped[firstLetter]) {
        grouped[firstLetter] = [];
      }
      grouped[firstLetter].push(player);
    });
    return grouped;
  }, [allPlayers]);

  // Filter players by team
  const teamPlayers = useMemo(() => {
    if (!selectedTeam) return [];
    return allPlayers.filter(p => p.team === selectedTeam);
  }, [allPlayers, selectedTeam]);

  // Get players for selected letter
  const letterPlayers = useMemo(() => {
    if (!selectedLetter) return [];
    return playersByLetter[selectedLetter] || [];
  }, [playersByLetter, selectedLetter]);

  // Alphabet letters
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  if (selectedPlayer) {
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
          ← Back to Player Menu
        </button>
        <PlayerProfileView
          profile={selectedPlayer.profile}
          battingData={selectedPlayer.battingData}
          matchPerformance={selectedPlayer.matchPerformance}
          careerComparison={selectedPlayer.careerComparison}
        />
      </div>
    );
  }

  // Render player list
  const renderPlayerList = (players, title) => {
    if (players.length === 0) {
      return (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          color: '#64748b',
          fontSize: '1.1em'
        }}>
          No players found
        </div>
      );
    }

    return (
      <div>
        <h2 style={{
          fontSize: '2em',
          fontWeight: 'bold',
          color: '#1e293b',
          marginBottom: '20px',
          background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          {title} ({players.length} players)
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {players.map((player, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlayer(player)}
              style={{
                background: '#ffffff',
                padding: '20px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                display: 'flex',
                alignItems: 'center',
                gap: '15px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#8b5cf6';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(139, 92, 246, 0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <PlayerAvatar
                playerName={player.profile.name}
                team={player.team}
                size={60}
              />
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: 'bold',
                  color: '#1e293b',
                  fontSize: '1em',
                  marginBottom: '4px'
                }}>
                  {player.profile.name}
                </div>
                <div style={{
                  fontSize: '0.85em',
                  color: '#64748b',
                  textTransform: 'uppercase'
                }}>
                  {player.profile.role.split(',')[0]}
                </div>
                <div style={{
                  fontSize: '0.8em',
                  color: '#94a3b8',
                  marginTop: '4px'
                }}>
                  {player.teamName}
                </div>
              </div>
            </div>
          ))}
        </div>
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
          Player Records and Statistics
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1em' }}>
          Select a player from the lists below, or search by name to view their profile
        </p>
      </div>

      {/* Main Menu View */}
      {viewMode === 'menu' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px',
          marginBottom: '40px'
        }}>
          {/* Find Player Search */}
          <div style={{
            background: '#ffffff',
            padding: '30px',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)'
          }}>
            <h2 style={{
              fontSize: '1.5em',
              fontWeight: 'bold',
              color: '#1e293b',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>🔍</span> Find Player
            </h2>
            <input
              type="text"
              placeholder="Enter player name..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim()) {
                  setViewMode('search');
                }
              }}
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '1em',
                borderRadius: '10px',
                border: '2px solid #e2e8f0',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#8b5cf6';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
              }}
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setViewMode('menu');
                }}
                style={{
                  marginTop: '10px',
                  padding: '8px 16px',
                  background: '#ef4444',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '0.9em'
                }}
              >
                Clear
              </button>
            )}
          </div>

          {/* Alphabetical Lists */}
          <div style={{
            background: '#ffffff',
            padding: '30px',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)'
          }}>
            <h2 style={{
              fontSize: '1.5em',
              fontWeight: 'bold',
              color: '#1e293b',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>📚</span> Alphabetical Lists
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.9em', marginBottom: '15px' }}>
              Click a letter to list players whose surnames start with that letter
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: '8px'
            }}>
              {alphabet.map(letter => (
                <button
                  key={letter}
                  onClick={() => {
                    setSelectedLetter(letter);
                    setViewMode('alphabetical');
                  }}
                  style={{
                    padding: '12px',
                    fontSize: '1.1em',
                    fontWeight: 'bold',
                    background: playersByLetter[letter] 
                      ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                      : '#f1f5f9',
                    color: playersByLetter[letter] ? '#fff' : '#94a3b8',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: playersByLetter[letter] ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease',
                    boxShadow: playersByLetter[letter] ? '0 4px 12px rgba(139, 92, 246, 0.3)' : 'none'
                  }}
                  disabled={!playersByLetter[letter]}
                  onMouseEnter={(e) => {
                    if (playersByLetter[letter]) {
                      e.target.style.transform = 'scale(1.05)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  {letter}
                </button>
              ))}
            </div>
            <div style={{
              marginTop: '15px',
              fontSize: '0.85em',
              color: '#64748b',
              fontStyle: 'italic'
            }}>
              {Object.keys(playersByLetter).length} letters have players
            </div>
          </div>

          {/* Country/Team Lists */}
          <div style={{
            background: '#ffffff',
            padding: '30px',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)'
          }}>
            <h2 style={{
              fontSize: '1.5em',
              fontWeight: 'bold',
              color: '#1e293b',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>🌍</span> Team Lists
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.9em', marginBottom: '15px' }}>
              Select a team to view all players from that team
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button
                onClick={() => {
                  setSelectedTeam('AUS');
                  setViewMode('team');
                }}
                style={{
                  padding: '15px 20px',
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  color: '#1e293b',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1em',
                  textAlign: 'left',
                  boxShadow: '0 4px 12px rgba(251, 191, 36, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateX(5px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateX(0)';
                }}
              >
                🇦🇺 Australia ({australiaPlayers.length} players)
              </button>
              <button
                onClick={() => {
                  setSelectedTeam('NZ');
                  setViewMode('team');
                }}
                style={{
                  padding: '15px 20px',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1em',
                  textAlign: 'left',
                  boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateX(5px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateX(0)';
                }}
              >
                🇳🇿 New Zealand ({newZealandPlayers.length} players)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Results View */}
      {viewMode === 'search' && (
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            marginBottom: '30px'
          }}>
            <button
              onClick={() => {
                setViewMode('menu');
                setSearchQuery('');
              }}
              style={{
                padding: '10px 20px',
                background: '#8b5cf6',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              ← Back to Menu
            </button>
            <h2 style={{
              fontSize: '1.8em',
              fontWeight: 'bold',
              color: '#1e293b'
            }}>
              Search Results for "{searchQuery}"
            </h2>
          </div>
          {renderPlayerList(filteredPlayers, 'Search Results')}
        </div>
      )}

      {/* Alphabetical View */}
      {viewMode === 'alphabetical' && (
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            marginBottom: '30px'
          }}>
            <button
              onClick={() => {
                setViewMode('menu');
                setSelectedLetter(null);
              }}
              style={{
                padding: '10px 20px',
                background: '#8b5cf6',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              ← Back to Menu
            </button>
            <h2 style={{
              fontSize: '1.8em',
              fontWeight: 'bold',
              color: '#1e293b'
            }}>
              Players Starting with "{selectedLetter}"
            </h2>
          </div>
          {renderPlayerList(letterPlayers, `Players (${selectedLetter})`)}
        </div>
      )}

      {/* Team View */}
      {viewMode === 'team' && (
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            marginBottom: '30px'
          }}>
            <button
              onClick={() => {
                setViewMode('menu');
                setSelectedTeam(null);
              }}
              style={{
                padding: '10px 20px',
                background: '#8b5cf6',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              ← Back to Menu
            </button>
            <h2 style={{
              fontSize: '1.8em',
              fontWeight: 'bold',
              color: '#1e293b'
            }}>
              {selectedTeam === 'AUS' ? 'Australia' : selectedTeam === 'IND' ? 'India' : 'New Zealand'} Players
            </h2>
          </div>
          {renderPlayerList(teamPlayers, selectedTeam === 'AUS' ? 'Australia' : selectedTeam === 'IND' ? 'India' : 'New Zealand')}
        </div>
      )}

      {/* Statistics Links Section */}
      {viewMode === 'menu' && (
        <div style={{
          background: '#ffffff',
          padding: '30px',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
          marginTop: '40px'
        }}>
          <h2 style={{
            fontSize: '1.8em',
            fontWeight: 'bold',
            color: '#1e293b',
            marginBottom: '20px'
          }}>
            Statistics & Comparisons
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px'
          }}>
            <div style={{
              padding: '15px',
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{ fontWeight: 'bold', color: '#10b981', marginBottom: '5px' }}>
                🏏 Batting Statistics
              </div>
              <div style={{ fontSize: '0.85em', color: '#64748b' }}>
                View batting records and averages
              </div>
            </div>
            <div style={{
              padding: '15px',
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{ fontWeight: 'bold', color: '#ef4444', marginBottom: '5px' }}>
                ⚡ Bowling Statistics
              </div>
              <div style={{ fontSize: '0.85em', color: '#64748b' }}>
                View bowling records and economy
              </div>
            </div>
            <div style={{
              padding: '15px',
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{ fontWeight: 'bold', color: '#8b5cf6', marginBottom: '5px' }}>
                📊 Compare Players
              </div>
              <div style={{ fontSize: '0.85em', color: '#64748b' }}>
                Compare multiple players side by side
              </div>
            </div>
            <div style={{
              padding: '15px',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{ fontWeight: 'bold', color: '#3b82f6', marginBottom: '5px' }}>
                🎯 All-Rounders
              </div>
              <div style={{ fontSize: '0.85em', color: '#64748b' }}>
                View all-rounder statistics
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

