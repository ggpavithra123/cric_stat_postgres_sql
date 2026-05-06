import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Compare({ australiaPlayers, newZealandPlayers }) {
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

  // Prepare comparison data
  const teamComparison = [
    { 
      category: 'Match Runs', 
      Australia: australiaTotals.totalRuns, 
      'New Zealand': newZealandTotals.totalRuns 
    },
    { 
      category: 'Match Wickets', 
      Australia: australiaTotals.totalWickets, 
      'New Zealand': newZealandTotals.totalWickets 
    },
    { 
      category: 'Avg Strike Rate', 
      Australia: parseFloat(australiaTotals.avgStrikeRate.toFixed(1)), 
      'New Zealand': parseFloat(newZealandTotals.avgStrikeRate.toFixed(1)) 
    },
    { 
      category: 'Avg Economy', 
      Australia: parseFloat(australiaTotals.avgEconomy.toFixed(1)), 
      'New Zealand': parseFloat(newZealandTotals.avgEconomy.toFixed(1)) 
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
    <div style={{ padding: '20px', maxWidth: '1600px', margin: '0 auto', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '30px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#333', marginBottom: '10px', fontSize: '2.5em' }}>
          Team Comparison
        </h1>
        <p style={{ color: '#666', fontSize: '1.2em' }}>
          Australia vs New Zealand - Comprehensive Performance Analysis
        </p>
      </div>

      {/* Team Rosters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px', marginBottom: '30px' }}>
        {/* Australia Roster */}
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '25px', 
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderTop: '5px solid #ffd700'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
            <span style={{ 
              width: '50px', 
              height: '30px', 
              backgroundColor: '#ffd700', 
              borderRadius: '5px',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000',
              fontWeight: 'bold'
            }}>
              AUS
            </span>
            Australia Players ({australiaPlayers.length})
          </h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {australiaPlayers.map((player, index) => (
              <li key={index} style={{ 
                padding: '12px', 
                marginBottom: '8px', 
                backgroundColor: '#f9f9f9', 
                borderRadius: '5px',
                borderLeft: '3px solid #ffd700'
              }}>
                <strong>{player.profile.name}</strong>
                <div style={{ fontSize: '0.9em', color: '#666', marginTop: '5px' }}>
                  {player.profile.role} | Runs: {player.profile.batting.runs} | 
                  {player.profile.bowling.wickets > 0 && ` Wickets: ${player.profile.bowling.wickets}`}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* New Zealand Roster */}
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '25px', 
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderTop: '5px solid #000'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
            <span style={{ 
              width: '50px', 
              height: '30px', 
              backgroundColor: '#000', 
              borderRadius: '5px',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold'
            }}>
              NZ
            </span>
            New Zealand Players ({newZealandPlayers.length})
          </h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {newZealandPlayers.map((player, index) => (
              <li key={index} style={{ 
                padding: '12px', 
                marginBottom: '8px', 
                backgroundColor: '#f9f9f9', 
                borderRadius: '5px',
                borderLeft: '3px solid #000'
              }}>
                <strong>{player.profile.name}</strong>
                <div style={{ fontSize: '0.9em', color: '#666', marginTop: '5px' }}>
                  {player.profile.role} | Runs: {player.profile.batting.runs} | 
                  {player.profile.bowling.wickets > 0 && ` Wickets: ${player.profile.bowling.wickets}`}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Match Performance Comparison */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #4a90e2', paddingBottom: '10px' }}>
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
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Career Statistics Comparison */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #ffc658', paddingBottom: '10px' }}>
          Career Statistics Comparison
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={careerComparison}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Australia" fill="#ffd700" />
            <Bar dataKey="New Zealand" fill="#000" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Individual Batting Performance */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #82ca9d', paddingBottom: '10px' }}>
          Individual Batting Performance
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px' }}>
          <div>
            <h3 style={{ color: '#ffd700', marginBottom: '15px' }}>Australia Batsmen</h3>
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
            <h3 style={{ color: '#000', marginBottom: '15px' }}>New Zealand Batsmen</h3>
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

      {/* Individual Bowling Performance */}
      {australiaBowlingData.length > 0 || newZealandBowlingData.length > 0 && (
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '25px', 
          borderRadius: '10px', 
          marginBottom: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #ff6b6b', paddingBottom: '10px' }}>
            Individual Bowling Performance
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px' }}>
            {australiaBowlingData.length > 0 && (
              <div>
                <h3 style={{ color: '#ffd700', marginBottom: '15px' }}>Australia Bowlers</h3>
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
                <h3 style={{ color: '#000', marginBottom: '15px' }}>New Zealand Bowlers</h3>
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

      {/* Performance Analysis & Comments */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #e74c3c', paddingBottom: '10px' }}>
          Performance Analysis & Comments
        </h2>
        
        {performanceAnalysis.map((analysis, index) => (
          <div key={index} style={{ 
            marginBottom: '20px', 
            padding: '20px', 
            backgroundColor: analysis.winner === 'Australia' ? '#fff3cd' : '#e0e0e0',
            borderRadius: '8px',
            borderLeft: `5px solid ${analysis.winner === 'Australia' ? '#ffd700' : '#000'}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h3 style={{ color: '#333', margin: 0 }}>{analysis.category} Analysis</h3>
              <span style={{ 
                padding: '5px 15px', 
                backgroundColor: analysis.winner === 'Australia' ? '#ffd700' : '#000',
                color: analysis.winner === 'Australia' ? '#000' : '#fff',
                borderRadius: '20px',
                fontSize: '0.9em',
                fontWeight: 'bold'
              }}>
                {analysis.winner} Advantage
              </span>
            </div>
            <p style={{ color: '#333', lineHeight: '1.8', margin: 0 }}>
              {analysis.comment}
            </p>
          </div>
        ))}

        {/* Summary */}
        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          backgroundColor: '#e3f2fd', 
          borderRadius: '8px',
          borderLeft: '5px solid #2196f3'
        }}>
          <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>📊 Summary & Key Insights</h3>
          <ul style={{ lineHeight: '1.8', color: '#333', paddingLeft: '20px' }}>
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
