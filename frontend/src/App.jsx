import { useState, useEffect } from 'react';
import LoginView from './views/LoginView';
import TeamsView from './views/TeamsView';
import CompareView from './views/CompareView';
import BatsmanVsBowlerView from './views/BatsmanVsBowlerView';
import BowlersVsBatsmanView from './views/BowlersVsBatsmanView'; // Bowlers vs Batsmen Analysis
import TeamProfilesView from './views/TeamProfilesView';
import PlayerProfileView from './views/PlayerProfileView';
import PlayerMarketView from './views/PlayerMarketView';
import PaymentSuccessView from './views/PaymentSuccessView';
import PlayerMenuView from './views/PlayerMenuView';
import FanRatingsView from './views/FanRatingsView';
import AuctionView from './views/AuctionView';
import {
  viratKohliProfile,
  kohliBattingData,
  kohliMatchPerformance,
  kohliCareerComparison
} from './data/viratKohliProfile';
import {
  rohitSharmaProfile,
  rohitBattingData,
  rohitMatchPerformance,
  rohitCareerComparison
} from './data/rohitSharmaProfile';
import {
  jaspritBumrahProfile,
  bumrahBowlingData,
  bumrahMatchPerformance,
  bumrahCareerComparison
} from './data/jaspritBumrahProfile';
import {
  ravindraJadejaProfile,
  jadejaBattingData,
  jadejaMatchPerformance,
  jadejaCareerComparison
} from './data/ravindraJadejaProfile';
import {
  klRahulProfile,
  rahulBattingData,
  rahulMatchPerformance,
  rahulCareerComparison
} from './data/klRahulProfile';
import {
  ravichandranAshwinProfile,
  ashwinBowlingData,
  ashwinMatchPerformance,
  ashwinCareerComparison
} from './data/ravichandranAshwinProfile';
import {
  mohammedShamiProfile,
  shamiBowlingData,
  shamiMatchPerformance,
  shamiCareerComparison
} from './data/mohammedShamiProfile';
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
import {
  steveSmithProfile,
  smithBattingData,
  smithMatchPerformance,
  smithCareerComparison
} from './data/steveSmithProfile';
import {
  davidWarnerProfile,
  warnerBattingData,
  warnerMatchPerformance,
  warnerCareerComparison
} from './data/davidWarnerProfile';
import {
  mitchellStarcProfile,
  starcBowlingData,
  starcMatchPerformance,
  starcCareerComparison
} from './data/mitchellStarcProfile';
import {
  joshHazlewoodProfile,
  hazlewoodBowlingData,
  hazlewoodMatchPerformance,
  hazlewoodCareerComparison
} from './data/joshHazlewoodProfile';
import {
  marnusLabuschagneProfile,
  labuschagneBattingData,
  labuschagneMatchPerformance,
  labuschagneCareerComparison
} from './data/marnusLabuschagneProfile';
import {
  glennMaxwellProfile,
  maxwellBattingData,
  maxwellMatchPerformance,
  maxwellCareerComparison
} from './data/glennMaxwellProfile';
import {
  mitchellMarshProfile,
  marshBattingData,
  marshMatchPerformance,
  marshCareerComparison
} from './data/mitchellMarshProfile';
import {
  trentBoultProfile,
  boultBowlingData,
  boultMatchPerformance,
  boultCareerComparison
} from './data/trentBoultProfile';
import {
  timSoutheeProfile,
  southeeBowlingData,
  southeeMatchPerformance,
  southeeCareerComparison
} from './data/timSoutheeProfile';
import {
  rossTaylorProfile,
  taylorBattingData,
  taylorMatchPerformance,
  taylorCareerComparison
} from './data/rossTaylorProfile';
import {
  martinGuptillProfile,
  guptillBattingData,
  guptillMatchPerformance,
  guptillCareerComparison
} from './data/martinGuptillProfile';
import {
  jimmyNeeshamProfile,
  neeshamBattingData,
  neeshamMatchPerformance,
  neeshamCareerComparison
} from './data/jimmyNeeshamProfile';
import {
  tomLathamProfile,
  lathamBattingData,
  lathamMatchPerformance,
  lathamCareerComparison
} from './data/tomLathamProfile';
import {
  mattHenryProfile,
  henryBowlingData,
  henryMatchPerformance,
  henryCareerComparison
} from './data/mattHenryProfile';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [selectedView, setSelectedView] = useState('teams');
  const [paymentSessionId, setPaymentSessionId] = useState(null);

  // Check for payment success URL parameters on mount and when login state changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const success = params.get('success') === 'true' || params.get('payment-success') === 'true';
    const sessionId = params.get('session_id');
    
    if (success && sessionId) {
      if (isLoggedIn) {
        setSelectedView('paymentSuccess');
        setPaymentSessionId(sessionId);
        // Clear URL params to prevent re-triggering
        window.history.replaceState({}, '', window.location.pathname);
      } else {
        // Store sessionId for when user logs in (will be handled in handleLogin)
        setPaymentSessionId(sessionId);
      }
    }
  }, [isLoggedIn]);

  // Also check on initial mount (in case user is already logged in when redirected)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const success = params.get('success') === 'true' || params.get('payment-success') === 'true';
    const sessionId = params.get('session_id');
    
    if (success && sessionId && isLoggedIn) {
      setSelectedView('paymentSuccess');
      setPaymentSessionId(sessionId);
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
    
    // Check if we have payment success params before setting default view
    const params = new URLSearchParams(window.location.search);
    const success = params.get('success') === 'true' || params.get('payment-success') === 'true';
    const sessionId = params.get('session_id');
    
    if (success && sessionId) {
      setSelectedView('paymentSuccess');
      setPaymentSessionId(sessionId);
      window.history.replaceState({}, '', window.location.pathname);
    } else {
      setSelectedView('teams');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setSelectedView('teams');
    setPaymentSessionId(null);
  };

  const handleBackToMarket = () => {
    setSelectedView('market');
    setPaymentSessionId(null);
  };

  const handleViewSquad = () => {
    setSelectedView('market');
    setPaymentSessionId(null);
  };

  if (!isLoggedIn) {
    return <LoginView onLogin={handleLogin} />;
  }

  const australiaPlayers = [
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
    },
    {
      profile: steveSmithProfile,
      battingData: smithBattingData,
      matchPerformance: smithMatchPerformance,
      careerComparison: smithCareerComparison
    },
    {
      profile: davidWarnerProfile,
      battingData: warnerBattingData,
      matchPerformance: warnerMatchPerformance,
      careerComparison: warnerCareerComparison
    },
    {
      profile: mitchellStarcProfile,
      battingData: starcBowlingData,
      matchPerformance: starcMatchPerformance,
      careerComparison: starcCareerComparison
    },
    {
      profile: joshHazlewoodProfile,
      battingData: hazlewoodBowlingData,
      matchPerformance: hazlewoodMatchPerformance,
      careerComparison: hazlewoodCareerComparison
    },
    {
      profile: marnusLabuschagneProfile,
      battingData: labuschagneBattingData,
      matchPerformance: labuschagneMatchPerformance,
      careerComparison: labuschagneCareerComparison
    },
    {
      profile: glennMaxwellProfile,
      battingData: maxwellBattingData,
      matchPerformance: maxwellMatchPerformance,
      careerComparison: maxwellCareerComparison
    },
    {
      profile: mitchellMarshProfile,
      battingData: marshBattingData,
      matchPerformance: marshMatchPerformance,
      careerComparison: marshCareerComparison
    }
  ];

  const newZealandPlayers = [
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
    },
    {
      profile: trentBoultProfile,
      battingData: boultBowlingData,
      matchPerformance: boultMatchPerformance,
      careerComparison: boultCareerComparison
    },
    {
      profile: timSoutheeProfile,
      battingData: southeeBowlingData,
      matchPerformance: southeeMatchPerformance,
      careerComparison: southeeCareerComparison
    },
    {
      profile: rossTaylorProfile,
      battingData: taylorBattingData,
      matchPerformance: taylorMatchPerformance,
      careerComparison: taylorCareerComparison
    },
    {
      profile: martinGuptillProfile,
      battingData: guptillBattingData,
      matchPerformance: guptillMatchPerformance,
      careerComparison: guptillCareerComparison
    },
    {
      profile: jimmyNeeshamProfile,
      battingData: neeshamBattingData,
      matchPerformance: neeshamMatchPerformance,
      careerComparison: neeshamCareerComparison
    },
    {
      profile: tomLathamProfile,
      battingData: lathamBattingData,
      matchPerformance: lathamMatchPerformance,
      careerComparison: lathamCareerComparison
    },
    {
      profile: mattHenryProfile,
      battingData: henryBowlingData,
      matchPerformance: henryMatchPerformance,
      careerComparison: henryCareerComparison
    }
  ];

  const indiaPlayers = [
    {
      profile: viratKohliProfile,
      battingData: kohliBattingData,
      matchPerformance: kohliMatchPerformance,
      careerComparison: kohliCareerComparison
    },
    {
      profile: rohitSharmaProfile,
      battingData: rohitBattingData,
      matchPerformance: rohitMatchPerformance,
      careerComparison: rohitCareerComparison
    },
    {
      profile: jaspritBumrahProfile,
      battingData: bumrahBowlingData,
      matchPerformance: bumrahMatchPerformance,
      careerComparison: bumrahCareerComparison
    },
    {
      profile: ravindraJadejaProfile,
      battingData: jadejaBattingData,
      matchPerformance: jadejaMatchPerformance,
      careerComparison: jadejaCareerComparison
    },
    {
      profile: klRahulProfile,
      battingData: rahulBattingData,
      matchPerformance: rahulMatchPerformance,
      careerComparison: rahulCareerComparison
    },
    {
      profile: ravichandranAshwinProfile,
      battingData: ashwinBowlingData,
      matchPerformance: ashwinMatchPerformance,
      careerComparison: ashwinCareerComparison
    },
    {
      profile: mohammedShamiProfile,
      battingData: shamiBowlingData,
      matchPerformance: shamiMatchPerformance,
      careerComparison: shamiCareerComparison
    }
  ];

  const getCurrentProfile = () => {
    switch (selectedView) {
      case 'ponting': return { ...australiaPlayers[0] };
      case 'symonds': return { ...australiaPlayers[1] };
      case 'cummins': return { ...australiaPlayers[2] };
      case 'head': return { ...australiaPlayers[3] };
      case 'mills': return { ...newZealandPlayers[0] };
      case 'cairns': return { ...newZealandPlayers[1] };
      case 'williamson': return { ...newZealandPlayers[2] };
      default: return null;
    }
  };

  const current = getCurrentProfile();

  return (
    <div>
      {/* Dream11 Style Navigation Bar - Light Theme */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
        padding: '20px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
        flexWrap: 'wrap',
        gap: '15px',
        borderBottom: '2px solid rgba(139, 92, 246, 0.2)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '15px'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            fontWeight: 'bold',
            boxShadow: '0 5px 15px rgba(139, 92, 246, 0.3)'
          }}>
            🏏
          </div>
          <div>
            <div style={{ 
              color: '#1e293b', 
              fontWeight: 'bold', 
              fontSize: '1.2em',
              background: 'linear-gradient(135deg, #10b981 0%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Welcome, {username}!
            </div>
            <div style={{ color: '#64748b', fontSize: '0.85em' }}>
              Cricket Stats Dashboard
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => setSelectedView('teams')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'teams' 
                ? 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
                : '#ffffff',
              color: selectedView === 'teams' ? '#fff' : '#1e293b',
              border: selectedView === 'teams' ? 'none' : '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'teams' ? '0 5px 15px rgba(139, 92, 246, 0.4)' : 'none'
            }}
          >
            Teams
          </button>
          <button
            onClick={() => setSelectedView('teamProfiles')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'teamProfiles' 
                ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                : '#ffffff',
              color: selectedView === 'teamProfiles' ? '#fff' : '#1e293b',
              border: selectedView === 'teamProfiles' ? 'none' : '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'teamProfiles' ? '0 5px 15px rgba(16, 185, 129, 0.4)' : 'none'
            }}
          >
            Team Profiles
          </button>
          <button
            onClick={() => {
              console.log('BatsmanVsBowler button clicked!');
              setSelectedView('batsmanVsBowler');
            }}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'batsmanVsBowler' 
                ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                : '#ffffff',
              color: selectedView === 'batsmanVsBowler' ? '#fff' : '#1e293b',
              border: selectedView === 'batsmanVsBowler' ? 'none' : '2px solid rgba(239, 68, 68, 0.5)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'batsmanVsBowler' ? '0 5px 15px rgba(239, 68, 68, 0.4)' : '0 2px 8px rgba(239, 68, 68, 0.2)',
              minWidth: '180px'
            }}
            title="Batsmen vs Bowlers Analysis"
          >
            ⚡ Batsmen vs Bowlers
          </button>
          <button
            onClick={() => setSelectedView('bowlersVsBatsman')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'bowlersVsBatsman' 
                ? 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
                : '#ffffff',
              color: selectedView === 'bowlersVsBatsman' ? '#fff' : '#1e293b',
              border: selectedView === 'bowlersVsBatsman' ? 'none' : '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'bowlersVsBatsman' ? '0 5px 15px rgba(139, 92, 246, 0.4)' : 'none'
            }}
          >
            🎯 Bowlers vs Batsmen
          </button>
          <button
            onClick={() => setSelectedView('compare')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'compare' 
                ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                : 'rgba(30, 41, 59, 0.8)',
              color: selectedView === 'compare' ? '#000' : '#fff',
              border: selectedView === 'compare' ? 'none' : '1px solid rgba(251, 191, 36, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'compare' ? '0 5px 15px rgba(251, 191, 36, 0.4)' : 'none'
            }}
          >
            Compare
          </button>
          <button
            onClick={() => setSelectedView('playerMenu')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'playerMenu'
                ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                : '#ffffff',
              color: selectedView === 'playerMenu' ? '#fff' : '#1e293b',
              border: selectedView === 'playerMenu' ? 'none' : '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'playerMenu' ? '0 5px 15px rgba(139, 92, 246, 0.4)' : 'none'
            }}
          >
            Players
          </button>
          <button
            onClick={() => setSelectedView('fanRatings')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'fanRatings'
                ? 'linear-gradient(135deg, #ef4444 0%, #fbbf24 100%)'
                : '#ffffff',
              color: selectedView === 'fanRatings' ? '#fff' : '#1e293b',
              border: selectedView === 'fanRatings' ? 'none' : '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'fanRatings' ? '0 5px 15px rgba(239, 68, 68, 0.4)' : 'none'
            }}
          >
            ⭐ Fan Ratings
          </button>
          <button
            onClick={() => setSelectedView('auction')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'auction'
                ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
                : '#ffffff',
              color: selectedView === 'auction' ? '#fff' : '#1e293b',
              border: selectedView === 'auction' ? 'none' : '1px solid rgba(249, 115, 22, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'auction' ? '0 5px 15px rgba(249, 115, 22, 0.4)' : 'none'
            }}
          >
            IPL 2026 Auction
          </button>
          <button
            onClick={() => setSelectedView('market')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: selectedView === 'market'
                ? 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)'
                : '#ffffff',
              color: selectedView === 'market' ? '#fff' : '#1e293b',
              border: selectedView === 'market' ? 'none' : '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedView === 'market' ? '0 5px 15px rgba(59, 130, 246, 0.4)' : 'none'
            }}
          >
            Player Market
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              marginLeft: '10px',
              boxShadow: '0 5px 15px rgba(239, 68, 68, 0.4)'
            }}
            onMouseEnter={(e) => e.target.style.boxShadow = '0 8px 20px rgba(239, 68, 68, 0.6)'}
            onMouseLeave={(e) => e.target.style.boxShadow = '0 5px 15px rgba(239, 68, 68, 0.4)'}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      {selectedView === 'paymentSuccess' ? (
        <PaymentSuccessView
          sessionId={paymentSessionId}
          onBackToMarket={handleBackToMarket}
          onViewSquad={handleViewSquad}
        />
      ) : selectedView === 'teams' ? (
        <TeamsView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'teamProfiles' ? (
        <TeamProfilesView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'batsmanVsBowler' ? (
        <BatsmanVsBowlerView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'bowlersVsBatsman' ? (
        <BowlersVsBatsmanView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'compare' ? (
        <CompareView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'playerMenu' ? (
        <PlayerMenuView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'fanRatings' ? (
        <FanRatingsView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'auction' ? (
        <AuctionView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : selectedView === 'market' ? (
        <PlayerMarketView
          australiaPlayers={australiaPlayers}
          newZealandPlayers={newZealandPlayers}
          indiaPlayers={indiaPlayers}
        />
      ) : current && (
        <PlayerProfileView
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
