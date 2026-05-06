import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, Cell } from 'recharts';

// Updated: 2024 - Added comprehensive null safety checks
// Version: 3.0 - All property accesses are now safe
export default function BatsmanVsBowler({ australiaPlayers = [], newZealandPlayers = [], indiaPlayers = [] }) {
  console.log('BatsmanVsBowler component loaded with safety checks v3.0');
  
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

  // Extract batsmen from Australia (players with batting focus)
  const australiaBatsmen = (australiaPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.batting && (
      (p.batting.runs > 50) || 
      (p.role && p.role.toLowerCase().includes('batsman')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.batting?.runs || 0) - (a?.batting?.runs || 0));

  // Extract bowlers from New Zealand (players with bowling focus)
  const newZealandBowlers = (newZealandPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.bowling && (
      (p.bowling.wickets > 0) || 
      (p.role && p.role.toLowerCase().includes('bowler')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.bowling?.wickets || 0) - (a?.bowling?.wickets || 0));

  // Extract batsmen from India
  const indiaBatsmen = (indiaPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.batting && (
      (p.batting.runs > 50) || 
      (p.role && p.role.toLowerCase().includes('batsman')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.batting?.runs || 0) - (a?.batting?.runs || 0));

  // Extract bowlers from India
  const indiaBowlers = (indiaPlayers || [])
    .map(p => p?.profile)
    .filter(p => p && p.bowling && (
      (p.bowling.wickets > 0) || 
      (p.role && p.role.toLowerCase().includes('bowler')) || 
      (p.role && p.role.toLowerCase().includes('all-rounder'))
    ))
    .sort((a, b) => (b?.bowling?.wickets || 0) - (a?.bowling?.wickets || 0));

  // Combine all batsmen and bowlers
  const allBatsmen = [
    ...australiaBatsmen.map(b => ({ ...b, team: 'Australia' })),
    ...indiaBatsmen.map(b => ({ ...b, team: 'India' }))
  ];

  const allBowlers = [
    ...newZealandBowlers.map(b => ({ ...b, team: 'New Zealand' })),
    ...indiaBowlers.map(b => ({ ...b, team: 'India' }))
  ];

  // Enhanced matchup calculation with multiple factors
  const calculateMatchupScore = (batsman, bowler) => {
    // Safety checks
    if (!batsman || !bowler || !batsman.batting || !bowler.bowling) {
      return null;
    }

    // Factor 1: Strike Rate vs Economy (advantage batsman if SR > Econ * 10)
    const batsmanStrikeRate = batsman.batting?.strikeRate || 0;
    const bowlerEconomy = bowler.bowling?.economy || 1;
    const strikeRateRatio = batsmanStrikeRate / (bowlerEconomy * 10 || 1);
    
    // Factor 2: Batting Average vs Bowling Average (advantage batsman if batting avg > bowling avg)
    const batsmanAvg = batsman.batting?.average || 0;
    const bowlerAvg = bowler.bowling?.average || 1;
    const averageRatio = batsmanAvg / (bowlerAvg || 1);
    
    // Factor 3: Runs vs Wickets (advantage batsman if more runs, fewer wickets)
    const batsmanRuns = batsman.batting?.runs || 0;
    const bowlerWickets = bowler.bowling?.wickets || 0;
    const runsWicketsRatio = batsmanRuns / (bowlerWickets + 1);
    
    // Factor 4: Career stats consideration
    const careerBattingAvg = (batsman.careerStats?.test?.average || batsman.batting?.average) || 50;
    const careerBowlingAvg = (bowler.careerStats?.test?.bowlingAverage || bowler.bowling?.average) || 30;
    const careerRatio = careerBattingAvg / (careerBowlingAvg || 1);
    
    // Factor 5: Wicket-taking probability (advantage bowler)
    const bowlerOvers = bowler.bowling?.overs || 1;
    const wicketProbability = (bowlerWickets / bowlerOvers) * (1 / (batsmanAvg || 1));
    
    // Calculate advantage scores
    const batsmanAdvantage = (strikeRateRatio * 0.3) + (averageRatio * 0.25) + (runsWicketsRatio * 0.2) + (careerRatio * 0.25);
    const bowlerAdvantage = wicketProbability * 100;
    
    // Overall score (positive = batsman advantage, negative = bowler advantage)
    const overallScore = batsmanAdvantage - bowlerAdvantage;
    
    // Wicket-taking likelihood (0-100%)
    const wicketLikelihood = batsmanAdvantage > 0 
      ? Math.min(100, Math.max(0, (bowlerAdvantage / batsmanAdvantage) * 50))
      : 50;
    
    return {
      batsman: batsman.name || 'Unknown',
      batsmanTeam: batsman.team || 'Australia',
      bowler: bowler.name || 'Unknown',
      bowlerTeam: bowler.team || 'New Zealand',
      batsmanAdvantage: batsmanAdvantage.toFixed(2),
      bowlerAdvantage: bowlerAdvantage.toFixed(2),
      overallScore: overallScore.toFixed(2),
      wicketLikelihood: wicketLikelihood.toFixed(1),
      strikeRateRatio: strikeRateRatio.toFixed(2),
      averageRatio: averageRatio.toFixed(2),
      runsWicketsRatio: runsWicketsRatio.toFixed(2),
      recommendation: overallScore > 0 ? 'Batsman Advantage' : 'Bowler Advantage',
      riskLevel: wicketLikelihood > 60 ? 'High Risk' : wicketLikelihood > 40 ? 'Medium Risk' : 'Low Risk',
      // Detailed stats
      batsmanStats: {
        runs: batsmanRuns,
        strikeRate: batsmanStrikeRate,
        average: batsmanAvg,
        careerAvg: careerBattingAvg
      },
      bowlerStats: {
        wickets: bowlerWickets,
        economy: bowlerEconomy,
        average: bowlerAvg,
        careerAvg: careerBowlingAvg
      }
    };
  };

  // Generate all matchups
  const allMatchups = [];
  australiaBatsmen.forEach(batsman => {
    newZealandBowlers.forEach(bowler => {
      const matchup = calculateMatchupScore(batsman, bowler);
      if (matchup && typeof matchup === 'object' && matchup.batsman && matchup.bowler) {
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

  // Sort by wicket likelihood (highest first = best for bowler)
  const matchupsByWicketLikelihood = [...allMatchups]
    .filter(m => m && m.wicketLikelihood)
    .sort((a, b) => parseFloat(b?.wicketLikelihood || 0) - parseFloat(a?.wicketLikelihood || 0));
  
  // Sort by batsman advantage (highest first = best for batsman)
  const matchupsByBatsmanAdvantage = [...allMatchups]
    .filter(m => m && m.batsmanAdvantage)
    .sort((a, b) => parseFloat(b?.batsmanAdvantage || 0) - parseFloat(a?.batsmanAdvantage || 0));

  // Group matchups by batsman - with comprehensive safety checks
  const matchupsByBatsman = {};
  allBatsmen.forEach(batsman => {
    if (batsman && batsman.name) {
      const filtered = allMatchups.filter(m => {
        return m && 
               typeof m === 'object' && 
               m.batsman && 
               m.bowler && 
               m.batsman === batsman.name;
      });
      if (filtered.length > 0) {
        matchupsByBatsman[batsman.name] = filtered.sort((a, b) => {
          const aVal = parseFloat(a?.wicketLikelihood || 0);
          const bVal = parseFloat(b?.wicketLikelihood || 0);
          return bVal - aVal;
        });
      }
    }
  });

  // Group matchups by bowler - with comprehensive safety checks
  const matchupsByBowler = {};
  allBowlers.forEach(bowler => {
    if (bowler && bowler.name) {
      const filtered = allMatchups.filter(m => {
        return m && 
               typeof m === 'object' && 
               m.batsman && 
               m.bowler && 
               m.bowler === bowler.name;
      });
      if (filtered.length > 0) {
        matchupsByBowler[bowler.name] = filtered.sort((a, b) => {
          const aVal = parseFloat(a?.wicketLikelihood || 0);
          const bVal = parseFloat(b?.wicketLikelihood || 0);
          return bVal - aVal;
        });
      }
    }
  });

  // Get best bowler for each batsman (highest wicket likelihood)
  // VERSION 3.0 - Enhanced safety with multiple validation layers
  const bestBowlersForBatsmen = [];
  for (const batsman of allBatsmen) {
    try {
      // Layer 1: Validate batsman
      if (!batsman || typeof batsman !== 'object' || !batsman.name) {
        continue;
      }
      
      // Layer 2: Validate matchups array
      const matchups = matchupsByBatsman[batsman.name];
      if (!matchups || !Array.isArray(matchups) || matchups.length === 0) {
        continue;
      }
      
      // Layer 3: Validate first matchup exists and is an object
      const bestMatchup = matchups[0];
      if (!bestMatchup || typeof bestMatchup !== 'object') {
        console.warn(`Invalid bestMatchup for batsman ${batsman.name}`);
        continue;
      }
      
      // Layer 4: Validate bowler property exists and is valid BEFORE accessing it
      if (!('bowler' in bestMatchup) || !bestMatchup.bowler || typeof bestMatchup.bowler !== 'string') {
        console.warn(`Missing or invalid bowler property in matchup for batsman ${batsman.name}`, bestMatchup);
        continue;
      }
      
      // Layer 5: Create safe result object - NOW we know bowler exists
      bestBowlersForBatsmen.push({
        batsman: String(batsman.name),
        bestBowler: String(bestMatchup.bowler), // Safe to access now
        wicketLikelihood: bestMatchup.wicketLikelihood !== undefined ? String(bestMatchup.wicketLikelihood) : '0',
        riskLevel: (bestMatchup.riskLevel && typeof bestMatchup.riskLevel === 'string') ? bestMatchup.riskLevel : 'Low Risk',
        recommendation: `Use ${String(bestMatchup.bowler)} against ${String(batsman.name)} - ${bestMatchup.wicketLikelihood !== undefined ? String(bestMatchup.wicketLikelihood) : '0'}% wicket probability`
      });
    } catch (error) {
      console.error('Error processing batsman:', batsman, error);
      // Continue to next batsman instead of crashing
      continue;
    }
  }

  // Get best batsman for each bowler (lowest wicket likelihood = hardest to dismiss)
  // VERSION 3.0 - Enhanced safety with multiple validation layers
  const bestBatsmenForBowlers = [];
  for (const bowler of allBowlers) {
    try {
      // Layer 1: Validate bowler
      if (!bowler || typeof bowler !== 'object' || !bowler.name) {
        continue;
      }
      
      // Layer 2: Validate matchups array
      const matchups = matchupsByBowler[bowler.name];
      if (!matchups || !Array.isArray(matchups) || matchups.length === 0) {
        continue;
      }
      
      // Layer 3: Validate last matchup (lowest wicket likelihood)
      const hardestMatchup = matchups[matchups.length - 1];
      if (!hardestMatchup || typeof hardestMatchup !== 'object') {
        continue;
      }
      
      // Layer 4: Validate batsman property exists and is valid
      if (!hardestMatchup.batsman || typeof hardestMatchup.batsman !== 'string') {
        continue;
      }
      
      // Layer 5: Create safe result object
      bestBatsmenForBowlers.push({
        bowler: String(bowler.name),
        hardestBatsman: String(hardestMatchup.batsman),
        wicketLikelihood: hardestMatchup.wicketLikelihood !== undefined ? String(hardestMatchup.wicketLikelihood) : '0',
        recommendation: `${String(hardestMatchup.batsman)} is hardest to dismiss for ${String(bowler.name)} (${hardestMatchup.wicketLikelihood !== undefined ? String(hardestMatchup.wicketLikelihood) : '0'}% probability)`
      });
    } catch (error) {
      console.error('Error processing bowler:', bowler, error);
      // Continue to next bowler instead of crashing
      continue;
    }
  }

  // Prepare chart data
  const batsmanComparison = allBatsmen
    .filter(b => b && b.batting && b.name)
    .map(b => ({
      name: b.name.split(' ').pop() || b.name, // Last name only
      runs: b.batting?.runs || 0,
      strikeRate: b.batting?.strikeRate || 0,
      average: b.batting?.average || 0
    }));

  const bowlerComparison = allBowlers
    .filter(b => b && b.bowling && b.name)
    .map(b => ({
      name: b.name.split(' ').pop() || b.name, // Last name only
      wickets: b.bowling?.wickets || 0,
      economy: b.bowling?.economy || 0,
      average: b.bowling?.average || 0
    }));

  // Wicket likelihood chart data
  const wicketLikelihoodData = matchupsByWicketLikelihood
    .slice(0, 15)
    .filter(m => m && m.batsman && m.bowler)
    .map(m => {
      const batsmanName = (m.batsman && typeof m.batsman === 'string') ? m.batsman : 'Unknown';
      const bowlerName = (m.bowler && typeof m.bowler === 'string') ? m.bowler : 'Unknown';
      return {
        matchup: `${batsmanName.split(' ').pop() || batsmanName} vs ${bowlerName.split(' ').pop() || bowlerName}`,
        likelihood: parseFloat(m.wicketLikelihood) || 0,
        risk: (m.riskLevel && typeof m.riskLevel === 'string') ? m.riskLevel : 'Low Risk'
      };
    });

  const COLORS = {
    'High Risk': '#e74c3c',
    'Medium Risk': '#f39c12',
    'Low Risk': '#27ae60'
  };

  // Validate bestBowlersForBatsmen before rendering
  const safeBestBowlersForBatsmen = bestBowlersForBatsmen.filter(item => 
    item && item.batsman && item.bestBowler
  );
  
  const safeBestBatsmenForBowlers = bestBatsmenForBowlers.filter(item => 
    item && item.bowler && item.hardestBatsman
  );

  return (
    <div style={{ padding: '20px', maxWidth: '1800px', margin: '0 auto', minHeight: '100vh' }}>
      {/* Header - Dream11 Style */}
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
          Australia Batsmen vs New Zealand Bowlers
        </h1>
        <p style={{ color: '#475569', fontSize: '1.3em', marginBottom: '30px' }}>
          Comprehensive Matchup Analysis & Strategic Recommendations
        </p>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ 
            padding: '15px 25px', 
            background: 'rgba(251, 191, 36, 0.2)', 
            borderRadius: '10px',
            border: '1px solid rgba(251, 191, 36, 0.3)'
          }}>
            <strong style={{ color: '#fbbf24' }}>Australia Batsmen:</strong>{' '}
            <span style={{ color: '#1e293b', fontSize: '1.2em', fontWeight: 'bold' }}>{australiaBatsmen.length}</span>
          </div>
          <div style={{ 
            padding: '15px 25px', 
            background: 'rgba(139, 92, 246, 0.2)', 
            borderRadius: '10px',
            border: '1px solid rgba(139, 92, 246, 0.3)'
          }}>
            <strong style={{ color: '#8b5cf6' }}>New Zealand Bowlers:</strong>{' '}
            <span style={{ color: '#1e293b', fontSize: '1.2em', fontWeight: 'bold' }}>{newZealandBowlers.length}</span>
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

      {/* Key Recommendations - Dream11 Style */}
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
          🎯 Key Strategic Recommendations
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '20px' }}>
          {/* Best Bowlers for Each Batsman */}
          <div>
            <h3 style={{ color: '#1976d2', marginBottom: '15px', fontSize: '1.3em' }}>
              Best New Zealand Bowlers vs Australia Batsmen
            </h3>
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {safeBestBowlersForBatsmen.map((item, index) => (
                <div
                  key={index}
                    style={{
                      padding: '20px',
                      marginBottom: '15px',
                      background: item.riskLevel === 'High Risk' 
                        ? 'rgba(239, 68, 68, 0.15)' 
                        : item.riskLevel === 'Medium Risk' 
                        ? 'rgba(251, 191, 36, 0.15)' 
                        : 'rgba(16, 185, 129, 0.15)',
                      borderRadius: '12px',
                      borderLeft: `4px solid ${COLORS[item.riskLevel] || '#ccc'}`,
                      border: `1px solid ${COLORS[item.riskLevel] || '#ccc'}33`,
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
                      {item.batsman}
                    </strong>
                    <span style={{
                      padding: '8px 16px',
                      background: `linear-gradient(135deg, ${COLORS[item.riskLevel]} 0%, ${COLORS[item.riskLevel]}dd 100%)`,
                      color: '#1e293b',
                      borderRadius: '20px',
                      fontSize: '0.85em',
                      fontWeight: 'bold',
                      boxShadow: `0 4px 15px ${COLORS[item.riskLevel]}40`
                    }}>
                      {item.riskLevel}
                    </span>
                  </div>
                  <div style={{ color: '#cbd5e1', fontSize: '0.95em', lineHeight: '1.8' }}>
                    <strong style={{ color: '#1e293b' }}>Best Bowler:</strong>{' '}
                    <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>{item.bestBowler}</span><br />
                    <strong style={{ color: '#1e293b' }}>Wicket Probability:</strong>{' '}
                    <span style={{ color: COLORS[item.riskLevel], fontWeight: 'bold', fontSize: '1.1em' }}>{item.wicketLikelihood}%</span><br />
                    <em style={{ color: '#94a3b8', fontSize: '0.9em', fontStyle: 'italic' }}>{item.recommendation}</em>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hardest Batsmen for Each Bowler */}
          <div>
            <h3 style={{ color: '#d32f2f', marginBottom: '15px', fontSize: '1.3em' }}>
              Hardest Australia Batsmen to Dismiss (for NZ Bowlers)
            </h3>
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {safeBestBatsmenForBowlers.map((item, index) => (
                <div
                  key={index}
                    style={{
                      padding: '20px',
                      marginBottom: '15px',
                      background: 'rgba(255, 255, 255, 0.8)',
                      borderRadius: '12px',
                      borderLeft: '4px solid #ef4444',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(5px)';
                      e.currentTarget.style.boxShadow = '0 5px 20px rgba(239, 68, 68, 0.3)';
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
                      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                      color: '#1e293b',
                      borderRadius: '20px',
                      fontSize: '0.85em',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)'
                    }}>
                      {item.wicketLikelihood}% chance
                    </span>
                  </div>
                  <div style={{ color: '#cbd5e1', fontSize: '0.95em', lineHeight: '1.8' }}>
                    <strong style={{ color: '#1e293b' }}>Hardest to Dismiss:</strong>{' '}
                    <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>{item.hardestBatsman}</span><br />
                    <em style={{ color: '#94a3b8', fontSize: '0.9em', fontStyle: 'italic' }}>{item.recommendation}</em>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wicket Likelihood Chart - Dream11 Style */}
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
          Top 15 Matchups by Wicket-Taking Probability
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={wicketLikelihoodData}>
            <XAxis dataKey="matchup" angle={-45} textAnchor="end" height={100} />
            <YAxis label={{ value: 'Wicket Probability (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="likelihood" name="Wicket Probability (%)">
              {wicketLikelihoodData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.risk] || '#8884d8'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ marginTop: '15px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', backgroundColor: COLORS['High Risk'], borderRadius: '3px' }}></div>
            <span>High Risk (60%+)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', backgroundColor: COLORS['Medium Risk'], borderRadius: '3px' }}></div>
            <span>Medium Risk (40-60%)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', backgroundColor: COLORS['Low Risk'], borderRadius: '3px' }}></div>
            <span>Low Risk (&lt;40%)</span>
          </div>
        </div>
      </div>

      {/* Detailed Matchup Analysis by Batsman - Dream11 Style */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '30px', 
        borderRadius: '20px', 
        marginBottom: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#1e293b', 
          marginBottom: '25px', 
          borderBottom: '2px solid rgba(16, 185, 129, 0.5)', 
          paddingBottom: '15px',
          fontSize: '1.8em',
          fontWeight: 'bold'
        }}>
          Detailed Matchup Analysis: Australia Batsmen
        </h2>
        
        {allBatsmen
          .filter(batsman => batsman && batsman.name && matchupsByBatsman[batsman.name] && matchupsByBatsman[batsman.name].length > 0)
          .map((batsman, idx) => {
          const matchups = matchupsByBatsman[batsman.name] || [];
          return (
            <div key={idx} style={{ 
              marginBottom: '30px', 
              padding: '25px', 
              background: 'rgba(15, 23, 42, 0.6)', 
              borderRadius: '15px',
              border: '1px solid rgba(251, 191, 36, 0.3)'
            }}>
              <h3 style={{ 
                color: '#1e293b', 
                marginBottom: '20px', 
                fontSize: '1.5em', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '15px',
                fontWeight: 'bold'
              }}>
                <span style={{ 
                  width: '50px', 
                  height: '50px', 
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#000',
                  fontWeight: 'bold',
                  fontSize: '0.9em',
                  boxShadow: '0 5px 15px rgba(251, 191, 36, 0.5)'
                }}>
                  AUS
                </span>
                {batsman.name || 'Unknown'}
                <span style={{ fontSize: '0.7em', color: '#94a3b8', fontWeight: 'normal' }}>
                  (Runs: <span style={{ color: '#10b981' }}>{batsman.batting?.runs || 0}</span>, SR: <span style={{ color: '#8b5cf6' }}>{(batsman.batting?.strikeRate || 0).toFixed(1)}</span>, Avg: <span style={{ color: '#fbbf24' }}>{(batsman.batting?.average || 0).toFixed(1)}</span>)
                </span>
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
                {matchups.filter(m => m && typeof m === 'object' && m.batsman && m.bowler).map((matchup, mIdx) => (
                  <div
                    key={mIdx}
                    style={{
                      padding: '20px',
                      background: 'rgba(248, 250, 252, 0.8)',
                      borderRadius: '12px',
                      border: `2px solid ${COLORS[matchup.riskLevel] || '#8b5cf6'}40`,
                      transition: 'all 0.3s',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.borderColor = COLORS[matchup.riskLevel] || '#8b5cf6';
                      e.currentTarget.style.boxShadow = `0 10px 30px ${COLORS[matchup.riskLevel]}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = `${COLORS[matchup.riskLevel] || '#8b5cf6'}40`;
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                      <strong style={{ color: '#1e293b', fontSize: '1.1em' }}>vs {matchup.bowler}</strong>
                      <span style={{
                        padding: '6px 14px',
                        background: `linear-gradient(135deg, ${COLORS[matchup.riskLevel] || '#8b5cf6'} 0%, ${COLORS[matchup.riskLevel] || '#8b5cf6'}dd 100%)`,
                        color: '#1e293b',
                        borderRadius: '15px',
                        fontSize: '0.85em',
                        fontWeight: 'bold',
                        boxShadow: `0 4px 15px ${COLORS[matchup.riskLevel] || '#8b5cf6'}40`
                      }}>
                        {matchup.riskLevel}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.9em', color: '#cbd5e1', lineHeight: '1.8' }}>
                      <div><strong style={{ color: '#1e293b' }}>Wicket Probability:</strong>{' '}
                        <span style={{ color: COLORS[matchup.riskLevel], fontWeight: 'bold', fontSize: '1.1em' }}>{matchup.wicketLikelihood}%</span>
                      </div>
                      <div><strong style={{ color: '#1e293b' }}>Batsman Advantage:</strong>{' '}
                        <span style={{ color: '#10b981' }}>{matchup.batsmanAdvantage}</span>
                      </div>
                      <div><strong style={{ color: '#1e293b' }}>Bowler Advantage:</strong>{' '}
                        <span style={{ color: '#ef4444' }}>{matchup.bowlerAdvantage}</span>
                      </div>
                      <div style={{ 
                        marginTop: '12px', 
                        padding: '12px', 
                        background: 'rgba(248, 250, 252, 0.8)', 
                        borderRadius: '8px', 
                        fontSize: '0.85em',
                        border: '1px solid rgba(139, 92, 246, 0.2)'
                      }}>
                        <strong style={{ color: '#8b5cf6' }}>Stats:</strong><br />
                        Batsman: <span style={{ color: '#10b981' }}>{matchup.batsmanStats?.runs || 0}R</span> @ <span style={{ color: '#8b5cf6' }}>{(matchup.batsmanStats?.strikeRate || 0).toFixed(1)}SR</span><br />
                        Bowler: <span style={{ color: '#ef4444' }}>{matchup.bowlerStats?.wickets || 0}W</span> @ <span style={{ color: '#fbbf24' }}>{(matchup.bowlerStats?.economy || 0).toFixed(1)}Econ</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bowler Effectiveness Analysis - Dream11 Style */}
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
          New Zealand Bowler Effectiveness Analysis
        </h2>
        
        {allBowlers
          .filter(bowler => bowler && bowler.name && matchupsByBowler[bowler.name] && matchupsByBowler[bowler.name].length > 0)
          .map((bowler, idx) => {
          const matchups = matchupsByBowler[bowler.name] || [];
          const avgWicketLikelihood = matchups.length > 0 
            ? (matchups.reduce((sum, m) => sum + parseFloat(m?.wicketLikelihood || 0), 0) / matchups.length).toFixed(1)
            : '0';
          const bestMatchup = matchups[0];
          const worstMatchup = matchups[matchups.length - 1];
          
          return (
            <div key={idx} style={{ 
              marginBottom: '30px', 
              padding: '25px', 
              background: 'rgba(15, 23, 42, 0.6)', 
              borderRadius: '15px',
              border: '1px solid rgba(139, 92, 246, 0.3)'
            }}>
              <h3 style={{ 
                color: '#1e293b', 
                marginBottom: '20px', 
                fontSize: '1.5em', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '15px',
                fontWeight: 'bold'
              }}>
                <span style={{ 
                  width: '50px', 
                  height: '50px', 
                  background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#1e293b',
                  fontWeight: 'bold',
                  fontSize: '0.9em',
                  boxShadow: '0 5px 15px rgba(139, 92, 246, 0.5)',
                  border: '2px solid rgba(139, 92, 246, 0.5)'
                }}>
                  NZ
                </span>
                {bowler.name || 'Unknown'}
                <span style={{ fontSize: '0.7em', color: '#94a3b8', fontWeight: 'normal' }}>
                  (Wickets: <span style={{ color: '#ef4444' }}>{bowler.bowling?.wickets || 0}</span>, Econ: <span style={{ color: '#8b5cf6' }}>{(bowler.bowling?.economy || 0).toFixed(1)}</span>, Avg: <span style={{ color: '#fbbf24' }}>{(bowler.bowling?.average || 0).toFixed(1)}</span>)
                </span>
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginBottom: '20px' }}>
                <div style={{ 
                  padding: '20px', 
                  background: 'rgba(16, 185, 129, 0.15)', 
                  borderRadius: '12px', 
                  border: '2px solid rgba(16, 185, 129, 0.5)'
                }}>
                  <strong style={{ color: '#10b981', fontSize: '1.1em' }}>Best Target:</strong><br />
                  <span style={{ color: '#1e293b', fontSize: '1.1em', fontWeight: 'bold' }}>{bestMatchup?.batsman || 'Unknown'}</span><br />
                  <span style={{ fontSize: '0.9em', color: '#94a3b8' }}>{bestMatchup?.wicketLikelihood || '0'}% wicket probability</span>
                </div>
                <div style={{ 
                  padding: '20px', 
                  background: 'rgba(239, 68, 68, 0.15)', 
                  borderRadius: '12px', 
                  border: '2px solid rgba(239, 68, 68, 0.5)'
                }}>
                  <strong style={{ color: '#ef4444', fontSize: '1.1em' }}>Hardest to Dismiss:</strong><br />
                  <span style={{ color: '#1e293b', fontSize: '1.1em', fontWeight: 'bold' }}>{worstMatchup?.batsman || 'Unknown'}</span><br />
                  <span style={{ fontSize: '0.9em', color: '#94a3b8' }}>{worstMatchup?.wicketLikelihood || '0'}% wicket probability</span>
                </div>
                <div style={{ 
                  padding: '20px', 
                  background: 'rgba(139, 92, 246, 0.15)', 
                  borderRadius: '12px', 
                  border: '2px solid rgba(139, 92, 246, 0.5)'
                }}>
                  <strong style={{ color: '#8b5cf6', fontSize: '1.1em' }}>Average Wicket Likelihood:</strong><br />
                  <span style={{ color: '#1e293b', fontSize: '1.1em', fontWeight: 'bold' }}>{avgWicketLikelihood}%</span><br />
                  <span style={{ fontSize: '0.9em', color: '#94a3b8' }}>vs all Australia batsmen</span>
                </div>
              </div>
              
              <div style={{ 
                fontSize: '0.95em', 
                  color: '#64748b',
                fontStyle: 'italic', 
                marginTop: '15px',
                padding: '15px',
                background: 'rgba(15, 23, 42, 0.8)',
                borderRadius: '10px',
                border: '1px solid rgba(139, 92, 246, 0.2)'
              }}>
                <strong style={{ color: '#8b5cf6' }}>Recommendation:</strong> Use <span style={{ color: '#1e293b', fontWeight: 'bold' }}>{bowler.name || 'Unknown'}</span> primarily against <span style={{ color: '#10b981', fontWeight: 'bold' }}>{bestMatchup?.batsman || 'Unknown'}</span> and avoid bowling to <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{worstMatchup?.batsman || 'Unknown'}</span> when possible.
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Charts - Dream11 Style */}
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
            <h3 style={{ color: '#10b981', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>Australia Batsmen</h3>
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
          
          <div>
            <h3 style={{ color: '#8b5cf6', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>New Zealand Bowlers</h3>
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
        </div>
      </div>

      {/* Summary Insights - Dream11 Style */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '30px', 
        borderRadius: '20px', 
        marginBottom: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(251, 191, 36, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#1e293b', 
          marginBottom: '25px', 
          borderBottom: '2px solid rgba(251, 191, 36, 0.5)', 
          paddingBottom: '15px',
          fontSize: '1.8em',
          fontWeight: 'bold'
        }}>
          📊 Summary & Strategic Insights
        </h2>
        
        <div style={{ lineHeight: '1.8', color: '#cbd5e1' }}>
          <div style={{ 
            marginBottom: '20px', 
            padding: '20px', 
            background: 'rgba(139, 92, 246, 0.15)', 
            borderRadius: '12px',
            border: '1px solid rgba(139, 92, 246, 0.3)'
          }}>
            <h4 style={{ color: '#8b5cf6', marginBottom: '15px', fontSize: '1.2em', fontWeight: 'bold' }}>For New Zealand (Bowling Strategy):</h4>
            <ul style={{ marginLeft: '20px', color: '#cbd5e1' }}>
              <li>Use your best wicket-takers against Australia's top-order batsmen</li>
              <li>Target batsmen with lower strike rates and averages for higher wicket probability</li>
              <li>Consider bowling changes based on wicket likelihood percentages</li>
              <li>Focus on high-risk matchups (60%+ wicket probability) for breakthrough opportunities</li>
            </ul>
          </div>
          
          <div style={{ 
            marginBottom: '20px', 
            padding: '20px', 
            background: 'rgba(251, 191, 36, 0.15)', 
            borderRadius: '12px',
            border: '1px solid rgba(251, 191, 36, 0.3)'
          }}>
            <h4 style={{ color: '#fbbf24', marginBottom: '15px', fontSize: '1.2em', fontWeight: 'bold' }}>For Australia (Batting Strategy):</h4>
            <ul style={{ marginLeft: '20px', color: '#cbd5e1' }}>
              <li>Protect batsmen with high-risk matchups (60%+ wicket probability)</li>
              <li>Send in-form batsmen against bowlers with lower wicket-taking ability</li>
              <li>Use batsmen with high strike rates to counter economical bowlers</li>
              <li>Consider matchups with low wicket probability for building partnerships</li>
            </ul>
          </div>
          
          <div style={{ 
            padding: '20px', 
            background: 'rgba(16, 185, 129, 0.15)', 
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.3)'
          }}>
            <h4 style={{ color: '#10b981', marginBottom: '15px', fontSize: '1.2em', fontWeight: 'bold' }}>Key Statistics:</h4>
            <ul style={{ marginLeft: '20px', color: '#cbd5e1' }}>
              <li><strong style={{ color: '#1e293b' }}>Total Matchups Analyzed:</strong> <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>{allMatchups.length}</span></li>
              <li><strong style={{ color: '#1e293b' }}>High-Risk Matchups:</strong> <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{allMatchups.filter(m => m.riskLevel === 'High Risk').length}</span> (Best for bowlers)</li>
              <li><strong style={{ color: '#1e293b' }}>Low-Risk Matchups:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>{allMatchups.filter(m => m.riskLevel === 'Low Risk').length}</span> (Best for batsmen)</li>
              <li><strong style={{ color: '#1e293b' }}>Average Wicket Likelihood:</strong> <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>{allMatchups.length > 0 ? (allMatchups.reduce((sum, m) => sum + parseFloat(m?.wicketLikelihood || 0), 0) / allMatchups.length).toFixed(1) : '0.0'}%</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
