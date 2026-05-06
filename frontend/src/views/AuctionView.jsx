import { useState, useMemo, useEffect } from 'react';
import PlayerAvatar from '../components/PlayerAvatar';

// IPL Teams - Ordered from CSK to MI (as per ESPNcricinfo)
const IPL_TEAMS = [
  { id: 'CSK', name: 'Chennai Super Kings', color: '#FFFF00', shortName: 'CSK', primaryColor: '#FFD700', secondaryColor: '#000080' },
  { id: 'DC', name: 'Delhi Capitals', color: '#2561AE', shortName: 'DC', primaryColor: '#007FFF', secondaryColor: '#000080' },
  { id: 'GT', name: 'Gujarat Titans', color: '#1C4C96', shortName: 'GT', primaryColor: '#0B4C5F', secondaryColor: '#1C4C96' },
  { id: 'KKR', name: 'Kolkata Knight Riders', color: '#3A225D', shortName: 'KKR', primaryColor: '#3A225D', secondaryColor: '#D4AF37' },
  { id: 'LSG', name: 'Lucknow Super Giants', color: '#A72056', shortName: 'LSG', primaryColor: '#A72056', secondaryColor: '#00B4A6' },
  { id: 'MI', name: 'Mumbai Indians', color: '#004BA0', shortName: 'MI', primaryColor: '#004BA0', secondaryColor: '#D1AB3E' },
  { id: 'PBKS', name: 'Punjab Kings', color: '#ED1B24', shortName: 'PBKS', primaryColor: '#ED1B24', secondaryColor: '#FFD700' },
  { id: 'RR', name: 'Rajasthan Royals', color: '#254AA5', shortName: 'RR', primaryColor: '#254AA5', secondaryColor: '#FFD700' },
  { id: 'RCB', name: 'Royal Challengers Bangalore', color: '#EC1C24', shortName: 'RCB', primaryColor: '#EC1C24', secondaryColor: '#000000' },
  { id: 'SRH', name: 'Sunrisers Hyderabad', color: '#FF822A', shortName: 'SRH', primaryColor: '#FF822A', secondaryColor: '#000000' }
];

