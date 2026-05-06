import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Compare({ australiaPlayers, newZealandPlayers, indiaPlayers = [] }) {
  // Calculate team totals
  const calculateTeamTotals = (players) => {
    return {
      totalRuns: players.reduce((sum, p) => sum + p.profile.batting.runs, 0),
      totalWickets: players.reduce((sum, p) => sum + p.profile.bowling.wickets, 0),
      avgStrikeRate: players.reduce((sum, p) => sum + p.profile.batting.strikeRate, 0) / players.length,
      avgEconomy: players.filter(p => p.profile.bowling.wickets > 0)
        .reduce((sum, p) => sum + p.profile.bowling.economy, 0) / 
        players.filter(p => p.profile.bowling.wickets > 0).length || 0,
      totalCareerRuns: players.reduce((sum, p) => {
        return sum + (p.profile.careerStats.test?.runs || 0) + 
                      (p.profile.careerStats.odi?.runs || 0) + 
                      (p.profile.careerStats.t20i?.runs || 0);
      }, 0),
      totalCareerWickets: players.reduce((sum, p) => {
        return sum + (p.profile.careerStats.test?.wickets || 0) + 
                      (p.profile.careerStats.odi?.wickets || 0) + 
                      (p.profile.careerStats.t20i?.wickets || 0);
      }, 0),
      playerCount: players.length
    };
  };

  const australiaTotals = calculateTeamTotals(australiaPlayers);
  const newZealandTotals = calculateTeamTotals(newZealandPlayers);
  const indiaTotals = calculateTeamTotals(indiaPlayers);

  // Prepare comparison data
  const teamComparison = [
    { 
      category: 'Match Runs', 
      Australia: australiaTotals.totalRuns, 
      'New Zealand': newZealandTotals.totalRuns,
      India: indiaTotals.totalRuns
    },
    { 
      category: 'Match Wickets', 
      Australia: australiaTotals.totalWickets, 
      'New Zealand': newZealandTotals.totalWickets,
      India: indiaTotals.totalWickets
    },
    { 
      category: 'Avg Strike Rate', 
      Australia: parseFloat(australiaTotals.avgStrikeRate.toFixed(1)), 
      'New Zealand': parseFloat(newZealandTotals.avgStrikeRate.toFixed(1)),
      India: parseFloat(indiaTotals.avgStrikeRate.toFixed(1))
    },
    { 
      category: 'Avg Economy', 
      Australia: parseFloat(australiaTotals.avgEconomy.toFixed(1)), 
      'New Zealand': parseFloat(newZealandTotals.avgEconomy.toFixed(1)),
      India: parseFloat(indiaTotals.avgEconomy.toFixed(1)) 
    }
  ];

  const careerComparison = [
    { 
      category: 'Career Runs', 
      Australia: australiaTotals.totalCareerRuns, 
      'New Zealand': newZealandTotals.totalCareerRuns 
    },
    { 
      category: 'Career Wickets', 
      Australia: australiaTotals.totalCareerWickets, 
      'New Zealand': newZealandTotals.totalCareerWickets 
    }
  ];

  // Individual player comparison data
  const australiaBattingData = australiaPlayers.map(p => ({
    name: p.profile.name.split(' ')[p.profile.name.split(' ').length - 1], // Last name
    runs: p.profile.batting.runs,
    strikeRate: p.profile.batting.strikeRate
  }));

  const newZealandBattingData = newZealandPlayers.map(p => ({
    name: p.profile.name.split(' ')[p.profile.name.split(' ').length - 1], // Last name
    runs: p.profile.batting.runs,
    strikeRate: p.profile.batting.strikeRate
  }));

  const australiaBowlingData = australiaPlayers
    .filter(p => p.profile.bowling.wickets > 0)
    .map(p => ({
      name: p.profile.name.split(' ')[p.profile.name.split(' ').length - 1],
      wickets: p.profile.bowling.wickets,
      economy: p.profile.bowling.economy
    }));

  const newZealandBowlingData = newZealandPlayers
    .filter(p => p.profile.bowling.wickets > 0)
    .map(p => ({
      name: p.profile.name.split(' ')[p.profile.name.split(' ').length - 1],
      wickets: p.profile.bowling.wickets,
      economy: p.profile.bowling.economy
    }));

  // Performance Analysis
  const getPerformanceAnalysis = () => {
    const analysis = [];
    
    // Batting Analysis
    if (australiaTotals.totalRuns > newZealandTotals.totalRuns) {
      analysis.push({
        category: "Batting",
        winner: "Australia",
        comment: `Australia dominates in batting with ${australiaTotals.totalRuns} total runs compared to New Zealand's ${newZealandTotals.totalRuns} runs. The Australian batsmen (${australiaPlayers.filter(p => p.profile.batting.runs > 50).map(p => p.profile.name).join(', ')}) have shown superior run-scoring ability.`
      });
    } else {
      analysis.push({
        category: "Batting",
        winner: "New Zealand",
        comment: `New Zealand shows strong batting with ${newZealandTotals.totalRuns} total runs compared to Australia's ${australiaTotals.totalRuns} runs.`
      });
    }

    // Bowling Analysis
    if (newZealandTotals.totalWickets > australiaTotals.totalWickets) {
      analysis.push({
        category: "Bowling",
        winner: "New Zealand",
        comment: `New Zealand excels in bowling with ${newZealandTotals.totalWickets} wickets compared to Australia's ${australiaTotals.totalWickets} wickets. The New Zealand bowlers (${newZealandPlayers.filter(p => p.profile.bowling.wickets > 0).map(p => p.profile.name).join(', ')}) have been more effective in taking wickets.`
      });
    } else {
      analysis.push({
        category: "Bowling",
        winner: "Australia",
        comment: `Australia shows strong bowling performance with ${australiaTotals.totalWickets} wickets.`
      });
    }

    // Strike Rate Analysis
    if (australiaTotals.avgStrikeRate > newZealandTotals.avgStrikeRate) {
      analysis.push({
        category: "Strike Rate",
        winner: "Australia",
        comment: `Australia has a higher average strike rate (${australiaTotals.avgStrikeRate.toFixed(1)}) indicating more aggressive and faster run-scoring compared to New Zealand (${newZealandTotals.avgStrikeRate.toFixed(1)}).`
      });
    } else {
      analysis.push({
        category: "Strike Rate",
        winner: "New Zealand",
        comment: `New Zealand maintains a competitive strike rate of ${newZealandTotals.avgStrikeRate.toFixed(1)}.`
      });
    }

    // Economy Rate Analysis
    if (newZealandTotals.avgEconomy > 0 && australiaTotals.avgEconomy > 0) {
      if (newZealandTotals.avgEconomy < australiaTotals.avgEconomy) {
        analysis.push({
          category: "Economy Rate",
          winner: "New Zealand",
          comment: `New Zealand bowlers have better economy (${newZealandTotals.avgEconomy.toFixed(1)}) meaning they concede fewer runs per over compared to Australia (${australiaTotals.avgEconomy.toFixed(1)}), showing better bowling control.`
        });
      } else {
        analysis.push({
          category: "Economy Rate",
          winner: "Australia",
          comment: `Australia maintains better economy rate of ${australiaTotals.avgEconomy.toFixed(1)}.`
        });
      }
    }

    // Overall Assessment
    const battingAdvantage = australiaTotals.totalRuns > newZealandTotals.totalRuns ? 1 : -1;
    const bowlingAdvantage = newZealandTotals.totalWickets > australiaTotals.totalWickets ? -1 : 1;
    const overallScore = battingAdvantage + bowlingAdvantage;

    if (overallScore > 0) {
      analysis.push({
        category: "Overall",
        winner: "Australia",
        comment: `Overall, Australia has a slight advantage with superior batting firepower (${australiaTotals.totalRuns} runs) and balanced team composition. However, New Zealand's bowling strength (${newZealandTotals.totalWickets} wickets) makes them competitive. The match outcome depends on pitch conditions and team strategy.`
      });
    } else {
      analysis.push({
        category: "Overall",
        winner: "New Zealand",
        comment: `Overall, New Zealand shows strong bowling capabilities (${newZealandTotals.totalWickets} wickets) which could be decisive. Australia's batting strength (${australiaTotals.totalRuns} runs) provides a good counterbalance. The match is well-balanced and could go either way.`
      });
    }

    return analysis;
  };

  const performanceAnalysis = getPerformanceAnalysis();

  return (
    <div style={{ padding: '20px', maxWidth: '1800px', margin: '0 auto', minHeight: '100vh' }}>
      {/* Header - Dream11 Style */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)',
        padding: '40px', 
        borderRadius: '20px', 
        marginBottom: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        backdropFilter: 'blur(10px)',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          color: '#fff', 
          marginBottom: '15px', 
          fontSize: '3em',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Team Comparison
        </h1>
        <p style={{ color: '#cbd5e1', fontSize: '1.3em' }}>
          Australia vs New Zealand - Comprehensive Performance Analysis
        </p>
      </div>

      {/* Team Rosters - Dream11 Style */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px', marginBottom: '40px' }}>
        {/* Australia Roster */}
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
          padding: '30px', 
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
          border: '2px solid rgba(251, 191, 36, 0.5)',
          backdropFilter: 'blur(10px)'
        }}>
          <h2 style={{ 
            color: '#fff', 
            marginBottom: '25px', 
            display: 'flex', 
            alignItems: 'center',
            fontSize: '1.8em',
            fontWeight: 'bold'
          }}>
            <span style={{ 
              width: '60px', 
              height: '40px', 
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
              borderRadius: '10px',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000',
              fontWeight: 'bold',
              boxShadow: '0 5px 15px rgba(251, 191, 36, 0.5)'
            }}>
              AUS
            </span>
            Australia Players ({australiaPlayers.length})
          </h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {australiaPlayers.map((player, index) => (
              <li key={index} style={{ 
                padding: '15px', 
                marginBottom: '12px', 
                background: 'rgba(15, 23, 42, 0.6)', 
                borderRadius: '10px',
                borderLeft: '4px solid #fbbf24',
                border: '1px solid rgba(251, 191, 36, 0.2)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(251, 191, 36, 0.1)';
                e.currentTarget.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.6)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              >
                <strong style={{ color: '#fff', fontSize: '1.1em' }}>{player.profile.name}</strong>
                <div style={{ fontSize: '0.9em', color: '#94a3b8', marginTop: '8px' }}>
                  {player.profile.role} | Runs: <span style={{ color: '#10b981', fontWeight: 'bold' }}>{player.profile.batting.runs}</span> | 
                  {player.profile.bowling.wickets > 0 && (
                    <span> Wickets: <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{player.profile.bowling.wickets}</span></span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* New Zealand Roster */}
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
          padding: '30px', 
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
          border: '2px solid rgba(139, 92, 246, 0.5)',
          backdropFilter: 'blur(10px)'
        }}>
          <h2 style={{ 
            color: '#fff', 
            marginBottom: '25px', 
            display: 'flex', 
            alignItems: 'center',
            fontSize: '1.8em',
            fontWeight: 'bold'
          }}>
            <span style={{ 
              width: '60px', 
              height: '40px', 
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '10px',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold',
              boxShadow: '0 5px 15px rgba(139, 92, 246, 0.5)',
              border: '2px solid rgba(139, 92, 246, 0.5)'
            }}>
              NZ
            </span>
            New Zealand Players ({newZealandPlayers.length})
          </h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {newZealandPlayers.map((player, index) => (
              <li key={index} style={{ 
                padding: '15px', 
                marginBottom: '12px', 
                background: 'rgba(15, 23, 42, 0.6)', 
                borderRadius: '10px',
                borderLeft: '4px solid #8b5cf6',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                e.currentTarget.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.6)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              >
                <strong style={{ color: '#fff', fontSize: '1.1em' }}>{player.profile.name}</strong>
                <div style={{ fontSize: '0.9em', color: '#94a3b8', marginTop: '8px' }}>
                  {player.profile.role} | Runs: <span style={{ color: '#10b981', fontWeight: 'bold' }}>{player.profile.batting.runs}</span> | 
                  {player.profile.bowling.wickets > 0 && (
                    <span> Wickets: <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{player.profile.bowling.wickets}</span></span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Match Performance Comparison - Dream11 Style */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
        padding: '30px', 
        borderRadius: '20px', 
        marginBottom: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#fff', 
          marginBottom: '25px', 
          borderBottom: '2px solid rgba(139, 92, 246, 0.5)', 
          paddingBottom: '15px',
          fontSize: '1.8em',
          fontWeight: 'bold'
        }}>
          Match Performance Comparison
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={teamComparison}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Australia" fill="#ffd700" />
            <Bar dataKey="New Zealand" fill="#000" />
            <Bar dataKey="India" fill="#FF6B35" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Career Statistics Comparison - Dream11 Style */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
        padding: '30px', 
        borderRadius: '20px', 
        marginBottom: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#fff', 
          marginBottom: '25px', 
          borderBottom: '2px solid rgba(16, 185, 129, 0.5)', 
          paddingBottom: '15px',
          fontSize: '1.8em',
          fontWeight: 'bold'
        }}>
          Career Statistics Comparison
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={careerComparison}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
                <Bar dataKey="Australia" fill="#fbbf24" />
                <Bar dataKey="New Zealand" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Individual Batting Performance - Dream11 Style */}
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
            padding: '30px', 
            borderRadius: '20px', 
            marginBottom: '30px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            backdropFilter: 'blur(10px)'
          }}>
            <h2 style={{ 
              color: '#fff', 
              marginBottom: '25px', 
              borderBottom: '2px solid rgba(16, 185, 129, 0.5)', 
              paddingBottom: '15px',
              fontSize: '1.8em',
              fontWeight: 'bold'
            }}>
              Individual Batting Performance
            </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px' }}>
              <div>
                <h3 style={{ color: '#fbbf24', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>Australia Batsmen</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={australiaBattingData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="runs" fill="#82ca9d" name="Runs" />
                <Bar dataKey="strikeRate" fill="#8884d8" name="Strike Rate" />
              </BarChart>
            </ResponsiveContainer>
          </div>
              <div>
                <h3 style={{ color: '#8b5cf6', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>New Zealand Batsmen</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={newZealandBattingData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="runs" fill="#82ca9d" name="Runs" />
                <Bar dataKey="strikeRate" fill="#8884d8" name="Strike Rate" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

          {/* Individual Bowling Performance - Dream11 Style */}
          {australiaBowlingData.length > 0 || newZealandBowlingData.length > 0 && (
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
              padding: '30px', 
              borderRadius: '20px', 
              marginBottom: '30px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              backdropFilter: 'blur(10px)'
            }}>
              <h2 style={{ 
                color: '#fff', 
                marginBottom: '25px', 
                borderBottom: '2px solid rgba(239, 68, 68, 0.5)', 
                paddingBottom: '15px',
                fontSize: '1.8em',
                fontWeight: 'bold'
              }}>
                Individual Bowling Performance
              </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px' }}>
            {australiaBowlingData.length > 0 && (
                  <div>
                    <h3 style={{ color: '#fbbf24', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>Australia Bowlers</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={australiaBowlingData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="wickets" fill="#ff6b6b" name="Wickets" />
                    <Bar dataKey="economy" fill="#9b59b6" name="Economy" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
            {newZealandBowlingData.length > 0 && (
                  <div>
                    <h3 style={{ color: '#8b5cf6', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>New Zealand Bowlers</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={newZealandBowlingData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="wickets" fill="#ff6b6b" name="Wickets" />
                    <Bar dataKey="economy" fill="#9b59b6" name="Economy" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}

          {/* Performance Analysis & Comments - Dream11 Style */}
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
            padding: '30px', 
            borderRadius: '20px', 
            marginBottom: '30px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            backdropFilter: 'blur(10px)'
          }}>
            <h2 style={{ 
              color: '#fff', 
              marginBottom: '25px', 
              borderBottom: '2px solid rgba(239, 68, 68, 0.5)', 
              paddingBottom: '15px',
              fontSize: '1.8em',
              fontWeight: 'bold'
            }}>
              Performance Analysis & Comments
            </h2>
            
            {performanceAnalysis.map((analysis, index) => (
              <div key={index} style={{ 
                marginBottom: '20px', 
                padding: '25px', 
                background: analysis.winner === 'Australia' 
                  ? 'rgba(251, 191, 36, 0.15)' 
                  : 'rgba(139, 92, 246, 0.15)',
                borderRadius: '15px',
                borderLeft: `5px solid ${analysis.winner === 'Australia' ? '#fbbf24' : '#8b5cf6'}`,
                border: `1px solid ${analysis.winner === 'Australia' ? 'rgba(251, 191, 36, 0.3)' : 'rgba(139, 92, 246, 0.3)'}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h3 style={{ color: '#fff', margin: 0, fontSize: '1.2em', fontWeight: 'bold' }}>{analysis.category} Analysis</h3>
                  <span style={{ 
                    padding: '8px 18px', 
                    background: analysis.winner === 'Australia' 
                      ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                      : 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                    color: analysis.winner === 'Australia' ? '#000' : '#fff',
                    borderRadius: '20px',
                    fontSize: '0.9em',
                    fontWeight: 'bold',
                    boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)'
                  }}>
                    {analysis.winner} Advantage
                  </span>
                </div>
                <p style={{ color: '#cbd5e1', lineHeight: '1.8', margin: 0, fontSize: '1em' }}>
                  {analysis.comment}
                </p>
          </div>
        ))}

            {/* Summary - Dream11 Style */}
            <div style={{ 
              marginTop: '30px', 
              padding: '25px', 
              background: 'rgba(16, 185, 129, 0.15)', 
              borderRadius: '15px',
              borderLeft: '5px solid #10b981',
              border: '1px solid rgba(16, 185, 129, 0.3)'
            }}>
              <h3 style={{ 
                color: '#10b981', 
                marginBottom: '20px',
                fontSize: '1.4em',
                fontWeight: 'bold'
              }}>📊 Summary & Key Insights</h3>
              <ul style={{ lineHeight: '1.8', color: '#cbd5e1', paddingLeft: '20px' }}>
            <li><strong>Team Composition:</strong> Australia has {australiaPlayers.length} players with a focus on batting, while New Zealand has {newZealandPlayers.length} players with stronger bowling depth.</li>
            <li><strong>Batting Strength:</strong> Australia leads with {australiaTotals.totalRuns} total match runs vs New Zealand's {newZealandTotals.totalRuns} runs, showing superior batting firepower.</li>
            <li><strong>Bowling Strength:</strong> New Zealand leads with {newZealandTotals.totalWickets} wickets vs Australia's {australiaTotals.totalWickets} wickets, demonstrating better wicket-taking ability.</li>
            <li><strong>Career Experience:</strong> Combined career statistics show Australia with {australiaTotals.totalCareerRuns.toLocaleString()} career runs and {australiaTotals.totalCareerWickets} wickets, while New Zealand has {newZealandTotals.totalCareerRuns.toLocaleString()} career runs and {newZealandTotals.totalCareerWickets} wickets.</li>
            <li><strong>Match Prediction:</strong> Based on the statistics, {performanceAnalysis[performanceAnalysis.length - 1].winner} appears to have a slight edge, but the match outcome will depend on pitch conditions, team strategy, and individual performances on the day.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
