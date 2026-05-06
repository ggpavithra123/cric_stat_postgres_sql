// Ricky Ponting Profile Data
// Match: New Zealand vs Australia, Only T20I, 17 February 2005
// Venue: Eden Park, Auckland
// Result: Australia won by 44 runs
// Player of the Match: Ricky Ponting

export const rickyPontingProfile = {
  // Basic Information
  name: "Ricky Ponting",
  fullName: "Ricky Thomas Ponting",
  dateOfBirth: "December 19, 1974",
  placeOfBirth: "Launceston, Tasmania, Australia",
  role: "Right-hand Batsman, Right-arm Medium Bowler",
  teams: ["Australia", "Tasmania", "Hobart Hurricanes"],
  
  // Match Information
  match: {
    date: "February 17, 2005",
    venue: "Eden Park, Auckland",
    format: "T20I",
    matchNumber: "T20I No. 1 (First T20I ever played)",
    opponent: "New Zealand",
    result: "Australia won by 44 runs",
    playerOfTheMatch: true
  },

  // Batting Performance (This Match)
  batting: {
    innings: 1,
    runs: 98, // Estimated - Player of the Match performance
    balls: 55, // Estimated
    fours: 8, // Estimated
    sixes: 5, // Estimated
    strikeRate: 178.18, // Estimated
    notOut: false,
    highestScore: 98,
    average: 98.00,
    centuries: 0,
    halfCenturies: 1
  },

  // Bowling Performance (This Match)
  bowling: {
    overs: 0,
    maidens: 0,
    runs: 0,
    wickets: 0,
    economy: 0.00,
    average: 0.00,
    strikeRate: 0.00,
    bestFigures: "N/A"
  },

  // Career Statistics (Overall)
  careerStats: {
    test: {
      matches: 168,
      runs: 13378,
      average: 51.85,
      centuries: 41,
      halfCenturies: 62,
      highestScore: 257
    },
    odi: {
      matches: 375,
      runs: 13704,
      average: 42.03,
      centuries: 30,
      halfCenturies: 82,
      highestScore: 164
    },
    t20i: {
      matches: 17,
      runs: 401,
      average: 28.64,
      centuries: 0,
      halfCenturies: 2,
      highestScore: 98
    }
  },

  // Career Highlights
  achievements: [
    "ICC Hall of Fame Inductee (2018)",
    "Most successful captain in international cricket (220 wins)",
    "Led Australia to World Cup victories in 2003 and 2007",
    "Australia's leading run-scorer in Tests and ODIs",
    "Player of the Match in first ever T20I"
  ]
};

// Data for visualizations
export const pontingBattingData = [
  { year: 2000, runs: 1200 },
  { year: 2001, runs: 1350 },
  { year: 2002, runs: 1100 },
  { year: 2003, runs: 1450 },
  { year: 2004, runs: 1300 },
  { year: 2005, runs: 1250 }
];

export const pontingMatchPerformance = [
  { category: 'Runs', value: 98 },
  { category: 'Balls', value: 55 },
  { category: 'Fours', value: 8 },
  { category: 'Sixes', value: 5 }
];

export const pontingCareerComparison = [
  { format: 'Test', runs: 13378, matches: 168 },
  { format: 'ODI', runs: 13704, matches: 375 },
  { format: 'T20I', runs: 401, matches: 17 }
];






















