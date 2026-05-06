import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function PlayerProfileView({ profile, battingData, matchPerformance, careerComparison }) {
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

  // Safety check
  if (!profile) {
    console.error('PlayerProfileView: No profile data provided');
    return (
      <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '10px', margin: '20px' }}>
        <h2 style={{ color: '#ef4444' }}>Error: No profile data available</h2>
        <p style={{ color: '#666' }}>Please try selecting a different player.</p>
      </div>
    );
  }

  console.log('PlayerProfileView rendering with profile:', profile);
  console.log('Profile name:', profile.name);
  console.log('Profile careerStats:', profile.careerStats);
  console.log('Profile batting:', profile.batting);
  console.log('Profile bowling:', profile.bowling);
  console.log('matchPerformance:', matchPerformance);
  console.log('battingData:', battingData);
  console.log('careerComparison:', careerComparison);

  try {
    return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '30px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#333', marginBottom: '10px', fontSize: '2.5em' }}>
          {profile.name}
        </h1>
        <p style={{ color: '#666', fontSize: '1.1em', marginBottom: '5px' }}>
          {profile.fullName}
        </p>
        <p style={{ color: '#888', fontSize: '0.9em' }}>
          {profile.role} | Born: {profile.dateOfBirth} | {profile.placeOfBirth}
        </p>
      </div>

      {/* Match Information */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #8884d8', paddingBottom: '10px' }}>
          Match Information
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
          <div>
            <strong style={{ color: '#555' }}>Date:</strong> {profile.match.date}
          </div>
          <div>
            <strong style={{ color: '#555' }}>Venue:</strong> {profile.match.venue}
          </div>
          <div>
            <strong style={{ color: '#555' }}>Format:</strong> {profile.match.format}
          </div>
          <div>
            <strong style={{ color: '#555' }}>Opponent:</strong> {profile.match.opponent}
          </div>
          <div>
            <strong style={{ color: '#555' }}>Result:</strong> {profile.match.result}
          </div>
          <div>
            <strong style={{ color: '#555' }}>Special:</strong> {profile.match.matchNumber}
          </div>
          {profile.match.playerOfTheMatch && (
            <div style={{ 
              backgroundColor: '#ffd700', 
              padding: '10px', 
              borderRadius: '5px', 
              fontWeight: 'bold',
              color: '#333'
            }}>
              🏆 Player of the Match
            </div>
          )}
        </div>
      </div>

      {/* Batting Performance */}
      {profile.batting && (
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '25px', 
          borderRadius: '10px', 
          marginBottom: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #82ca9d', paddingBottom: '10px' }}>
            Batting Performance (This Match)
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {profile.batting?.runs || 0}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Runs</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {profile.batting?.balls || 0}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Balls</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {profile.batting?.strikeRate ? profile.batting.strikeRate.toFixed(2) : '0.00'}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Strike Rate</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {profile.batting?.fours || 0}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Fours</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
                {profile.batting?.sixes || 0}
              </div>
              <div style={{ color: '#666', fontSize: '0.9em' }}>Sixes</div>
            </div>
          </div>
        </div>
      )}

      {/* Match Performance Bar Chart */}
      {matchPerformance && Array.isArray(matchPerformance) && matchPerformance.length > 0 && (
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '25px', 
          borderRadius: '10px', 
          marginBottom: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #82ca9d', paddingBottom: '10px' }}>
            Match Performance Breakdown
          </h2>
          <div style={{ marginTop: '20px' }}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={matchPerformance}>
                <XAxis dataKey="format" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="runs" fill="#82ca9d" name="Runs" />
                <Bar dataKey="matches" fill="#8884d8" name="Matches" />
                {matchPerformance.some(item => item.wickets !== undefined && item.wickets > 0) && (
                  <Bar dataKey="wickets" fill="#ffc658" name="Wickets" />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Bowling Performance */}
      {profile.bowling && (
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '25px', 
          borderRadius: '10px', 
          marginBottom: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #8884d8', paddingBottom: '10px' }}>
            Bowling Performance (This Match)
          </h2>
          {(profile.bowling?.wickets || 0) === 0 ? (
          <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ color: '#666', fontSize: '1.1em' }}>
              Did not bowl in this match
            </p>
          </div>
        ) : (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px' }}>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: (profile.bowling?.wickets || 0) > 0 && (profile.batting?.runs || 0) < 20 ? '#fff3cd' : '#f9f9f9', borderRadius: '8px', border: (profile.bowling?.wickets || 0) > 0 && (profile.batting?.runs || 0) < 20 ? '2px solid #ff6b6b' : 'none' }}>
                <div style={{ fontSize: '2.5em', fontWeight: 'bold', color: (profile.bowling?.wickets || 0) > 0 && (profile.batting?.runs || 0) < 20 ? '#ff6b6b' : '#8884d8' }}>
                  {profile.bowling?.wickets || 0}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em', fontWeight: 'bold' }}>Wickets</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling?.runs || 0}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Runs Conceded</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling?.overs || 0}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Overs</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling?.economy ? profile.bowling.economy.toFixed(2) : '0.00'}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Economy Rate</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling?.average ? profile.bowling.average.toFixed(2) : '0.00'}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Bowling Avg</div>
              </div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ color: '#666', fontSize: '1.1em' }}>
                <strong>Best Figures:</strong> {profile.bowling?.bestFigures || 'N/A'}
              </p>
            </div>
          </div>
        )}
        </div>
      )}

      {/* Comprehensive Career Statistics Table - ESPNcricinfo Style */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #ffc658', paddingBottom: '10px', fontSize: '1.8em' }}>
          Career Statistics
        </h2>
        
        {/* Batting Statistics Table */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ color: '#555', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>Batting</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95em' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Format</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Mat</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Inns</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>NO</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Runs</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>HS</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Avg</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>BF</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>SR</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>100</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333' }}>50</th>
                </tr>
              </thead>
              <tbody>
                {profile.careerStats?.test && (
                  <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>Test</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.matches || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.innings || profile.careerStats.test.matches * 1.6 || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.notOuts || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.runs ? profile.careerStats.test.runs.toLocaleString() : 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.highestScore || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.average || '0.00'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.ballsFaced || profile.careerStats.test.runs * 1.5 || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.strikeRate || profile.careerStats.test.scoringRate || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.centuries || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>{profile.careerStats.test.halfCenturies || 0}</td>
                  </tr>
                )}
                {profile.careerStats?.odi && (
                  <tr style={{ borderBottom: '1px solid #dee2e6', backgroundColor: '#f8f9fa' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>ODI</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.matches || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.innings || profile.careerStats.odi.matches * 0.95 || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.notOuts || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.runs ? profile.careerStats.odi.runs.toLocaleString() : 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.highestScore || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.average || '0.00'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.ballsFaced || profile.careerStats.odi.runs * 1.2 || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.strikeRate || profile.careerStats.odi.scoringRate || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.centuries || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>{profile.careerStats.odi.halfCenturies || 0}</td>
                  </tr>
                )}
                {profile.careerStats?.t20i && (
                  <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>T20I</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.matches || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.innings || profile.careerStats.t20i.matches * 0.93 || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.notOuts || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.runs ? profile.careerStats.t20i.runs.toLocaleString() : 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.highestScore || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.average || '0.00'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.ballsFaced || profile.careerStats.t20i.runs * 0.8 || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.strikeRate || profile.careerStats.t20i.scoringRate || '—'}</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.centuries || 0}</td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>{profile.careerStats.t20i.halfCenturies || 0}</td>
                  </tr>
                )}
                {/* Overall Summary Row */}
                {profile.careerStats && (
                  <tr style={{ backgroundColor: '#e7f3ff', borderTop: '2px solid #0066cc', fontWeight: 'bold' }}>
                    <td style={{ padding: '12px', borderRight: '1px solid #dee2e6' }}>Overall</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>
                      {(profile.careerStats.test?.matches || 0) + (profile.careerStats.odi?.matches || 0) + (profile.careerStats.t20i?.matches || 0)}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>
                      {((profile.careerStats.test?.runs || 0) + (profile.careerStats.odi?.runs || 0) + (profile.careerStats.t20i?.runs || 0)).toLocaleString()}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>
                      {Math.max(profile.careerStats.test?.highestScore || 0, profile.careerStats.odi?.highestScore || 0, profile.careerStats.t20i?.highestScore || 0)}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                    <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>
                      {((profile.careerStats.test?.centuries || 0) + (profile.careerStats.odi?.centuries || 0) + (profile.careerStats.t20i?.centuries || 0))}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      {((profile.careerStats.test?.halfCenturies || 0) + (profile.careerStats.odi?.halfCenturies || 0) + (profile.careerStats.t20i?.halfCenturies || 0))}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bowling Statistics Table */}
        {(profile.careerStats?.test?.wickets || profile.careerStats?.odi?.wickets || profile.careerStats?.t20i?.wickets) && (
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: '#555', marginBottom: '15px', fontSize: '1.3em', fontWeight: 'bold' }}>Bowling</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95em' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                    <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Format</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Mat</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Inns</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Balls</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Runs</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Wkts</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>BBI</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>BBM</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Avg</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>Econ</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333', borderRight: '1px solid #dee2e6' }}>SR</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333' }}>5W</th>
                  </tr>
                </thead>
                <tbody>
                  {profile.careerStats?.test?.wickets > 0 && (
                    <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td style={{ padding: '12px', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>Test</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.matches || 0}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.bowlingInnings || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.bowlingOvers ? (profile.careerStats.test.bowlingOvers * 6).toLocaleString() : '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.bowlingRuns || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.wickets || 0}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.bestBowling || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.bowlingAverage || '0.00'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.economy || '0.00'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.test.bowlingStrikeRate || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{profile.careerStats.test.fiveWicketHauls || 0}</td>
                    </tr>
                  )}
                  {profile.careerStats?.odi?.wickets > 0 && (
                    <tr style={{ borderBottom: '1px solid #dee2e6', backgroundColor: '#f8f9fa' }}>
                      <td style={{ padding: '12px', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>ODI</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.matches || 0}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.bowlingInnings || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.bowlingOvers ? (profile.careerStats.odi.bowlingOvers * 6).toLocaleString() : '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.bowlingRuns || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.wickets || 0}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.bestBowling || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.bowlingAverage || '0.00'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.economy || '0.00'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.odi.bowlingStrikeRate || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{profile.careerStats.odi.fiveWicketHauls || 0}</td>
                    </tr>
                  )}
                  {profile.careerStats?.t20i?.wickets > 0 && (
                    <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td style={{ padding: '12px', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>T20I</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.matches || 0}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.bowlingInnings || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.bowlingOvers ? (profile.careerStats.t20i.bowlingOvers * 6).toLocaleString() : '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.bowlingRuns || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.wickets || 0}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.bestBowling || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>—</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.bowlingAverage || '0.00'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.economy || '0.00'}</td>
                      <td style={{ padding: '12px', textAlign: 'center', borderRight: '1px solid #dee2e6' }}>{profile.careerStats.t20i.bowlingStrikeRate || '—'}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{profile.careerStats.t20i.fiveWicketHauls || 0}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Career Comparison Chart */}
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ color: '#555', marginBottom: '15px' }}>Career Statistics by Format</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={careerComparison}>
              <XAxis dataKey="format" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="runs" fill="#8884d8" name="Total Runs" />
              <Bar dataKey="matches" fill="#82ca9d" name="Matches" />
              {careerComparison.some(item => item.wickets !== undefined) && (
                <Bar dataKey="wickets" fill="#ffc658" name="Wickets" />
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Batting Records */}
      {profile.battingRecords && (
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '25px', 
          borderRadius: '10px', 
          marginBottom: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #82ca9d', paddingBottom: '10px' }}>
            Batting Records
          </h2>
          {profile.battingRecords.map((formatRecord, index) => (
            <div key={index} style={{ marginBottom: '25px' }}>
              <h3 style={{ color: '#555', marginBottom: '15px', fontSize: '1.3em' }}>
                {formatRecord.format} Records
              </h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {formatRecord.records.map((record, recordIndex) => (
                  <li key={recordIndex} style={{ 
                    padding: '12px', 
                    marginBottom: '8px', 
                    backgroundColor: '#f9f9f9', 
                    borderRadius: '5px',
                    borderLeft: '4px solid #82ca9d'
                  }}>
                    🏆 {record}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Achievements */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #ffc658', paddingBottom: '10px' }}>
          Career Achievements
        </h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {profile.achievements.map((achievement, index) => (
            <li key={index} style={{ 
              padding: '12px', 
              marginBottom: '10px', 
              backgroundColor: '#f9f9f9', 
              borderRadius: '5px',
              borderLeft: '4px solid #8884d8'
            }}>
              ✓ {achievement}
            </li>
          ))}
        </ul>
      </div>
    </div>
    );
  } catch (error) {
    console.error('Error rendering PlayerProfileView:', error);
    return (
      <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '10px', margin: '20px' }}>
        <h2 style={{ color: '#ef4444' }}>Error Loading Player Profile</h2>
        <p style={{ color: '#666' }}>{error.message}</p>
        <p style={{ color: '#999', fontSize: '0.9em', marginTop: '10px' }}>Please check the browser console for more details.</p>
      </div>
    );
  }
}

