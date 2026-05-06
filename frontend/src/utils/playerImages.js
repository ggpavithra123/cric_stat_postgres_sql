// Utility function to get player profile picture URL
// Uses UI Avatars API for generating profile pictures with initials

export const getPlayerImageUrl = (playerName, team = 'AUS') => {
  // Extract initials from player name
  const names = playerName.split(' ');
  const initials = names.length >= 2 
    ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
    : names[0].substring(0, 2).toUpperCase();
  
  // Team colors
  const colors = {
    'AUS': {
      background: 'FFD700', // Gold
      text: '000000' // Black
    },
    'NZ': {
      background: '000000', // Black
      text: 'FFFFFF' // White
    }
  };
  
  const teamColor = colors[team] || colors['AUS'];
  
  // Use UI Avatars API
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(playerName)}&size=200&background=${teamColor.background}&color=${teamColor.text}&bold=true&font-size=0.6`;
};

// Alternative: Use placeholder images with player-specific URLs
export const getPlayerImageUrlAlternative = (playerName) => {
  // You can replace these with actual image URLs if available
  const imageMap = {
    'Ricky Ponting': 'https://i.imgur.com/placeholder.png',
    'Andrew Symonds': 'https://i.imgur.com/placeholder.png',
    'Pat Cummins': 'https://i.imgur.com/placeholder.png',
    'Travis Head': 'https://i.imgur.com/placeholder.png',
    'Steve Smith': 'https://i.imgur.com/placeholder.png',
    'David Warner': 'https://i.imgur.com/placeholder.png',
    'Mitchell Starc': 'https://i.imgur.com/placeholder.png',
    'Josh Hazlewood': 'https://i.imgur.com/placeholder.png',
    'Marnus Labuschagne': 'https://i.imgur.com/placeholder.png',
    'Glenn Maxwell': 'https://i.imgur.com/placeholder.png',
    'Mitchell Marsh': 'https://i.imgur.com/placeholder.png',
    'Kyle Mills': 'https://i.imgur.com/placeholder.png',
    'Chris Cairns': 'https://i.imgur.com/placeholder.png',
    'Kane Williamson': 'https://i.imgur.com/placeholder.png',
    'Trent Boult': 'https://i.imgur.com/placeholder.png',
    'Tim Southee': 'https://i.imgur.com/placeholder.png',
    'Ross Taylor': 'https://i.imgur.com/placeholder.png',
    'Martin Guptill': 'https://i.imgur.com/placeholder.png',
    'Jimmy Neesham': 'https://i.imgur.com/placeholder.png',
    'Tom Latham': 'https://i.imgur.com/placeholder.png',
    'Matt Henry': 'https://i.imgur.com/placeholder.png'
  };
  
  return imageMap[playerName] || getPlayerImageUrl(playerName);
};

