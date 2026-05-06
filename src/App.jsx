import { useState } from 'react';
import PlayerProfile from './components/PlayerProfile';
import Compare from './components/Compare';
import TeamView from './components/TeamView';
import BatsmanVsBowler from './components/BatsmanVsBowler';
import TeamProfiles from './components/TeamProfiles';
import Login from './components/Login';
import {
  rickyPontingProfile,
  pontingBattingData,
  pontingMatchPerformance,
  pontingCareerComparison
} from './data/rickyPontingProfile';
import {
  andrewSymondsProfile,
  symondsBattingData,
  symondsMatchPerformance,
  symondsCareerComparison
} from './data/andrewSymondsProfile';
import {
  kyleMillsProfile,
  millsBowlingData,
  millsMatchPerformance,
  millsCareerComparison
} from './data/kyleMillsProfile';
import {
  chrisCairnsProfile,
  cairnsBowlingData,
  cairnsMatchPerformance,
  cairnsCareerComparison
} from './data/chrisCairnsProfile';
import {
  patCumminsProfile,
  cumminsBowlingData,
  cumminsMatchPerformance,
  cumminsCareerComparison
} from './data/patCumminsProfile';
import {
  travisHeadProfile,
  headBattingData,
  headMatchPerformance,
  headCareerComparison
} from './data/travisHeadProfile';
import {
  kaneWilliamsonProfile,
  williamsonBattingData,
  williamsonMatchPerformance,
  williamsonCareerComparison
} from './data/kaneWilliamsonProfile';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [selectedView, setSelectedView] = useState('teams');

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
    setSelectedView('teams'); // Navigate to teams view after login
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setSelectedView('teams');
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const getCurrentProfile = () => {
    if (selectedView === 'ponting') {
      return {
        profile: rickyPontingProfile,
        battingData: pontingBattingData,
        matchPerformance: pontingMatchPerformance,
        careerComparison: pontingCareerComparison
      };
    } else if (selectedView === 'symonds') {
      return {
        profile: andrewSymondsProfile,
        battingData: symondsBattingData,
        matchPerformance: symondsMatchPerformance,
        careerComparison: symondsCareerComparison
      };
    } else if (selectedView === 'mills') {
      return {
        profile: kyleMillsProfile,
        battingData: millsBowlingData,
        matchPerformance: millsMatchPerformance,
        careerComparison: millsCareerComparison
      };
    } else if (selectedView === 'cairns') {
      return {
        profile: chrisCairnsProfile,
        battingData: cairnsBowlingData,
        matchPerformance: cairnsMatchPerformance,
        careerComparison: cairnsCareerComparison
      };
    } else if (selectedView === 'cummins') {
      return {
        profile: patCumminsProfile,
        battingData: cumminsBowlingData,
        matchPerformance: cumminsMatchPerformance,
        careerComparison: cumminsCareerComparison
      };
    } else if (selectedView === 'head') {
      return {
        profile: travisHeadProfile,
        battingData: headBattingData,
        matchPerformance: headMatchPerformance,
        careerComparison: headCareerComparison
      };
    } else if (selectedView === 'williamson') {
      return {
        profile: kaneWilliamsonProfile,
        battingData: williamsonBattingData,
        matchPerformance: williamsonMatchPerformance,
        careerComparison: williamsonCareerComparison
      };
    }
    return null;
  };

  const current = getCurrentProfile();

  return (
    <div>
      {/* Navigation Bar */}
      <div style={{
        backgroundColor: '#333',
        padding: '15px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
      }}>
        <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.1em' }}>
          Welcome, {username}! 👋
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={() => setSelectedView('teams')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'teams' ? '#4a90e2' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Teams
        </button>
        <button
          onClick={() => setSelectedView('teamProfiles')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'teamProfiles' ? '#27ae60' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Team Profiles
        </button>
        <button
          onClick={() => setSelectedView('batsmanVsBowler')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'batsmanVsBowler' ? '#e74c3c' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Batsmen vs Bowlers
        </button>
        <button
          onClick={() => setSelectedView('compare')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'compare' ? '#ffc658' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Compare
        </button>
        <button
          onClick={() => setSelectedView('ponting')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'ponting' ? '#8884d8' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Ricky Ponting
        </button>
        <button
          onClick={() => setSelectedView('symonds')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'symonds' ? '#82ca9d' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Andrew Symonds
        </button>
        <button
          onClick={() => setSelectedView('mills')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'mills' ? '#ff6b6b' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Kyle Mills (Bowler)
        </button>
        <button
          onClick={() => setSelectedView('cairns')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'cairns' ? '#9b59b6' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          Chris Cairns (All-rounder)
        </button>
        <button
          onClick={() => setSelectedView('cummins')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'cummins' ? '#ffd700' : '#555',
            color: '#000',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
            fontWeight: 'bold'
          }}
        >
          Pat Cummins (AUS)
        </button>
        <button
          onClick={() => setSelectedView('head')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'head' ? '#ffd700' : '#555',
            color: '#000',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
            fontWeight: 'bold'
          }}
        >
          Travis Head (AUS)
        </button>
        <button
          onClick={() => setSelectedView('williamson')}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: selectedView === 'williamson' ? '#000' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
            fontWeight: 'bold'
          }}
        >
          Kane Williamson (NZ)
        </button>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              fontWeight: 'bold',
              backgroundColor: '#e74c3c',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              transition: 'background-color 0.3s',
              marginLeft: '20px'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#c0392b'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#e74c3c'}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      {selectedView === 'teams' ? (
        <TeamView
          australiaPlayers={[
            {
              profile: rickyPontingProfile,
              battingData: pontingBattingData,
              matchPerformance: pontingMatchPerformance,
              careerComparison: pontingCareerComparison
            },
            {
              profile: andrewSymondsProfile,
              battingData: symondsBattingData,
              matchPerformance: symondsMatchPerformance,
              careerComparison: symondsCareerComparison
            },
            {
              profile: patCumminsProfile,
              battingData: cumminsBowlingData,
              matchPerformance: cumminsMatchPerformance,
              careerComparison: cumminsCareerComparison
            },
            {
              profile: travisHeadProfile,
              battingData: headBattingData,
              matchPerformance: headMatchPerformance,
              careerComparison: headCareerComparison
            }
          ]}
          newZealandPlayers={[
            {
              profile: kyleMillsProfile,
              battingData: millsBowlingData,
              matchPerformance: millsMatchPerformance,
              careerComparison: millsCareerComparison
            },
            {
              profile: chrisCairnsProfile,
              battingData: cairnsBowlingData,
              matchPerformance: cairnsMatchPerformance,
              careerComparison: cairnsCareerComparison
            },
            {
              profile: kaneWilliamsonProfile,
              battingData: williamsonBattingData,
              matchPerformance: williamsonMatchPerformance,
              careerComparison: williamsonCareerComparison
            }
          ]}
        />
      ) : selectedView === 'teamProfiles' ? (
        <TeamProfiles
          australiaPlayers={[
            {
              profile: rickyPontingProfile,
              battingData: pontingBattingData,
              matchPerformance: pontingMatchPerformance,
              careerComparison: pontingCareerComparison
            },
            {
              profile: andrewSymondsProfile,
              battingData: symondsBattingData,
              matchPerformance: symondsMatchPerformance,
              careerComparison: symondsCareerComparison
            },
            {
              profile: patCumminsProfile,
              battingData: cumminsBowlingData,
              matchPerformance: cumminsMatchPerformance,
              careerComparison: cumminsCareerComparison
            },
            {
              profile: travisHeadProfile,
              battingData: headBattingData,
              matchPerformance: headMatchPerformance,
              careerComparison: headCareerComparison
            }
          ]}
          newZealandPlayers={[
            {
              profile: kyleMillsProfile,
              battingData: millsBowlingData,
              matchPerformance: millsMatchPerformance,
              careerComparison: millsCareerComparison
            },
            {
              profile: chrisCairnsProfile,
              battingData: cairnsBowlingData,
              matchPerformance: cairnsMatchPerformance,
              careerComparison: cairnsCareerComparison
            },
            {
              profile: kaneWilliamsonProfile,
              battingData: williamsonBattingData,
              matchPerformance: williamsonMatchPerformance,
              careerComparison: williamsonCareerComparison
            }
          ]}
        />
      ) : selectedView === 'batsmanVsBowler' ? (
        <BatsmanVsBowler
          batsmen={[rickyPontingProfile, andrewSymondsProfile]}
          bowlers={[kyleMillsProfile, chrisCairnsProfile]}
        />
      ) : selectedView === 'compare' ? (
        <Compare
          australiaPlayers={[
            {
              profile: rickyPontingProfile,
              battingData: pontingBattingData,
              matchPerformance: pontingMatchPerformance,
              careerComparison: pontingCareerComparison
            },
            {
              profile: andrewSymondsProfile,
              battingData: symondsBattingData,
              matchPerformance: symondsMatchPerformance,
              careerComparison: symondsCareerComparison
            },
            {
              profile: patCumminsProfile,
              battingData: cumminsBowlingData,
              matchPerformance: cumminsMatchPerformance,
              careerComparison: cumminsCareerComparison
            },
            {
              profile: travisHeadProfile,
              battingData: headBattingData,
              matchPerformance: headMatchPerformance,
              careerComparison: headCareerComparison
            }
          ]}
          newZealandPlayers={[
            {
              profile: kyleMillsProfile,
              battingData: millsBowlingData,
              matchPerformance: millsMatchPerformance,
              careerComparison: millsCareerComparison
            },
            {
              profile: chrisCairnsProfile,
              battingData: cairnsBowlingData,
              matchPerformance: cairnsMatchPerformance,
              careerComparison: cairnsCareerComparison
            },
            {
              profile: kaneWilliamsonProfile,
              battingData: williamsonBattingData,
              matchPerformance: williamsonMatchPerformance,
              careerComparison: williamsonCareerComparison
            }
          ]}
        />
      ) : current && (
        <PlayerProfile
          profile={current.profile}
          battingData={current.battingData}
          matchPerformance={current.matchPerformance}
          careerComparison={current.careerComparison}
        />
      )}
    </div>
  );
}

export default App;
