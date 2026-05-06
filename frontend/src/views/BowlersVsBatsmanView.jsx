import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

// Bowlers vs Batsmen Analysis - Reverse perspective from BatsmanVsBowler
// Version: 1.0 - All property accesses are safe
export default function BowlersVsBatsman({ australiaPlayers = [], newZealandPlayers = [], indiaPlayers = [] }) {
  console.log('BowlersVsBatsman component loaded');
  
  // Early validation
  if (!Array.isArray(australiaPlayers) || !Array.isArray(newZealandPlayers)) {
    console.error('Invalid player data provided');
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Invalid Data</h2>
        <p>Player data is not in the correct format.</p>
      </div>
    );
  }

  // Safety check: ensure we have valid data
  if (!australiaPlayers || !newZealandPlayers) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Loading...</h2>
        <p>Please wait while we load the player data.</p>
      </div>
    );
  }

  // Extract bowlers from New Zealand (players with bowling focus)
  const newZealandBowlers = (newZealandPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.bowling && (
      (p.bowling.wickets > 0) || 
      (p.role && p.role.toLowerCase().includes('bowler')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.bowling?.wickets || 0) - (a?.bowling?.wickets || 0));

  // Extract bowlers from India
  const indiaBowlers = (indiaPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.bowling && (
      (p.bowling.wickets > 0) || 
      (p.role && p.role.toLowerCase().includes('bowler')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.bowling?.wickets || 0) - (a?.bowling?.wickets || 0));

  // Extract batsmen from Australia (players with batting focus)
  const australiaBatsmen = (australiaPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.batting && (
      (p.batting.runs > 50) || 
      (p.role && p.role.toLowerCase().includes('batsman')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.batting?.runs || 0) - (a?.batting?.runs || 0));

  // Extract batsmen from India
  const indiaBatsmen = (indiaPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.batting && (
      (p.batting.runs > 50) || 
      (p.role && p.role.toLowerCase().includes('batsman')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.batting?.runs || 0) - (a?.batting?.runs || 0));

  // Combine all bowlers and batsmen
  const allBowlers = [
    ...newZealandBowlers.map(b => ({ ...b, team: 'New Zealand' })),
    ...indiaBowlers.map(b => ({ ...b, team: 'India' }))
  ];

  const allBatsmen = [
    ...australiaBatsmen.map(b => ({ ...b, team: 'Australia' })),
    ...indiaBatsmen.map(b => ({ ...b, team: 'India' }))
  ];

  // Calculate matchup score from bowler's perspective
  const calculateMatchupScore = (bowler, batsman) => {
    // Safety checks
    if (!bowler || !batsman || !bowler.bowling || !batsman.batting) {
      return null;
    }

    const bowlerEconomy = bowler.bowling?.economy || 1;
    const batsmanStrikeRate = batsman.batting?.strikeRate || 0;
    const bowlerAvg = bowler.bowling?.average || 1;
    const batsmanAvg = batsman.batting?.average || 0;
    const bowlerWickets = bowler.bowling?.wickets || 0;
    const batsmanRuns = batsman.batting?.runs || 0;
    const bowlerOvers = bowler.bowling?.overs || 1;

    // Calculate bowler advantage (higher = better for bowler)
    const economyAdvantage = (20 - bowlerEconomy) / 10; // Lower economy is better
    const strikeRateDisadvantage = batsmanStrikeRate / 200; // Higher SR is bad for bowler
    const averageAdvantage = (50 - bowlerAvg) / 10; // Lower bowling avg is better
    const wicketRate = bowlerWickets / (bowlerOvers || 1);
    
    // Wicket-taking probability (0-100%)
    const wicketProbability = Math.min(100, Math.max(0, 
      (wicketRate * 10) * (1 / (batsmanAvg || 1)) * 50
    ));

    // Overall bowler effectiveness score
    const bowlerEffectiveness = (economyAdvantage * 0.3) + 
                                ((1 - strikeRateDisadvantage) * 0.3) + 
                                (averageAdvantage * 0.2) + 
                                (wicketRate * 0.2);

    return {
      bowler: bowler.name || 'Unknown',
      bowlerTeam: bowler.team || 'New Zealand',
      batsman: batsman.name || 'Unknown',
      batsmanTeam: batsman.team || 'Australia',
      bowlerEffectiveness: bowlerEffectiveness.toFixed(2),
      wicketProbability: wicketProbability.toFixed(1),
      economyAdvantage: economyAdvantage.toFixed(2),
      recommendation: wicketProbability > 60 ? 'High Effectiveness' : 
                     wicketProbability > 40 ? 'Medium Effectiveness' : 'Low Effectiveness',
      riskLevel: wicketProbability > 60 ? 'High Risk for Batsman' : 
                wicketProbability > 40 ? 'Medium Risk for Batsman' : 'Low Risk for Batsman',
      // Detailed stats
      bowlerStats: {
        wickets: bowlerWickets,
        economy: bowlerEconomy,
        average: bowlerAvg,
        overs: bowlerOvers
      },
      batsmanStats: {
        runs: batsmanRuns,
        strikeRate: batsmanStrikeRate,
        average: batsmanAvg
      }
    };
  };

  // Generate all matchups
  const allMatchups = [];
  allBowlers.forEach(bowler => {
    allBatsmen.forEach(batsman => {
      const matchup = calculateMatchupScore(bowler, batsman);
      if (matchup && typeof matchup === 'object' && matchup.bowler && matchup.batsman) {
        allMatchups.push(matchup);
      }
    });
  });

  // Early return if no matchups
  if (allMatchups.length === 0) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>No Matchup Data Available</h2>
        <p>Unable to generate matchups. Please check player data.</p>
      </div>
    );
  }

  // Sort by bowler effectiveness (highest first)
  const matchupsByEffectiveness = [...allMatchups]
    .filter(m => m && m.bowlerEffectiveness)
    .sort((a, b) => parseFloat(b?.bowlerEffectiveness || 0) - parseFloat(a?.bowlerEffectiveness || 0));

  // Group matchups by bowler
  const matchupsByBowler = {};
  allBowlers.forEach(bowler => {
    if (bowler && bowler.name) {
      const filtered = allMatchups.filter(m => {
        return m && 
               typeof m === 'object' && 
               m.bowler && 
               m.batsman && 
               m.bowler === bowler.name;
      });
      if (filtered.length > 0) {
        matchupsByBowler[bowler.name] = filtered.sort((a, b) => {
          const aVal = parseFloat(a?.wicketProbability || 0);
          const bVal = parseFloat(b?.wicketProbability || 0);
          return bVal - aVal;
        });
      }
    }
  });

  // Get best targets for each bowler (highest wicket probability)
  const bestTargetsForBowlers = [];
  for (const bowler of allBowlers) {
    try {
      if (!bowler || typeof bowler !== 'object' || !bowler.name) {
        continue;
      }
      
      const matchups = matchupsByBowler[bowler.name];
      if (!matchups || !Array.isArray(matchups) || matchups.length === 0) {
        continue;
      }
      
      const bestMatchup = matchups[0];
      if (!bestMatchup || typeof bestMatchup !== 'object') {
        continue;
      }
      
      if (!('batsman' in bestMatchup) || !bestMatchup.batsman || typeof bestMatchup.batsman !== 'string') {
        continue;
      }
      
      bestTargetsForBowlers.push({
        bowler: String(bowler.name),
        bestTarget: String(bestMatchup.batsman),
        wicketProbability: bestMatchup.wicketProbability !== undefined ? String(bestMatchup.wicketProbability) : '0',
        effectiveness: bestMatchup.bowlerEffectiveness !== undefined ? String(bestMatchup.bowlerEffectiveness) : '0',
        recommendation: `Target ${String(bestMatchup.batsman)} - ${bestMatchup.wicketProbability !== undefined ? String(bestMatchup.wicketProbability) : '0'}% wicket probability`
      });
    } catch (error) {
      console.error('Error processing bowler:', bowler, error);
      continue;
    }
  }

  // Prepare chart data
  const bowlerComparison = allBowlers
    .filter(b => b && b.bowling && b.name)
    .map(b => ({
      name: b.name.split(' ').pop() || b.name,
      wickets: b.bowling?.wickets || 0,
      economy: b.bowling?.economy || 0,
      average: b.bowling?.average || 0
    }));

  const batsmanComparison = allBatsmen
    .filter(b => b && b.batting && b.name)
    .map(b => ({
      name: b.name.split(' ').pop() || b.name,
      runs: b.batting?.runs || 0,
      strikeRate: b.batting?.strikeRate || 0,
      average: b.batting?.average || 0
    }));

  // Top matchups by effectiveness
  const topMatchupsData = matchupsByEffectiveness
    .slice(0, 15)
    .filter(m => m && m.bowler && m.batsman)
    .map(m => {
      const bowlerName = (m.bowler && typeof m.bowler === 'string') ? m.bowler : 'Unknown';
      const batsmanName = (m.batsman && typeof m.batsman === 'string') ? m.batsman : 'Unknown';
      return {
        matchup: `${bowlerName.split(' ').pop() || bowlerName} vs ${batsmanName.split(' ').pop() || batsmanName}`,
        effectiveness: parseFloat(m.bowlerEffectiveness) || 0,
        wicketProb: parseFloat(m.wicketProbability) || 0,
        risk: m.riskLevel || 'Low Risk for Batsman'
      };
    });

  const COLORS = {
    'High Risk for Batsman': '#e74c3c',
    'Medium Risk for Batsman': '#f39c12',
    'Low Risk for Batsman': '#27ae60'
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1800px', margin: '0 auto', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)',
        padding: '40px', 
        borderRadius: '20px', 
        marginBottom: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(139, 92, 246, 0.2)',
        backdropFilter: 'blur(10px)',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          color: '#1e293b', 
          marginBottom: '15px', 
          fontSize: '3em',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Bowlers vs Batsmen Analysis
        </h1>
        <p style={{ color: '#475569', fontSize: '1.3em', marginBottom: '30px' }}>
          Bowler Effectiveness & Strategic Targeting Analysis
        </p>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ 
            padding: '15px 25px', 
            background: 'rgba(139, 92, 246, 0.2)', 
            borderRadius: '10px',
            border: '1px solid rgba(139, 92, 246, 0.3)'
          }}>
            <strong style={{ color: '#8b5cf6' }}>Total Bowlers:</strong>{' '}
            <span style={{ color: '#1e293b', fontSize: '1.2em', fontWeight: 'bold' }}>{allBowlers.length}</span>
          </div>
          <div style={{ 
            padding: '15px 25px', 
            background: 'rgba(251, 191, 36, 0.2)', 
            borderRadius: '10px',
            border: '1px solid rgba(251, 191, 36, 0.3)'
          }}>
            <strong style={{ color: '#fbbf24' }}>Total Batsmen:</strong>{' '}
            <span style={{ color: '#1e293b', fontSize: '1.2em', fontWeight: 'bold' }}>{allBatsmen.length}</span>
          </div>
          <div style={{ 
            padding: '15px 25px', 
            background: 'rgba(16, 185, 129, 0.2)', 
            borderRadius: '10px',
            border: '1px solid rgba(16, 185, 129, 0.3)'
          }}>
            <strong style={{ color: '#10b981' }}>Total Matchups:</strong>{' '}
            <span style={{ color: '#1e293b', fontSize: '1.2em', fontWeight: 'bold' }}>{allMatchups.length}</span>
          </div>
        </div>
      </div>

      {/* Best Targets for Bowlers */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '30px', 
        borderRadius: '20px', 
        marginBottom: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#1e293b', 
          marginBottom: '25px', 
          borderBottom: '3px solid rgba(139, 92, 246, 0.5)', 
          paddingBottom: '15px',
          fontSize: '1.8em',
          fontWeight: 'bold'
        }}>
          🎯 Best Targets for Each Bowler
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
          {bestTargetsForBowlers.map((item, index) => (
            <div
              key={index}
              style={{
                padding: '20px',
                marginBottom: '15px',
                background: 'rgba(139, 92, 246, 0.15)',
                borderRadius: '12px',
                borderLeft: '4px solid #8b5cf6',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(5px)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(139, 92, 246, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong style={{ color: '#1e293b', fontSize: '1.2em', fontWeight: 'bold' }}>
                  {item.bowler}
                </strong>
                <span style={{
                  padding: '8px 16px',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: '#fff',
                  borderRadius: '20px',
                  fontSize: '0.85em',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)'
                }}>
                  {item.wicketProbability}% chance
                </span>
              </div>
              <div style={{ color: '#64748b', fontSize: '0.95em', lineHeight: '1.8' }}>
                <strong style={{ color: '#1e293b' }}>Best Target:</strong>{' '}
                <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>{item.bestTarget}</span><br />
                <strong style={{ color: '#1e293b' }}>Effectiveness Score:</strong>{' '}
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>{item.effectiveness}</span><br />
                <em style={{ color: '#94a3b8', fontSize: '0.9em', fontStyle: 'italic' }}>{item.recommendation}</em>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Matchups Chart */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '30px', 
        borderRadius: '20px', 
        marginBottom: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(239, 68, 68, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#1e293b', 
          marginBottom: '25px', 
          borderBottom: '2px solid rgba(239, 68, 68, 0.5)', 
          paddingBottom: '15px',
          fontSize: '1.8em',
          fontWeight: 'bold'
        }}>
          Top 15 Matchups by Bowler Effectiveness
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={topMatchupsData}>
            <XAxis dataKey="matchup" angle={-45} textAnchor="end" height={100} />
            <YAxis label={{ value: 'Effectiveness Score', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="effectiveness" name="Bowler Effectiveness">
              {topMatchupsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.risk] || '#8884d8'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Charts */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '30px', 
        borderRadius: '20px', 
        marginBottom: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#1e293b', 
          marginBottom: '25px', 
          borderBottom: '2px solid rgba(139, 92, 246, 0.5)', 
          paddingBottom: '15px',
          fontSize: '1.8em',
          fontWeight: 'bold'
        }}>
          Performance Comparison Charts
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px' }}>
          <div>
            <h3 style={{ color: '#8b5cf6', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>Bowlers</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bowlerComparison}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="wickets" fill="#ff6b6b" name="Wickets" />
                <Bar dataKey="economy" fill="#9b59b6" name="Economy" />
                <Bar dataKey="average" fill="#e74c3c" name="Bowling Avg" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h3 style={{ color: '#fbbf24', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>Batsmen</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={batsmanComparison}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="runs" fill="#82ca9d" name="Runs" />
                <Bar dataKey="strikeRate" fill="#8884d8" name="Strike Rate" />
                <Bar dataKey="average" fill="#ffc658" name="Average" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}












