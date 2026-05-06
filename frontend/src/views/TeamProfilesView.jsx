import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function TeamProfiles({ australiaPlayers, newZealandPlayers, indiaPlayers = [] }) {
  const COLORS = ['#ffd700', '#000', '#8884d8', '#82ca9d', '#ff6b6b', '#9b59b6'];

  // Calculate team statistics
  const calculateTeamStats = (players) => {
    const totalRuns = players.reduce((sum, p) => sum + p.profile.batting.runs, 0);
    const totalBalls = players.reduce((sum, p) => sum + p.profile.batting.balls, 0);
    const totalWickets = players.reduce((sum, p) => sum + p.profile.bowling.wickets, 0);
    const totalOvers = players.reduce((sum, p) => sum + p.profile.bowling.overs, 0);
    const totalRunsConceded = players.reduce((sum, p) => sum + p.profile.bowling.runs, 0);
    
    const avgStrikeRate = players.reduce((sum, p) => sum + p.profile.batting.strikeRate, 0) / players.length;
    const avgEconomy = totalOvers > 0 ? totalRunsConceded / totalOvers : 0;
    
    // Career stats aggregation
    const totalCareerRuns = players.reduce((sum, p) => {
      return sum + (p.profile.careerStats.test?.runs || 0) + 
                    (p.profile.careerStats.odi?.runs || 0) + 
                    (p.profile.careerStats.t20i?.runs || 0);
    }, 0);
    
    const totalCareerWickets = players.reduce((sum, p) => {
      return sum + (p.profile.careerStats.test?.wickets || 0) + 
                    (p.profile.careerStats.odi?.wickets || 0) + 
                    (p.profile.careerStats.t20i?.wickets || 0);
    }, 0);

    return {
      totalRuns,
      totalBalls,
      totalWickets,
      totalOvers,
      totalRunsConceded,
      avgStrikeRate: avgStrikeRate.toFixed(2),
      avgEconomy: avgEconomy.toFixed(2),
      totalCareerRuns,
      totalCareerWickets,
      playerCount: players.length
    };
  };

  const australiaStats = calculateTeamStats(australiaPlayers);
  const newZealandStats = calculateTeamStats(newZealandPlayers);
  const indiaStats = calculateTeamStats(indiaPlayers);

  // Team comparison data
  const teamComparison = [
    { 
      category: 'Match Runs', 
      Australia: australiaStats.totalRuns, 
      'New Zealand': newZealandStats.totalRuns,
      India: indiaStats.totalRuns
    },
    { 
      category: 'Match Wickets', 
      Australia: australiaStats.totalWickets, 
      'New Zealand': newZealandStats.totalWickets,
      India: indiaStats.totalWickets
    },
    { 
      category: 'Avg Strike Rate', 
      Australia: parseFloat(australiaStats.avgStrikeRate), 
      'New Zealand': parseFloat(newZealandStats.avgStrikeRate),
      India: parseFloat(indiaStats.avgStrikeRate)
    },
    { 
      category: 'Avg Economy', 
      Australia: parseFloat(australiaStats.avgEconomy), 
      'New Zealand': parseFloat(newZealandStats.avgEconomy),
      India: parseFloat(indiaStats.avgEconomy)
    }
  ];

  // Career comparison
  const careerComparison = [
    { 
      category: 'Career Runs', 
      Australia: australiaStats.totalCareerRuns, 
      'New Zealand': newZealandStats.totalCareerRuns,
      India: indiaStats.totalCareerRuns
    },
    { 
      category: 'Career Wickets', 
      Australia: australiaStats.totalCareerWickets, 
      'New Zealand': newZealandStats.totalCareerWickets,
      India: indiaStats.totalCareerWickets
    }
  ];

  // Player roles distribution
  const australiaRoles = australiaPlayers.map(p => ({
    name: p.profile.name,
    value: 1,
    role: p.profile.role.includes('Batsman') ? 'Batsman' : 'All-rounder'
  }));

  const newZealandRoles = newZealandPlayers.map(p => ({
    name: p.profile.name,
    value: 1,
    role: p.profile.role.includes('Bowler') ? 'Bowler' : 'All-rounder'
  }));

  const indiaRoles = indiaPlayers.map(p => ({
    name: p.profile.name,
    value: 1,
    role: p.profile.role.includes('Batsman') ? 'Batsman' : p.profile.role.includes('Bowler') ? 'Bowler' : 'All-rounder'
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
          Team Profiles
        </h1>
        <p style={{ color: '#666', fontSize: '1.2em' }}>
          Comprehensive team statistics and analysis
        </p>
      </div>

      {/* Team Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px', marginBottom: '30px' }}>
        {/* Australia Team Card */}
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '30px', 
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderTop: '5px solid #ffd700'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ 
              width: '80px', 
              height: '50px', 
              backgroundColor: '#ffd700', 
              borderRadius: '5px',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000',
              fontWeight: 'bold',
              fontSize: '24px'
            }}>
              AUS
            </div>
            <h2 style={{ color: '#333', margin: 0, fontSize: '2em' }}>Australia</h2>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: '#555', marginBottom: '15px' }}>Team Composition</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {australiaPlayers.map((player, index) => (
                <div key={index} style={{ 
                  padding: '10px', 
                  backgroundColor: '#f9f9f9', 
                  borderRadius: '5px',
                  borderLeft: '3px solid #ffd700'
                }}>
                  <strong>{player.profile.name}</strong>
                  <div style={{ fontSize: '0.9em', color: '#666' }}>{player.profile.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {australiaStats.totalRuns}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Total Runs</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {australiaStats.avgStrikeRate}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Strike Rate</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ff6b6b' }}>
                {australiaStats.totalWickets}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Total Wickets</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ff6b6b' }}>
                {australiaStats.avgEconomy}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Economy</div>
            </div>
          </div>

          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#fff3cd', borderRadius: '8px' }}>
            <strong>Career Totals:</strong> {australiaStats.totalCareerRuns.toLocaleString()} runs, {australiaStats.totalCareerWickets} wickets
          </div>
        </div>

        {/* New Zealand Team Card */}
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '30px', 
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          borderTop: '5px solid #000'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ 
              width: '80px', 
              height: '50px', 
              backgroundColor: '#000', 
              borderRadius: '5px',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: '24px'
            }}>
              NZ
            </div>
            <h2 style={{ color: '#333', margin: 0, fontSize: '2em' }}>New Zealand</h2>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: '#555', marginBottom: '15px' }}>Team Composition</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {newZealandPlayers.map((player, index) => (
                <div key={index} style={{ 
                  padding: '10px', 
                  backgroundColor: '#f9f9f9', 
                  borderRadius: '5px',
                  borderLeft: '3px solid #000'
                }}>
                  <strong>{player.profile.name}</strong>
                  <div style={{ fontSize: '0.9em', color: '#666' }}>{player.profile.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {newZealandStats.totalRuns}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Total Runs</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {newZealandStats.avgStrikeRate}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Strike Rate</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ff6b6b' }}>
                {newZealandStats.totalWickets}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Total Wickets</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ff6b6b' }}>
                {newZealandStats.avgEconomy}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Economy</div>
            </div>
          </div>

          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e0e0e0', borderRadius: '8px' }}>
            <strong>Career Totals:</strong> {newZealandStats.totalCareerRuns.toLocaleString()} runs, {newZealandStats.totalCareerWickets} wickets
          </div>
        </div>

        {/* India Team Card */}
        {indiaPlayers.length > 0 && (
          <div style={{ 
            backgroundColor: '#fff', 
            padding: '30px', 
            borderRadius: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            borderTop: '5px solid #FF6B35'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ 
                width: '80px', 
                height: '50px', 
                backgroundColor: '#FF6B35', 
                borderRadius: '5px',
                marginRight: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: '24px'
              }}>
                IND
              </div>
              <h2 style={{ color: '#333', margin: 0, fontSize: '2em' }}>India</h2>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ color: '#555', marginBottom: '15px' }}>Team Composition</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {indiaPlayers.map((player, index) => (
                  <div key={index} style={{ 
                    padding: '10px', 
                    backgroundColor: '#f9f9f9', 
                    borderRadius: '5px',
                    borderLeft: '3px solid #FF6B35'
                  }}>
                    <strong>{player.profile.name}</strong>
                    <div style={{ fontSize: '0.9em', color: '#666' }}>{player.profile.role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                  {indiaStats.totalRuns}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Total Runs</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                  {indiaStats.avgStrikeRate}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Strike Rate</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ff6b6b' }}>
                  {indiaStats.totalWickets}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Total Wickets</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ff6b6b' }}>
                  {indiaStats.avgEconomy}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Economy</div>
              </div>
            </div>

            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#ffe5d9', borderRadius: '8px' }}>
              <strong>Career Totals:</strong> {indiaStats.totalCareerRuns.toLocaleString()} runs, {indiaStats.totalCareerWickets} wickets
            </div>
          </div>
        )}
      </div>

      {/* Team Comparison Charts */}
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
            <Bar dataKey="India" fill="#FF6B35" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Career Comparison */}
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
            <Bar dataKey="India" fill="#FF6B35" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Team Strengths Analysis */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #82ca9d', paddingBottom: '10px' }}>
          Team Strengths & Analysis
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
          {/* Australia Strengths */}
          <div style={{ padding: '20px', backgroundColor: '#fff3cd', borderRadius: '8px', borderLeft: '5px solid #ffd700' }}>
            <h3 style={{ color: '#333', marginBottom: '15px' }}>🇦🇺 Australia - Strengths</h3>
            <ul style={{ lineHeight: '1.8', color: '#333' }}>
              <li><strong>Batting Power:</strong> Higher total runs ({australiaStats.totalRuns} vs {newZealandStats.totalRuns})</li>
              <li><strong>Strike Rate:</strong> Better average strike rate ({australiaStats.avgStrikeRate} vs {newZealandStats.avgStrikeRate})</li>
              <li><strong>Career Runs:</strong> {australiaStats.totalCareerRuns.toLocaleString()} total career runs</li>
              <li><strong>Team Focus:</strong> Batting-oriented with strong run-scoring capability</li>
            </ul>
          </div>

          {/* New Zealand Strengths */}
          <div style={{ padding: '20px', backgroundColor: '#e0e0e0', borderRadius: '8px', borderLeft: '5px solid #000' }}>
            <h3 style={{ color: '#333', marginBottom: '15px' }}>🇳🇿 New Zealand - Strengths</h3>
            <ul style={{ lineHeight: '1.8', color: '#333' }}>
              <li><strong>Bowling Depth:</strong> More wickets taken ({newZealandStats.totalWickets} vs {australiaStats.totalWickets})</li>
              <li><strong>Economy:</strong> Better average economy ({newZealandStats.avgEconomy} vs {australiaStats.avgEconomy})</li>
              <li><strong>Career Wickets:</strong> {newZealandStats.totalCareerWickets} total career wickets</li>
              <li><strong>Team Focus:</strong> Bowling-oriented with strong wicket-taking capability</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Match Summary */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #e74c3c', paddingBottom: '10px' }}>
          Match Summary
        </h2>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f9f9f9', 
          borderRadius: '8px',
          lineHeight: '1.8'
        }}>
          <p style={{ color: '#333', marginBottom: '10px' }}>
            <strong>Match:</strong> New Zealand vs Australia - First T20I (T20I No. 1)
          </p>
          <p style={{ color: '#333', marginBottom: '10px' }}>
            <strong>Date:</strong> February 17, 2005
          </p>
          <p style={{ color: '#333', marginBottom: '10px' }}>
            <strong>Venue:</strong> Eden Park, Auckland
          </p>
          <p style={{ color: '#333', marginBottom: '10px' }}>
            <strong>Result:</strong> Australia won by 44 runs
          </p>
          <p style={{ color: '#333', marginBottom: '10px' }}>
            <strong>Key Insight:</strong> Australia's superior batting performance ({australiaStats.totalRuns} runs) 
            overcame New Zealand's bowling strength ({newZealandStats.totalWickets} wickets), resulting in a 44-run victory.
          </p>
        </div>
      </div>
    </div>
  );
}



