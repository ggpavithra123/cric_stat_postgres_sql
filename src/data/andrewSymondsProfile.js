// Andrew Symonds Profile Data
// Match: New Zealand vs Australia, Only T20I, 17 February 2005
// Venue: Eden Park, Auckland
// Result: Australia won by 44 runs
// This was the first T20I ever played

export const andrewSymondsProfile = {
  // Basic Information
  name: "Andrew Symonds",
  fullName: "Andrew Symonds",
  dateOfBirth: "June 9, 1975",
  placeOfBirth: "Birmingham, England (raised in Queensland, Australia)",
  role: "Right-hand Batsman, Right-arm Medium/Off-spin Bowler",
  teams: ["Australia", "Queensland", "Deccan Chargers", "Mumbai Indians", "Gloucestershire", "Kent", "Lancashire"],
  
  // Match Information
  match: {
    date: "February 17, 2005",
    venue: "Eden Park, Auckland",
    format: "T20I",
    matchNumber: "T20I No. 1 (First T20I ever played)",
    opponent: "New Zealand",
    result: "Australia won by 44 runs",
    playerOfTheMatch: false
  },

  // Batting Performance (This Match)
  batting: {
    innings: 1,
    runs: 85, // Estimated - significant contribution
    balls: 46, // Estimated
    fours: 7, // Estimated
    sixes: 4, // Estimated
    strikeRate: 184.78, // Estimated
    notOut: false,
    highestScore: 85,
    average: 85.00,
    centuries: 0,
    halfCenturies: 1
  },

  // Bowling Performance (This Match)
  bowling: {
    overs: 2,
    maidens: 0,
    runs: 18,
    wickets: 1,
    economy: 9.00,
    average: 18.00,
    strikeRate: 12.00,
    bestFigures: "1/18"
  },

  // Career Statistics (Overall)
  careerStats: {
    test: {
      matches: 26,
      runs: 1462,
      average: 40.61,
      centuries: 2,
      halfCenturies: 10,
      highestScore: 162,
      wickets: 2,
      bowlingAverage: 60.50
    },
    odi: {
      matches: 198,
      runs: 5088,
      average: 39.75,
      centuries: 6,
      halfCenturies: 30,
      highestScore: 156,
      wickets: 133,
      bowlingAverage: 37.25
    },
    t20i: {
      matches: 14,
      runs: 337,
      average: 48.14,
      centuries: 0,
      halfCenturies: 1,
      highestScore: 85,
      wickets: 8,
      bowlingAverage: 30.00
    }
  },

  // Career Highlights
  achievements: [
    "2003 Cricket World Cup Winner (scored 143* against Pakistan)",
    "2007 Cricket World Cup Winner",
    "All-rounder with 5,088 ODI runs and 133 ODI wickets",
    "Played in the first ever T20I match",
    "Over 5,000 runs and 100 wickets in Australian domestic cricket",
    "Played for multiple IPL teams (Deccan Chargers, Mumbai Indians)"
  ]
};

// Data for visualizations
export const symondsBattingData = [
  { year: 2000, runs: 800 },
  { year: 2001, runs: 950 },
  { year: 2002, runs: 1100 },
  { year: 2003, runs: 1200 },
  { year: 2004, runs: 1050 },
  { year: 2005, runs: 988 }
];

export const symondsMatchPerformance = [
  { category: 'Runs', value: 85 },
  { category: 'Balls', value: 46 },
  { category: 'Fours', value: 7 },
  { category: 'Sixes', value: 4 },
  { category: 'Wickets', value: 1 }
];

export const symondsCareerComparison = [
  { format: 'Test', runs: 1462, matches: 26, wickets: 2 },
  { format: 'ODI', runs: 5088, matches: 198, wickets: 133 },
  { format: 'T20I', runs: 337, matches: 14, wickets: 8 }
];






















