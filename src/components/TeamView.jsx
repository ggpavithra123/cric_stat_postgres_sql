import { useState } from 'react';
import PlayerProfile from './PlayerProfile';

export default function TeamView({ 
  australiaPlayers, 
  newZealandPlayers 
}) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  if (selectedPlayer) {
    return (
      <div>
        <button
          onClick={() => setSelectedPlayer(null)}
          style={{
            margin: '20px',
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#333',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ← Back to Teams
        </button>
        <PlayerProfile
          profile={selectedPlayer.profile}
          battingData={selectedPlayer.battingData}
          matchPerformance={selectedPlayer.matchPerformance}
          careerComparison={selectedPlayer.careerComparison}
        />
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1600px', margin: '0 auto', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '40px', fontSize: '2.5em' }}>
        Team Profiles
      </h1>

      {/* Australia Team */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '30px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: '25px',
          borderBottom: '3px solid #ffd700',
          paddingBottom: '15px'
        }}>
          <div style={{ 
            width: '60px', 
            height: '40px', 
            backgroundColor: '#ffd700', 
            borderRadius: '5px',
            marginRight: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#000',
            fontWeight: 'bold',
            fontSize: '20px'
          }}>
            AUS
          </div>
          <h2 style={{ color: '#333', margin: 0, fontSize: '2em' }}>
            Australia - Batsmen
          </h2>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {australiaPlayers.map((player, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlayer(player)}
              style={{
                padding: '25px',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                cursor: 'pointer',
                border: '2px solid #ffd700',
                transition: 'all 0.3s',
                hover: { transform: 'translateY(-5px)', boxShadow: '0 5px 15px rgba(0,0,0,0.2)' }
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <h3 style={{ color: '#333', marginBottom: '15px', fontSize: '1.5em' }}>
                {player.profile.name}
              </h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>
                <strong>Role:</strong> {player.profile.role}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
                <div>
                  <div style={{ fontSize: '1.8em', fontWeight: 'bold', color: '#82ca9d' }}>
                    {player.profile.batting.runs}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9em' }}>Match Runs</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.8em', fontWeight: 'bold', color: '#82ca9d' }}>
                    {player.profile.batting.strikeRate.toFixed(0)}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9em' }}>Strike Rate</div>
                </div>
              </div>
              <div style={{ 
                marginTop: '15px', 
                padding: '10px', 
                backgroundColor: '#fff', 
                borderRadius: '5px',
                textAlign: 'center',
                color: '#888',
                fontSize: '0.9em'
              }}>
                Click to view full profile →
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Zealand Team */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '30px', 
        borderRadius: '10px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: '25px',
          borderBottom: '3px solid #000',
          paddingBottom: '15px'
        }}>
          <div style={{ 
            width: '60px', 
            height: '40px', 
            backgroundColor: '#000', 
            borderRadius: '5px',
            marginRight: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '20px'
          }}>
            NZ
          </div>
          <h2 style={{ color: '#333', margin: 0, fontSize: '2em' }}>
            New Zealand - Bowlers
          </h2>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {newZealandPlayers.map((player, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlayer(player)}
              style={{
                padding: '25px',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                cursor: 'pointer',
                border: '2px solid #000',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <h3 style={{ color: '#333', marginBottom: '15px', fontSize: '1.5em' }}>
                {player.profile.name}
              </h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>
                <strong>Role:</strong> {player.profile.role}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
                <div>
                  <div style={{ fontSize: '1.8em', fontWeight: 'bold', color: '#ff6b6b' }}>
                    {player.profile.bowling.wickets}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9em' }}>Match Wickets</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.8em', fontWeight: 'bold', color: '#ff6b6b' }}>
                    {player.profile.bowling.economy.toFixed(1)}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9em' }}>Economy Rate</div>
                </div>
              </div>
              <div style={{ 
                marginTop: '15px', 
                padding: '10px', 
                backgroundColor: '#fff', 
                borderRadius: '5px',
                textAlign: 'center',
                color: '#888',
                fontSize: '0.9em'
              }}>
                Click to view full profile →
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}






















