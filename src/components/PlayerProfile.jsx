import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function PlayerProfile({ profile, battingData, matchPerformance, careerComparison }) {
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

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
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #82ca9d', paddingBottom: '10px' }}>
          {profile.bowling.wickets > 0 && profile.batting.runs < 20 ? 'Batting Performance (This Match)' : 'Batting Performance (This Match)'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
          <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
              {profile.batting.runs}
            </div>
            <div style={{ color: '#666', fontSize: '0.9em' }}>Runs</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
              {profile.batting.balls}
            </div>
            <div style={{ color: '#666', fontSize: '0.9em' }}>Balls</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
              {profile.batting.strikeRate.toFixed(2)}
            </div>
            <div style={{ color: '#666', fontSize: '0.9em' }}>Strike Rate</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
              {profile.batting.fours}
            </div>
            <div style={{ color: '#666', fontSize: '0.9em' }}>Fours</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#82ca9d' }}>
              {profile.batting.sixes}
            </div>
            <div style={{ color: '#666', fontSize: '0.9em' }}>Sixes</div>
          </div>
        </div>

        {/* Match Performance Bar Chart */}
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ color: '#555', marginBottom: '15px' }}>Match Performance Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={matchPerformance}>
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bowling Performance */}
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
        {profile.bowling.wickets === 0 ? (
          <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ color: '#666', fontSize: '1.1em' }}>
              Did not bowl in this match
            </p>
          </div>
        ) : (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px' }}>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: profile.bowling.wickets > 0 && profile.batting.runs < 20 ? '#fff3cd' : '#f9f9f9', borderRadius: '8px', border: profile.bowling.wickets > 0 && profile.batting.runs < 20 ? '2px solid #ff6b6b' : 'none' }}>
                <div style={{ fontSize: '2.5em', fontWeight: 'bold', color: profile.bowling.wickets > 0 && profile.batting.runs < 20 ? '#ff6b6b' : '#8884d8' }}>
                  {profile.bowling.wickets}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em', fontWeight: 'bold' }}>Wickets</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling.runs}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Runs Conceded</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling.overs}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Overs</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling.economy.toFixed(2)}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Economy Rate</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#8884d8' }}>
                  {profile.bowling.average.toFixed(2)}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Bowling Avg</div>
              </div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ color: '#666', fontSize: '1.1em' }}>
                <strong>Best Figures:</strong> {profile.bowling.bestFigures}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Career Statistics */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '25px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '20px', borderBottom: '2px solid #ffc658', paddingBottom: '10px' }}>
          Career Statistics
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          {/* Test Stats */}
          <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <h3 style={{ color: '#333', marginBottom: '15px' }}>Test Cricket</h3>
            <div style={{ lineHeight: '1.8' }}>
              <div><strong>Matches:</strong> {profile.careerStats.test.matches}</div>
              <div><strong>Runs:</strong> {profile.careerStats.test.runs.toLocaleString()}</div>
              <div><strong>Average:</strong> {profile.careerStats.test.average}</div>
              <div><strong>Centuries:</strong> {profile.careerStats.test.centuries}</div>
              <div><strong>Half-Centuries:</strong> {profile.careerStats.test.halfCenturies}</div>
              <div><strong>Highest Score:</strong> {profile.careerStats.test.highestScore}</div>
              {profile.careerStats.test.wickets !== undefined && (
                <>
                  <div style={{ marginTop: '10px', borderTop: '1px solid #ddd', paddingTop: '10px' }}>
                    <strong>Wickets:</strong> {profile.careerStats.test.wickets}
                  </div>
                  {profile.careerStats.test.bowlingAverage && (
                    <div><strong>Bowling Avg:</strong> {profile.careerStats.test.bowlingAverage}</div>
                  )}
                  {profile.careerStats.test.bestBowling && (
                    <div><strong>Best Bowling:</strong> {profile.careerStats.test.bestBowling}</div>
                  )}
                  {profile.careerStats.test.economy && (
                    <div><strong>Economy:</strong> {profile.careerStats.test.economy}</div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* ODI Stats */}
          <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <h3 style={{ color: '#333', marginBottom: '15px' }}>ODI Cricket</h3>
            <div style={{ lineHeight: '1.8' }}>
              <div><strong>Matches:</strong> {profile.careerStats.odi.matches}</div>
              <div><strong>Runs:</strong> {profile.careerStats.odi.runs.toLocaleString()}</div>
              <div><strong>Average:</strong> {profile.careerStats.odi.average}</div>
              <div><strong>Centuries:</strong> {profile.careerStats.odi.centuries}</div>
              <div><strong>Half-Centuries:</strong> {profile.careerStats.odi.halfCenturies}</div>
              <div><strong>Highest Score:</strong> {profile.careerStats.odi.highestScore}</div>
              {profile.careerStats.odi.wickets !== undefined && (
                <>
                  <div style={{ marginTop: '10px', borderTop: '1px solid #ddd', paddingTop: '10px' }}>
                    <strong>Wickets:</strong> {profile.careerStats.odi.wickets}
                  </div>
                  {profile.careerStats.odi.bowlingAverage && (
                    <div><strong>Bowling Avg:</strong> {profile.careerStats.odi.bowlingAverage}</div>
                  )}
                  {profile.careerStats.odi.bestBowling && (
                    <div><strong>Best Bowling:</strong> {profile.careerStats.odi.bestBowling}</div>
                  )}
                  {profile.careerStats.odi.economy && (
                    <div><strong>Economy:</strong> {profile.careerStats.odi.economy}</div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* T20I Stats */}
          <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <h3 style={{ color: '#333', marginBottom: '15px' }}>T20I Cricket</h3>
            <div style={{ lineHeight: '1.8' }}>
              <div><strong>Matches:</strong> {profile.careerStats.t20i.matches}</div>
              <div><strong>Runs:</strong> {profile.careerStats.t20i.runs}</div>
              <div><strong>Average:</strong> {profile.careerStats.t20i.average}</div>
              <div><strong>Centuries:</strong> {profile.careerStats.t20i.centuries}</div>
              <div><strong>Half-Centuries:</strong> {profile.careerStats.t20i.halfCenturies}</div>
              <div><strong>Highest Score:</strong> {profile.careerStats.t20i.highestScore}</div>
              {profile.careerStats.t20i.wickets !== undefined && (
                <>
                  <div style={{ marginTop: '10px', borderTop: '1px solid #ddd', paddingTop: '10px' }}>
                    <strong>Wickets:</strong> {profile.careerStats.t20i.wickets}
                  </div>
                  {profile.careerStats.t20i.bowlingAverage && (
                    <div><strong>Bowling Avg:</strong> {profile.careerStats.t20i.bowlingAverage}</div>
                  )}
                  {profile.careerStats.t20i.bestBowling && (
                    <div><strong>Best Bowling:</strong> {profile.careerStats.t20i.bestBowling}</div>
                  )}
                  {profile.careerStats.t20i.economy && (
                    <div><strong>Economy:</strong> {profile.careerStats.t20i.economy}</div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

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
}

