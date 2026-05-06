import { useState } from 'react';
import { getPlayerImageUrl } from '../utils/playerImages';

export default function PlayerAvatar({ playerName, team = 'AUS', size = 120, style = {} }) {
  const [imageError, setImageError] = useState(false);
  const initials = playerName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  const teamColors = {
    'AUS': {
      border: '#ffd700',
      background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
      text: '#000'
    },
    'NZ': {
      border: '#000',
      background: 'linear-gradient(135deg, #000 0%, #333 100%)',
      text: '#fff'
    }
  };
  
  const colors = teamColors[team] || teamColors['AUS'];
  
  if (imageError) {
    return (
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '50%',
          overflow: 'hidden',
          border: `4px solid ${colors.border}`,
          backgroundColor: colors.border,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: colors.background,
          color: colors.text,
          fontWeight: 'bold',
          fontSize: `${size * 0.4}px`,
          fontFamily: 'Arial, sans-serif',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          ...style
        }}
      >
        {initials}
      </div>
    );
  }
  
  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        overflow: 'hidden',
        border: `4px solid ${colors.border}`,
        backgroundColor: colors.border,
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        ...style
      }}
    >
      <img
        src={getPlayerImageUrl(playerName, team)}
        alt={playerName}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }}
        onError={() => setImageError(true)}
      />
    </div>
  );
}




















