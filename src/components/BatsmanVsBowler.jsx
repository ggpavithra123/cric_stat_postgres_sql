import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function BatsmanVsBowler({ batsmen, bowlers }) {
  // Calculate matchup scores
  const calculateMatchupScore = (batsman, bowler) => {
    // Factors to consider:
    // 1. Batsman strike rate vs Bowler economy (higher strike rate, lower economy = advantage batsman)
    // 2. Batsman runs vs Bowler wickets (more runs, fewer wickets = advantage batsman)
    // 3. Batsman average vs Bowler average (higher batting avg, higher bowling avg = advantage batsman)
    
    const strikeRateAdvantage = batsman.batting.strikeRate / bowler.bowling.economy;
    const runsAdvantage = batsman.batting.runs / (bowler.bowling.wickets + 1); // +1 to avoid division by zero
    const averageAdvantage = batsman.batting.average / (bowler.bowling.average || 1);
    
    // Weighted score
    const totalScore = (strikeRateAdvantage * 0.4) + (runsAdvantage * 0.4) + (averageAdvantage * 0.2);
    
    return {
      batsman: batsman.name,
      bowler: bowler.name,
      score: totalScore,
      strikeRateAdvantage: strikeRateAdvantage.toFixed(2),
      runsAdvantage: runsAdvantage.toFixed(2),
      averageAdvantage: averageAdvantage.toFixed(2)
    };
  };

  // Generate all matchups
  const matchups = [];
  batsmen.forEach(batsman => {
    bowlers.forEach(bowler => {
      matchups.push(calculateMatchupScore(batsman, bowler));
    });
  });

  // Sort matchups by score (highest first = best for batsman)
  matchups.sort((a, b) => b.score - a.score);

  // Prepare data for charts
  const batsmanComparison = batsmen.map(b => ({
    name: b.name,
    runs: b.batting.runs,
    strikeRate: b.batting.strikeRate,
    average: b.batting.average,
    fours: b.batting.fours,
    sixes: b.batting.sixes
  }));

  const bowlerComparison = bowlers.map(b => ({
    name: b.name,
    wickets: b.bowling.wickets,
    economy: b.bowling.economy,
    average: b.bowling.average,
    runs: b.bowling.runs
  }));

  // Radar chart data for each batsman
  const batsmanRadarData = batsmen.map(batsman => ({
    batsman: batsman.name,
    runs: (batsman.batting.runs / 100) * 10, // Normalized to 0-10 scale
    strikeRate: (batsman.batting.strikeRate / 200) * 10,
    average: (batsman.batting.average / 100) * 10,
    fours: batsman.batting.fours,
    sixes: batsman.batting.sixes
  }));

  const bowlerRadarData = bowlers.map(bowler => ({
    bowler: bowler.name,
    wickets: bowler.bowling.wickets * 5, // Scale up for visibility
    economy: (20 - bowler.bowling.economy) * 2, // Lower economy is better, so invert
    average: (50 - bowler.bowling.average) * 0.5, // Lower average is better
    runs: (50 - bowler.bowling.runs / 10) // Lower runs is better
  }));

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
          Batsmen vs Bowlers Analysis
        </h1>
        <p style={{ color: '#666', fontSize: '1.2em' }}>
          Statistical comparison and matchup recommendations
        </p>
      </div>

      {/* Batsmen Overview */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #82ca9d', paddingBottom: '10px' }}>
          Batsmen Performance Metrics
        </h2>
        <ResponsiveContainer width="100%" height={350}>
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

      {/* Bowlers Overview */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #ff6b6b', paddingBottom: '10px' }}>
          Bowlers Performance Metrics
        </h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={bowlerComparison}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="wickets" fill="#ff6b6b" name="Wickets" />
            <Bar dataKey="economy" fill="#9b59b6" name="Economy Rate" />
            <Bar dataKey="average" fill="#e74c3c" name="Bowling Average" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Matchup Analysis */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #4a90e2', paddingBottom: '10px' }}>
          Matchup Analysis & Recommendations
        </h2>
        
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ color: '#555', marginBottom: '15px' }}>Matchup Scores (Higher = Better for Batsman)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
            {matchups.map((matchup, index) => {
              const scorePercentage = (matchup.score / matchups[0].score) * 100;
              const isBest = index === 0;
              return (
                <div
                  key={index}
                  style={{
                    padding: '20px',
                    backgroundColor: isBest ? '#e8f5e9' : '#f9f9f9',
                    borderRadius: '8px',
                    border: isBest ? '3px solid #4caf50' : '1px solid #ddd'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <div>
                      <strong style={{ color: '#333', fontSize: '1.1em' }}>
                        {matchup.batsman} vs {matchup.bowler}
                      </strong>
                      {isBest && (
                        <span style={{ 
                          marginLeft: '10px', 
                          padding: '3px 8px', 
                          backgroundColor: '#4caf50', 
                          color: '#fff', 
                          borderRadius: '3px',
                          fontSize: '0.8em',
                          fontWeight: 'bold'
                        }}>
                          BEST MATCHUP
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: isBest ? '#4caf50' : '#666' }}>
                      {matchup.score.toFixed(2)}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.9em', color: '#666', lineHeight: '1.6' }}>
                    <div>Strike Rate Advantage: {matchup.strikeRateAdvantage}</div>
                    <div>Runs Advantage: {matchup.runsAdvantage}</div>
                    <div>Average Advantage: {matchup.averageAdvantage}</div>
                  </div>
                  <div style={{ 
                    marginTop: '10px', 
                    height: '8px', 
                    backgroundColor: '#e0e0e0', 
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{ 
                      height: '100%', 
                      width: `${scorePercentage}%`, 
                      backgroundColor: isBest ? '#4caf50' : '#8884d8',
                      transition: 'width 0.3s'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommendations */}
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#e3f2fd', 
          borderRadius: '8px',
          borderLeft: '5px solid #2196f3'
        }}>
          <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>💡 Strategic Recommendations</h3>
          <div style={{ lineHeight: '1.8', color: '#333' }}>
            <p style={{ marginBottom: '10px' }}>
              <strong>Best Batsman-Bowler Matchup:</strong> {matchups[0].batsman} vs {matchups[0].bowler} 
              (Score: {matchups[0].score.toFixed(2)})
            </p>
            <p style={{ marginBottom: '10px' }}>
              <strong>Analysis:</strong> {matchups[0].batsman} has the highest advantage against {matchups[0].bowler} 
              due to superior strike rate ({batsmen.find(b => b.name === matchups[0].batsman)?.batting.strikeRate.toFixed(1)}) 
              compared to {matchups[0].bowler}'s economy rate ({bowlers.find(b => b.name === matchups[0].bowler)?.bowling.economy.toFixed(1)}).
            </p>
            <p style={{ marginBottom: '10px' }}>
              <strong>Key Factors:</strong>
            </p>
            <ul style={{ marginLeft: '20px', marginBottom: '10px' }}>
              <li>Batsman Strike Rate vs Bowler Economy Rate</li>
              <li>Runs scored vs Wickets taken</li>
              <li>Batting Average vs Bowling Average</li>
            </ul>
            <p>
              <strong>Recommendation:</strong> Use {matchups[0].batsman} when facing {matchups[0].bowler} for optimal 
              batting performance. Consider {matchups[matchups.length - 1].batsman} as an alternative against 
              {matchups[matchups.length - 1].bowler} if {matchups[0].batsman} is unavailable.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Comparison Table */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #ffc658', paddingBottom: '10px' }}>
          Detailed Statistics Comparison
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
          {/* Batsmen Stats */}
          <div>
            <h3 style={{ color: '#82ca9d', marginBottom: '15px' }}>Batsmen Statistics</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                  <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Batsman</th>
                  <th style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>Runs</th>
                  <th style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>SR</th>
                  <th style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>Avg</th>
                </tr>
              </thead>
              <tbody>
                {batsmen.map((batsman, index) => (
                  <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#fff' : '#f9f9f9' }}>
                    <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>{batsman.name}</td>
                    <td style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>{batsman.batting.runs}</td>
                    <td style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>{batsman.batting.strikeRate.toFixed(1)}</td>
                    <td style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>{batsman.batting.average.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bowlers Stats */}
          <div>
            <h3 style={{ color: '#ff6b6b', marginBottom: '15px' }}>Bowlers Statistics</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                  <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Bowler</th>
                  <th style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>Wkts</th>
                  <th style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>Econ</th>
                  <th style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>Avg</th>
                </tr>
              </thead>
              <tbody>
                {bowlers.map((bowler, index) => (
                  <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#fff' : '#f9f9f9' }}>
                    <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>{bowler.name}</td>
                    <td style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>{bowler.bowling.wickets}</td>
                    <td style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>{bowler.bowling.economy.toFixed(1)}</td>
                    <td style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>{bowler.bowling.average.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}






