export default function AuctionView({ australiaPlayers, newZealandPlayers, indiaPlayers = [] }) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [auctionStatus, setAuctionStatus] = useState('live'); // live | paused | completed
  const [timeRemaining, setTimeRemaining] = useState(30); // seconds
  const [currentBid, setCurrentBid] = useState(null);
  const [bidAmount, setBidAmount] = useState('');
  // Initialize from localStorage
  const [soldPlayers, setSoldPlayers] = useState(() => {
    const saved = localStorage.getItem('auctionSoldPlayers');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        console.log('Loading sold players from localStorage:', parsed);
        // Ensure team objects are properly restored
        const restored = parsed.map(sp => {
          let team = null;
          if (sp.team) {
            // If team is stored as object with id, find it
            if (typeof sp.team === 'object' && sp.team.id) {
              team = IPL_TEAMS.find(t => t.id === sp.team.id) || sp.team;
            } else if (typeof sp.team === 'string') {
              // If team is stored as string ID
              team = IPL_TEAMS.find(t => t.id === sp.team) || null;
            }
          }
          return {
            ...sp,
            team: team
          };
        });
        console.log('Restored sold players:', restored);
        return restored;
      } catch (e) {
        console.error('Error loading sold players:', e);
        return [];
      }
    }
    return [];
  });
  const [unsoldPlayers, setUnsoldPlayers] = useState(() => {
    const saved = localStorage.getItem('auctionUnsoldPlayers');
    return saved ? JSON.parse(saved) : [];
  });
  const [bidHistory, setBidHistory] = useState([]);
  const [filter, setFilter] = useState('all'); // all | sold | unsold | available
  const [selectedTeam, setSelectedTeam] = useState(null); // null = all teams, or team ID for detail view
  const [viewMode, setViewMode] = useState('auction'); // 'auction' | 'teamDetail'
  const [playerTeams, setPlayerTeams] = useState({}); // Map playerId to IPL team

  // Combine all players
  const allPlayers = useMemo(() => {
    return [
      ...australiaPlayers.map((p) => ({ ...p, originalTeam: 'AUS', originalTeamName: 'Australia' })),
      ...newZealandPlayers.map((p) => ({ ...p, originalTeam: 'NZ', originalTeamName: 'New Zealand' })),
      ...indiaPlayers.map((p) => ({ ...p, originalTeam: 'IND', originalTeamName: 'India' }))
    ];
  }, [australiaPlayers, newZealandPlayers, indiaPlayers]);

  // Add sample sold players for testing on first load
  useEffect(() => {
    const hasSampleData = localStorage.getItem('auctionSampleDataAdded');
    const existingSold = localStorage.getItem('auctionSoldPlayers');
    
    // Only add sample data if there's no existing data and no sample data flag
    if (!hasSampleData && !existingSold && allPlayers.length > 0) {
      // Add sample players to CSK and MI for demonstration
      const samplePlayers = [];
      
      // Add first player to CSK
      if (allPlayers[0]) {
        samplePlayers.push({
          playerId: `${allPlayers[0].originalTeam}-${allPlayers[0].profile.name}`,
          player: allPlayers[0],
          soldPrice: 75,
          team: {
            id: 'CSK',
            name: 'Chennai Super Kings',
            shortName: 'CSK',
            color: '#FFFF00',
            primaryColor: '#FFD700',
            secondaryColor: '#000080'
          },
          bidHistory: [],
          timestamp: new Date().toISOString()
        });
      }
      
      // Add second player to MI
      if (allPlayers[1]) {
        samplePlayers.push({
          playerId: `${allPlayers[1].originalTeam}-${allPlayers[1].profile.name}`,
          player: allPlayers[1],
          soldPrice: 60,
          team: {
            id: 'MI',
            name: 'Mumbai Indians',
            shortName: 'MI',
            color: '#004BA0',
            primaryColor: '#004BA0',
            secondaryColor: '#D1AB3E'
          },
          bidHistory: [],
          timestamp: new Date().toISOString()
        });
      }
      
      if (samplePlayers.length > 0) {
        console.log('Adding sample players for testing:', samplePlayers);
        setSoldPlayers(samplePlayers);
        localStorage.setItem('auctionSoldPlayers', JSON.stringify(samplePlayers));
        localStorage.setItem('auctionSampleDataAdded', 'true');
      }
    }
  }, [allPlayers.length]); // Only run once when players are loaded

  // Calculate base price for auction
  const calculateBasePrice = (player) => {
    const profile = player.profile;
    const roleLower = (profile.role || '').toLowerCase();
    const isBowler = profile.bowling?.wickets > 0 && (roleLower.includes('bowler') || profile.bowling.wickets > (profile.batting?.runs || 0) / 10);

    let basePrice = 50; // Base in lakhs (₹50 lakhs)
    
    if (isBowler) {
      const wicketsScore = Math.min((profile.bowling?.wickets || 0) / 10, 5);
      const econScore = Math.max(0, (7 - (profile.bowling?.economy || 7)) * 5);
      basePrice += (wicketsScore + econScore) * 20;
    } else {
      const runsScore = Math.min((profile.batting?.runs || 0) / 500, 5);
      const srScore = Math.min((profile.batting?.strikeRate || 80) / 20, 5);
      basePrice += (runsScore + srScore) * 20;
    }

    // Add premium for centuries/achievements
    const centuries = profile.batting?.centuries || 0;
    basePrice += centuries * 10;

    return Math.max(20, Math.min(200, Math.round(basePrice / 5) * 5)); // ₹20L - ₹200L in steps of 5
  };

  // Initialize players with base prices and auction data
  const playersWithAuctionData = useMemo(() => {
    return allPlayers.map(player => {
      const basePrice = calculateBasePrice(player);
      const playerId = `${player.originalTeam}-${player.profile.name}`;
      const isSold = soldPlayers.some(sp => sp.playerId === playerId);
      const isUnsold = unsoldPlayers.includes(playerId);
      
      return {
        ...player,
        playerId,
        basePrice,
        currentBid: currentBid?.playerId === playerId ? currentBid.amount : basePrice,
        isSold,
        isUnsold,
        status: isSold ? 'sold' : isUnsold ? 'unsold' : selectedPlayer?.playerId === playerId ? 'onBlock' : 'available'
      };
    });
  }, [allPlayers, soldPlayers, unsoldPlayers, currentBid, selectedPlayer]);

  // Filter players
  const filteredPlayers = useMemo(() => {
    return playersWithAuctionData.filter(player => {
      // Status filter
      if (filter === 'sold') {
        if (!player.isSold) return false;
      } else if (filter === 'unsold') {
        if (!player.isUnsold) return false;
      } else if (filter === 'available') {
        if (player.isSold || player.isUnsold) return false;
      }
      
      // Team filter
      if (selectedTeam && player.iplTeam?.id !== selectedTeam) return false;
      
      return true;
    });
  }, [playersWithAuctionData, filter, selectedTeam]);

  // Timer countdown
  useEffect(() => {
    if (auctionStatus === 'live' && selectedPlayer && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && selectedPlayer) {
      // Time's up - mark as unsold if no bid
      if (!currentBid || currentBid.playerId !== selectedPlayer.playerId) {
        handleUnsold();
      }
    }
  }, [timeRemaining, auctionStatus, selectedPlayer, currentBid]);

  // Handle placing a bid
  const handleBid = () => {
    if (!selectedPlayer || !bidAmount) return;
    
    const amount = parseFloat(bidAmount);
    if (isNaN(amount) || amount <= (currentBid?.amount || selectedPlayer.basePrice)) {
      alert('Bid must be higher than current bid!');
      return;
    }

    const newBid = {
      playerId: selectedPlayer.playerId,
      playerName: selectedPlayer.profile.name,
      amount: amount,
      timestamp: new Date().toISOString()
    };

    setCurrentBid(newBid);
    setBidHistory([...bidHistory, newBid]);
    setBidAmount('');
    setTimeRemaining(30); // Reset timer
  };

  // Handle selling player
  const handleSold = (teamId) => {
    if (!selectedPlayer) return;
    
    const soldPrice = currentBid?.amount || selectedPlayer.basePrice;
    const team = IPL_TEAMS.find(t => t.id === teamId);
    
    if (!team) {
      console.error('Team not found:', teamId);
      return;
    }
    
    const soldPlayerData = {
      playerId: selectedPlayer.playerId,
      player: {
        ...selectedPlayer,
        profile: selectedPlayer.profile,
        originalTeam: selectedPlayer.originalTeam,
        originalTeamName: selectedPlayer.originalTeamName
      },
      soldPrice: soldPrice,
      team: team,
      bidHistory: bidHistory.filter(b => b.playerId === selectedPlayer.playerId)
    };
    
    const updatedSoldPlayers = [...soldPlayers, soldPlayerData];
    setSoldPlayers(updatedSoldPlayers);
    
    // Save to localStorage
    localStorage.setItem('auctionSoldPlayers', JSON.stringify(updatedSoldPlayers));
    
    // Assign player to IPL team
    const updatedPlayerTeams = {
      ...playerTeams,
      [selectedPlayer.playerId]: team
    };
    setPlayerTeams(updatedPlayerTeams);
    localStorage.setItem('auctionPlayerTeams', JSON.stringify(updatedPlayerTeams));
    
    setCurrentBid(null);
    setSelectedPlayer(null);
    setBidHistory([]);
    setTimeRemaining(30);
    
    // Show success message
    alert(`${selectedPlayer.profile.name} sold to ${team.shortName} for ${formatPrice(soldPrice)}!`);
  };

  // Handle unsold player
  const handleUnsold = () => {
    if (!selectedPlayer) return;
    
    const updatedUnsold = [...unsoldPlayers, selectedPlayer.playerId];
    setUnsoldPlayers(updatedUnsold);
    localStorage.setItem('auctionUnsoldPlayers', JSON.stringify(updatedUnsold));
    
    setCurrentBid(null);
    setSelectedPlayer(null);
    setBidHistory([]);
    setTimeRemaining(30);
  };

  // Start auction for a player
  const startAuction = (player) => {
    if (player.isSold || player.isUnsold) return;
    setSelectedPlayer(player);
    setCurrentBid(null);
    setBidHistory([]);
    setTimeRemaining(30);
    setAuctionStatus('live');
    setBidAmount('');
  };

  // Format price in lakhs
  const formatPrice = (amount) => {
    return `₹${amount}L`;
  };

  // Get selected team details
  const selectedTeamData = selectedTeam ? IPL_TEAMS.find(t => t.id === selectedTeam) : null;
  const selectedTeamPlayers = useMemo(() => {
    if (!selectedTeamData || !selectedTeam) return [];
    
    console.log('Calculating selectedTeamPlayers for team:', selectedTeam);
    console.log('Total sold players:', soldPlayers.length);
    console.log('Sold players with teams:', soldPlayers.map(sp => ({
      playerId: sp.playerId,
      teamId: sp.team?.id,
      teamName: sp.team?.shortName,
      team: sp.team
    })));
    
    const filtered = soldPlayers.filter(sp => {
      const match = sp.team?.id === selectedTeam;
      console.log(`Checking player ${sp.playerId}: team.id=${sp.team?.id}, selectedTeam=${selectedTeam}, match=${match}`);
      return match;
    });
    
    console.log('Filtered players for team:', filtered.length);
    
    const mapped = filtered.map(sp => {
      // Try to find player from allPlayers first
      let player = allPlayers.find(p => `${p.originalTeam}-${p.profile.name}` === sp.playerId);
      
      // If not found, use the player data stored in soldPlayers
      if (!player && sp.player) {
        player = sp.player;
      }
      
      // If still not found, try to reconstruct from playerId
      if (!player) {
        const [team, ...nameParts] = sp.playerId.split('-');
        const playerName = nameParts.join('-');
        player = allPlayers.find(p => 
          p.profile.name === playerName && 
          (p.originalTeam === team || p.originalTeam === team.substring(0, 2))
        );
      }
      
      if (!player) {
        console.warn('Could not find player for:', sp.playerId);
        return null;
      }
      
      return { 
        ...player, 
        soldPrice: sp.soldPrice, 
        team: sp.team,
        playerId: sp.playerId
      };
    }).filter(Boolean);
    
    console.log('Final mapped players:', mapped.length);
    return mapped;
  }, [selectedTeamData, soldPlayers, allPlayers, selectedTeam]);

  // Team Detail View
  if (viewMode === 'teamDetail' && selectedTeamData) {
    console.log('Rendering team detail view for:', selectedTeamData.shortName);
    console.log('Selected team players:', selectedTeamPlayers);
    console.log('Sold players:', soldPlayers);
    console.log('Selected team:', selectedTeam);
    
    return (
      <div style={{ padding: '20px', maxWidth: '1800px', margin: '0 auto', minHeight: '100vh' }}>
        {/* Team Header */}
        <div style={{
          background: `linear-gradient(135deg, ${selectedTeamData.primaryColor}20 0%, ${selectedTeamData.secondaryColor || selectedTeamData.color}10 100%)`,
          padding: '30px',
          borderRadius: '20px',
          border: `2px solid ${selectedTeamData.primaryColor}40`,
          marginBottom: '30px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <button
            onClick={() => {
              setViewMode('auction');
              setSelectedTeam(null);
            }}
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              padding: '10px 20px',
              borderRadius: '10px',
              border: '2px solid #64748b',
              background: '#ffffff',
              color: '#64748b',
              fontSize: '0.9em',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#64748b';
              e.target.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#ffffff';
              e.target.style.color = '#64748b';
            }}
          >
            ← Back to Auction
          </button>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <div style={{
              fontSize: '3.5em',
              fontWeight: 'bold',
              color: selectedTeamData.primaryColor,
              marginBottom: '10px',
              letterSpacing: '2px'
            }}>
              {selectedTeamData.shortName}
            </div>
            <div style={{
              fontSize: '1.5em',
              color: '#64748b',
              marginBottom: '30px',
              fontWeight: '500'
            }}>
              {selectedTeamData.name}
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '40px',
              flexWrap: 'wrap',
              marginTop: '30px'
            }}>
              <div style={{
                padding: '20px',
                background: '#ffffff',
                borderRadius: '12px',
                minWidth: '150px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{
                  fontSize: '0.85em',
                  color: '#64748b',
                  marginBottom: '8px'
                }}>
                  Players Bought
                </div>
                <div style={{
                  fontSize: '2.5em',
                  fontWeight: 'bold',
                  color: selectedTeamData.primaryColor
                }}>
                  {selectedTeamPlayers.length}
                </div>
              </div>
              <div style={{
                padding: '20px',
                background: '#ffffff',
                borderRadius: '12px',
                minWidth: '150px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{
                  fontSize: '0.85em',
                  color: '#64748b',
                  marginBottom: '8px'
                }}>
                  Total Spent
                </div>
                <div style={{
                  fontSize: '2.5em',
                  fontWeight: 'bold',
                  color: selectedTeamData.primaryColor
                }}>
                  {formatPrice(selectedTeamPlayers.reduce((sum, p) => sum + (p.soldPrice || 0), 0))}
                </div>
              </div>
              <div style={{
                padding: '20px',
                background: '#ffffff',
                borderRadius: '12px',
                minWidth: '150px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{
                  fontSize: '0.85em',
                  color: '#64748b',
                  marginBottom: '8px'
                }}>
                  Average Price
                </div>
                <div style={{
                  fontSize: '2.5em',
                  fontWeight: 'bold',
                  color: selectedTeamData.primaryColor
                }}>
                  {selectedTeamPlayers.length > 0
                    ? formatPrice(Math.round(selectedTeamPlayers.reduce((sum, p) => sum + (p.soldPrice || 0), 0) / selectedTeamPlayers.length))
                    : formatPrice(0)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Players List */}
        <div>
          <h2 style={{
            fontSize: '1.8em',
            fontWeight: 'bold',
            color: '#1e293b',
            marginBottom: '20px'
          }}>
            Squad ({selectedTeamPlayers.length} {selectedTeamPlayers.length === 1 ? 'player' : 'players'})
          </h2>
          
          {selectedTeamPlayers.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px'
            }}>
              {selectedTeamPlayers.map((player) => {
                const profile = player.profile;
                return (
                  <div
                    key={player.playerId}
                    style={{
                      background: '#ffffff',
                      borderRadius: '16px',
                      border: `2px solid ${selectedTeamData.primaryColor}40`,
                      padding: '20px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = selectedTeamData.primaryColor;
                      e.currentTarget.style.boxShadow = `0 8px 25px ${selectedTeamData.primaryColor}30`;
                      e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${selectedTeamData.primaryColor}40`;
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {/* Team Color Bar */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: `linear-gradient(90deg, ${selectedTeamData.primaryColor} 0%, ${selectedTeamData.secondaryColor || selectedTeamData.color} 100%)`
                    }} />

                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '15px'
                    }}>
                      <PlayerAvatar
                        playerName={profile.name}
                        team={player.originalTeam}
                        size={90}
                      />
                      <div style={{ textAlign: 'center', width: '100%' }}>
                        <h3 style={{
                          fontSize: '1.3em',
                          fontWeight: 'bold',
                          color: '#1e293b',
                          marginBottom: '5px'
                        }}>
                          {profile.name}
                        </h3>
                        <div style={{
                          fontSize: '0.85em',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          marginBottom: '5px',
                          fontWeight: '500'
                        }}>
                          {profile.role.split(',')[0]}
                        </div>
                        <div style={{
                          fontSize: '0.8em',
                          color: '#94a3b8',
                          marginBottom: '15px'
                        }}>
                          {player.originalTeamName}
                        </div>

                        {/* Sold Price */}
                        <div style={{
                          padding: '15px',
                          background: `linear-gradient(135deg, ${selectedTeamData.primaryColor}15 0%, ${selectedTeamData.primaryColor}08 100%)`,
                          borderRadius: '12px',
                          border: `1px solid ${selectedTeamData.primaryColor}40`,
                          marginBottom: '15px'
                        }}>
                          <div style={{
                            fontSize: '0.75em',
                            color: '#64748b',
                            marginBottom: '5px'
                          }}>
                            Bought For
                          </div>
                          <div style={{
                            fontSize: '2em',
                            fontWeight: 'bold',
                            color: selectedTeamData.primaryColor
                          }}>
                            {formatPrice(player.soldPrice || 0)}
                          </div>
                        </div>

                        {/* Stats */}
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '10px',
                          fontSize: '0.85em'
                        }}>
                          <div style={{
                            padding: '10px',
                            background: 'rgba(16, 185, 129, 0.1)',
                            borderRadius: '8px',
                            textAlign: 'center'
                          }}>
                            <div style={{ color: '#64748b', fontSize: '0.75em', marginBottom: '3px' }}>Runs</div>
                            <div style={{ fontWeight: 'bold', color: '#10b981' }}>
                              {profile.batting?.runs || 0}
                            </div>
                          </div>
                          <div style={{
                            padding: '10px',
                            background: 'rgba(239, 68, 68, 0.1)',
                            borderRadius: '8px',
                            textAlign: 'center'
                          }}>
                            <div style={{ color: '#64748b', fontSize: '0.75em', marginBottom: '3px' }}>Wickets</div>
                            <div style={{ fontWeight: 'bold', color: '#ef4444' }}>
                              {profile.bowling?.wickets || 0}
                            </div>
                          </div>
                          <div style={{
                            padding: '10px',
                            background: 'rgba(139, 92, 246, 0.1)',
                            borderRadius: '8px',
                            textAlign: 'center'
                          }}>
                            <div style={{ color: '#64748b', fontSize: '0.75em', marginBottom: '3px' }}>Avg</div>
                            <div style={{ fontWeight: 'bold', color: '#8b5cf6' }}>
                              {profile.batting?.average?.toFixed(1) || '—'}
                            </div>
                          </div>
                          <div style={{
                            padding: '10px',
                            background: 'rgba(251, 191, 36, 0.1)',
                            borderRadius: '8px',
                            textAlign: 'center'
                          }}>
                            <div style={{ color: '#64748b', fontSize: '0.75em', marginBottom: '3px' }}>SR</div>
                            <div style={{ fontWeight: 'bold', color: '#fbbf24' }}>
                              {profile.batting?.strikeRate?.toFixed(0) || '—'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{
                fontSize: '3em',
                marginBottom: '20px'
              }}>
                🏏
              </div>
              <div style={{
                fontSize: '1.5em',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '10px'
              }}>
                No Players Yet
              </div>
              <div style={{
                fontSize: '1em',
                color: '#64748b'
              }}>
                This team hasn't bought any players in the auction yet.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1800px', margin: '0 auto', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '30px',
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
          🏆 IPL 2026 Auction
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1em' }}>
          Bid on your favorite players and build your dream team
        </p>
      </div>

      {/* IPL Teams Display - ESPNcricinfo Style */}
      <div style={{
        background: '#ffffff',
        padding: '25px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        marginBottom: '30px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <h3 style={{
            fontSize: '1.5em',
            fontWeight: 'bold',
            color: '#1e293b',
            margin: 0
          }}>
            Teams
          </h3>
          <button
            onClick={() => setSelectedTeam(null)}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: selectedTeam === null ? '2px solid #8b5cf6' : '1px solid #e2e8f0',
              background: selectedTeam === null
                ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                : '#f8fafc',
              color: selectedTeam === null ? '#fff' : '#1e293b',
              fontSize: '0.9em',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            All Teams ({soldPlayers.length})
          </button>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px'
        }}>
          {IPL_TEAMS.map(team => {
            const teamPlayers = soldPlayers.filter(sp => sp.team?.id === team.id);
            const totalSpent = teamPlayers.reduce((sum, sp) => sum + (sp.soldPrice || 0), 0);
            return (
              <div
                key={team.id}
                onClick={() => {
                  setSelectedTeam(team.id);
                  setViewMode('teamDetail');
                }}
                style={{
                  padding: '20px',
                  borderRadius: '12px',
                  border: selectedTeam === team.id ? `3px solid ${team.primaryColor}` : `2px solid ${team.color}40`,
                  background: selectedTeam === team.id
                    ? `linear-gradient(135deg, ${team.primaryColor}15 0%, ${team.primaryColor}08 100%)`
                    : '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  if (selectedTeam !== team.id) {
                    e.currentTarget.style.borderColor = `${team.primaryColor}80`;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 6px 20px ${team.primaryColor}30`;
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedTeam !== team.id) {
                    e.currentTarget.style.borderColor = `${team.color}40`;
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                {/* Team Color Bar */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: `linear-gradient(90deg, ${team.primaryColor} 0%, ${team.secondaryColor || team.color} 100%)`
                }} />
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '1.5em',
                    fontWeight: 'bold',
                    color: team.primaryColor,
                    marginBottom: '8px',
                    letterSpacing: '1px'
                  }}>
                    {team.shortName}
                  </div>
                  <div style={{
                    fontSize: '0.85em',
                    color: '#64748b',
                    marginBottom: '12px',
                    fontWeight: '500'
                  }}>
                    {team.name}
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    gap: '10px',
                    marginTop: '15px',
                    paddingTop: '15px',
                    borderTop: '1px solid #f1f5f9'
                  }}>
                    <div>
                      <div style={{
                        fontSize: '0.75em',
                        color: '#64748b',
                        marginBottom: '3px'
                      }}>
                        Players
                      </div>
                      <div style={{
                        fontSize: '1.2em',
                        fontWeight: 'bold',
                        color: '#1e293b'
                      }}>
                        {teamPlayers.length}
                      </div>
                    </div>
                    <div>
                      <div style={{
                        fontSize: '0.75em',
                        color: '#64748b',
                        marginBottom: '3px'
                      }}>
                        Spent
                      </div>
                      <div style={{
                        fontSize: '1.2em',
                        fontWeight: 'bold',
                        color: team.primaryColor
                      }}>
                        {formatPrice(totalSpent)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '25px',
        marginBottom: '30px'
      }}>
        {/* Left: Player List */}
        <div>
          {/* Filters */}
          <div style={{
            background: '#ffffff',
            padding: '20px',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
            marginBottom: '20px',
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => setFilter('all')}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: filter === 'all' ? 'none' : '1px solid #e2e8f0',
                background: filter === 'all'
                  ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                  : '#f8fafc',
                color: filter === 'all' ? '#fff' : '#1e293b',
                fontSize: '0.9em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              All Players
            </button>
            <button
              onClick={() => setFilter('available')}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: filter === 'available' ? 'none' : '1px solid #e2e8f0',
                background: filter === 'available'
                  ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                  : '#f8fafc',
                color: filter === 'available' ? '#fff' : '#1e293b',
                fontSize: '0.9em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Available
            </button>
            <button
              onClick={() => setFilter('sold')}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: filter === 'sold' ? 'none' : '1px solid #e2e8f0',
                background: filter === 'sold'
                  ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                  : '#f8fafc',
                color: filter === 'sold' ? '#1e293b' : '#1e293b',
                fontSize: '0.9em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Sold ({soldPlayers.length})
            </button>
            <button
              onClick={() => setFilter('unsold')}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: filter === 'unsold' ? 'none' : '1px solid #e2e8f0',
                background: filter === 'unsold'
                  ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                  : '#f8fafc',
                color: filter === 'unsold' ? '#fff' : '#1e293b',
                fontSize: '0.9em',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Unsold ({unsoldPlayers.length})
            </button>
          </div>

          {/* Player Grid - ESPNcricinfo Style */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {filteredPlayers.map((player) => {
              const profile = player.profile;
              const isOnBlock = selectedPlayer?.playerId === player.playerId;

              return (
                <div
                  key={player.playerId}
                  onClick={() => !player.isSold && !player.isUnsold && startAuction(player)}
                  style={{
                    background: isOnBlock
                      ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(251, 191, 36, 0.1) 100%)'
                      : player.isSold
                      ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)'
                      : player.isUnsold
                      ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)'
                      : '#ffffff',
                    borderRadius: '16px',
                    border: isOnBlock
                      ? '3px solid #fbbf24'
                      : player.isSold
                      ? '2px solid #10b981'
                      : player.isUnsold
                      ? '2px solid #ef4444'
                      : '1px solid #e2e8f0',
                    padding: '20px',
                    boxShadow: isOnBlock
                      ? '0 8px 25px rgba(251, 191, 36, 0.3)'
                      : '0 4px 12px rgba(0, 0, 0, 0.08)',
                    cursor: player.isSold || player.isUnsold ? 'default' : 'pointer',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    if (!player.isSold && !player.isUnsold) {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!player.isSold && !player.isUnsold) {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = isOnBlock
                        ? '0 8px 25px rgba(251, 191, 36, 0.3)'
                        : '0 4px 12px rgba(0, 0, 0, 0.08)';
                    }
                  }}
                >
                  {/* Status Badge */}
                  {isOnBlock && (
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      padding: '4px 12px',
                      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                      color: '#1e293b',
                      borderRadius: '12px',
                      fontSize: '0.75em',
                      fontWeight: 'bold'
                    }}>
                      ON BLOCK
                    </div>
                  )}
                  {player.isSold && (
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      padding: '4px 12px',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: '#fff',
                      borderRadius: '12px',
                      fontSize: '0.75em',
                      fontWeight: 'bold'
                    }}>
                      SOLD
                    </div>
                  )}
                  {player.isUnsold && (
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      padding: '4px 12px',
                      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                      color: '#fff',
                      borderRadius: '12px',
                      fontSize: '0.75em',
                      fontWeight: 'bold'
                    }}>
                      UNSOLD
                    </div>
                  )}

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <PlayerAvatar
                      playerName={profile.name}
                      team={player.originalTeam}
                      size={80}
                    />
                    <div style={{ textAlign: 'center', width: '100%' }}>
                      <h3 style={{
                        fontSize: '1.1em',
                        fontWeight: 'bold',
                        color: '#1e293b',
                        marginBottom: '5px'
                      }}>
                        {profile.name}
                      </h3>
                      <div style={{
                        fontSize: '0.8em',
                        color: '#64748b',
                        textTransform: 'uppercase',
                        marginBottom: '5px'
                      }}>
                        {profile.role.split(',')[0]}
                      </div>
                      <div style={{
                        fontSize: '0.75em',
                        color: '#94a3b8'
                      }}>
                        {player.teamName}
                      </div>
                    </div>

                    {/* Price Display */}
                    <div style={{
                      width: '100%',
                      padding: '12px',
                      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                      borderRadius: '10px',
                      textAlign: 'center'
                    }}>
                      <div style={{
                        fontSize: '0.75em',
                        color: '#64748b',
                        marginBottom: '5px'
                      }}>
                        {player.isSold ? 'Sold For' : player.isUnsold ? 'Base Price' : 'Base Price'}
                      </div>
                      <div style={{
                        fontSize: '1.5em',
                        fontWeight: 'bold',
                        color: player.isSold ? '#10b981' : player.isUnsold ? '#ef4444' : '#8b5cf6'
                      }}>
                        {player.isSold
                          ? formatPrice(soldPlayers.find(sp => sp.playerId === player.playerId)?.soldPrice || player.basePrice)
                          : formatPrice(player.basePrice)}
                      </div>
                      {player.isSold && player.iplTeam && (
                        <div style={{
                          marginTop: '8px',
                          padding: '6px 12px',
                          background: `linear-gradient(135deg, ${player.iplTeam.primaryColor}20 0%, ${player.iplTeam.primaryColor}10 100%)`,
                          borderRadius: '8px',
                          border: `1px solid ${player.iplTeam.primaryColor}40`
                        }}>
                          <div style={{
                            fontSize: '0.7em',
                            color: '#64748b',
                            marginBottom: '2px'
                          }}>
                            Sold to
                          </div>
                          <div style={{
                            fontSize: '0.85em',
                            color: player.iplTeam.primaryColor,
                            fontWeight: 'bold'
                          }}>
                            {player.iplTeam.shortName}
                          </div>
                        </div>
                      )}
                      {!player.isSold && !player.isUnsold && (
                        <div style={{
                          fontSize: '0.7em',
                          color: '#94a3b8',
                          marginTop: '5px'
                        }}>
                          Click to bid
                        </div>
                      )}
                    </div>

                    {/* Quick Stats */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '8px',
                      width: '100%',
                      fontSize: '0.8em'
                    }}>
                      <div style={{
                        padding: '8px',
                        background: 'rgba(16, 185, 129, 0.1)',
                        borderRadius: '8px',
                        textAlign: 'center'
                      }}>
                        <div style={{ color: '#64748b', fontSize: '0.7em' }}>Runs</div>
                        <div style={{ fontWeight: 'bold', color: '#10b981' }}>
                          {profile.batting?.runs || 0}
                        </div>
                      </div>
                      <div style={{
                        padding: '8px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        borderRadius: '8px',
                        textAlign: 'center'
                      }}>
                        <div style={{ color: '#64748b', fontSize: '0.7em' }}>Wickets</div>
                        <div style={{ fontWeight: 'bold', color: '#ef4444' }}>
                          {profile.bowling?.wickets || 0}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Auction Panel */}
        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          padding: '25px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
          position: 'sticky',
          top: '90px',
          alignSelf: 'flex-start',
          maxHeight: 'calc(100vh - 110px)',
          overflowY: 'auto'
        }}>
          {selectedPlayer ? (
            <>
              {/* Current Player on Block */}
              <div style={{
                textAlign: 'center',
                marginBottom: '25px',
                padding: '20px',
                background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(251, 191, 36, 0.1) 100%)',
                borderRadius: '16px',
                border: '2px solid #fbbf24'
              }}>
                <div style={{
                  fontSize: '0.85em',
                  color: '#92400e',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  Player on Block
                </div>
                <PlayerAvatar
                  playerName={selectedPlayer.profile.name}
                  team={selectedPlayer.originalTeam}
                  size={100}
                />
                <h2 style={{
                  fontSize: '1.8em',
                  fontWeight: 'bold',
                  color: '#1e293b',
                  marginTop: '15px',
                  marginBottom: '5px'
                }}>
                  {selectedPlayer.profile.name}
                </h2>
                <div style={{
                  fontSize: '0.9em',
                  color: '#64748b',
                  marginBottom: '15px'
                }}>
                  {selectedPlayer.profile.role} • {selectedPlayer.originalTeamName}
                </div>

                {/* Timer */}
                <div style={{
                  padding: '15px',
                  background: '#ffffff',
                  borderRadius: '12px',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    fontSize: '0.85em',
                    color: '#64748b',
                    marginBottom: '5px'
                  }}>
                    Time Remaining
                  </div>
                  <div style={{
                    fontSize: '2.5em',
                    fontWeight: 'bold',
                    color: timeRemaining <= 10 ? '#ef4444' : '#8b5cf6'
                  }}>
                    {timeRemaining}s
                  </div>
                </div>

                {/* Current Bid */}
                <div style={{
                  padding: '15px',
                  background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderRadius: '12px',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    fontSize: '0.85em',
                    color: '#64748b',
                    marginBottom: '5px'
                  }}>
                    {currentBid ? 'Current Bid' : 'Base Price'}
                  </div>
                  <div style={{
                    fontSize: '2em',
                    fontWeight: 'bold',
                    color: '#8b5cf6'
                  }}>
                    {formatPrice(currentBid?.amount || selectedPlayer.basePrice)}
                  </div>
                </div>
              </div>

              {/* Bidding Section */}
              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                borderRadius: '16px',
                marginBottom: '20px'
              }}>
                <h3 style={{
                  fontSize: '1.2em',
                  fontWeight: 'bold',
                  color: '#1e293b',
                  marginBottom: '15px'
                }}>
                  Place Your Bid
                </h3>
                <div style={{
                  display: 'flex',
                  gap: '10px',
                  marginBottom: '15px'
                }}>
                  <input
                    type="number"
                    placeholder="Enter bid amount (Lakhs)"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '12px',
                      borderRadius: '10px',
                      border: '2px solid #e2e8f0',
                      fontSize: '1em',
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
                  <button
                    onClick={handleBid}
                    disabled={!bidAmount || auctionStatus !== 'live'}
                    style={{
                      padding: '12px 24px',
                      borderRadius: '10px',
                      border: 'none',
                      background: !bidAmount || auctionStatus !== 'live'
                        ? '#cbd5e1'
                        : 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                      color: '#fff',
                      fontSize: '1em',
                      fontWeight: 'bold',
                      cursor: !bidAmount || auctionStatus !== 'live' ? 'not-allowed' : 'pointer',
                      boxShadow: !bidAmount || auctionStatus !== 'live'
                        ? 'none'
                        : '0 4px 12px rgba(139, 92, 246, 0.4)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Bid
                  </button>
                </div>
                <div style={{
                  fontSize: '0.85em',
                  color: '#64748b',
                  textAlign: 'center'
                }}>
                  Minimum bid: {formatPrice((currentBid?.amount || selectedPlayer.basePrice) + 5)}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{
                marginBottom: '20px'
              }}>
                <div style={{
                  fontSize: '0.9em',
                  fontWeight: 'bold',
                  color: '#1e293b',
                  marginBottom: '10px'
                }}>
                  Sell to Team:
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '8px',
                  marginBottom: '10px'
                }}>
                  {IPL_TEAMS.map(team => (
                    <button
                      key={team.id}
                      onClick={() => handleSold(team.id)}
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        border: `2px solid ${team.primaryColor}`,
                        background: '#fff',
                        color: team.primaryColor,
                        fontSize: '0.85em',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = team.primaryColor;
                        e.target.style.color = '#fff';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = '#fff';
                        e.target.style.color = team.primaryColor;
                      }}
                    >
                      {team.shortName}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleUnsold}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '2px solid #ef4444',
                    background: '#fff',
                    color: '#ef4444',
                    fontSize: '1em',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    marginTop: '10px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#ef4444';
                    e.target.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#fff';
                    e.target.style.color = '#ef4444';
                  }}
                >
                  ❌ UNSOLD
                </button>
              </div>

              {/* Bid History */}
              {bidHistory.filter(b => b.playerId === selectedPlayer.playerId).length > 0 && (
                <div style={{
                  padding: '15px',
                  background: '#f8fafc',
                  borderRadius: '12px',
                  marginBottom: '20px'
                }}>
                  <h4 style={{
                    fontSize: '1em',
                    fontWeight: 'bold',
                    color: '#1e293b',
                    marginBottom: '10px'
                  }}>
                    Bid History
                  </h4>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    maxHeight: '200px',
                    overflowY: 'auto'
                  }}>
                    {bidHistory
                      .filter(b => b.playerId === selectedPlayer.playerId)
                      .reverse()
                      .map((bid, index) => (
                        <div
                          key={index}
                          style={{
                            padding: '10px',
                            background: '#ffffff',
                            borderRadius: '8px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.9em'
                          }}
                        >
                          <span style={{ color: '#64748b' }}>
                            {new Date(bid.timestamp).toLocaleTimeString()}
                          </span>
                          <span style={{
                            fontWeight: 'bold',
                            color: '#8b5cf6'
                          }}>
                            {formatPrice(bid.amount)}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Player Stats */}
              <div style={{
                padding: '15px',
                background: '#f8fafc',
                borderRadius: '12px'
              }}>
                <h4 style={{
                  fontSize: '1em',
                  fontWeight: 'bold',
                  color: '#1e293b',
                  marginBottom: '15px'
                }}>
                  Player Statistics
                </h4>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  fontSize: '0.85em'
                }}>
                  <div>
                    <div style={{ color: '#64748b' }}>Runs</div>
                    <div style={{ fontWeight: 'bold', color: '#10b981' }}>
                      {selectedPlayer.profile.batting?.runs || 0}
                    </div>
                  </div>
                  <div>
                    <div style={{ color: '#64748b' }}>Wickets</div>
                    <div style={{ fontWeight: 'bold', color: '#ef4444' }}>
                      {selectedPlayer.profile.bowling?.wickets || 0}
                    </div>
                  </div>
                  <div>
                    <div style={{ color: '#64748b' }}>Batting Avg</div>
                    <div style={{ fontWeight: 'bold', color: '#1e293b' }}>
                      {selectedPlayer.profile.batting?.average?.toFixed(1) || '—'}
                    </div>
                  </div>
                  <div>
                    <div style={{ color: '#64748b' }}>Strike Rate</div>
                    <div style={{ fontWeight: 'bold', color: '#1e293b' }}>
                      {selectedPlayer.profile.batting?.strikeRate?.toFixed(0) || '—'}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#64748b'
            }}>
              <div style={{
                fontSize: '3em',
                marginBottom: '15px'
              }}>
                🏏
              </div>
              <div style={{
                fontSize: '1.2em',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '10px'
              }}>
                No Player on Block
              </div>
              <div style={{
                fontSize: '0.9em'
              }}>
                Click on an available player to start bidding
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div style={{
        marginTop: '30px',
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
          Auction Summary
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px'
        }}>
          <div style={{
            padding: '15px',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
              Total Players
            </div>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#10b981' }}>
              {allPlayers.length}
            </div>
          </div>
          <div style={{
            padding: '15px',
            background: 'rgba(251, 191, 36, 0.1)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
              Sold
            </div>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#fbbf24' }}>
              {soldPlayers.length}
            </div>
          </div>
          <div style={{
            padding: '15px',
            background: 'rgba(239, 68, 68, 0.1)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
              Unsold
            </div>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ef4444' }}>
              {unsoldPlayers.length}
            </div>
          </div>
          <div style={{
            padding: '15px',
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '5px' }}>
              Total Spent
            </div>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8b5cf6' }}>
              {formatPrice(soldPlayers.reduce((sum, sp) => sum + (sp.soldPrice || 0), 0))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

