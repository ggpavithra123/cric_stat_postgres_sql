// Kyle Mills Profile Data
// Match: New Zealand vs Australia, Only T20I, 17 February 2005
// Venue: Eden Park, Auckland
// Result: Australia won by 44 runs
// This was the first T20I ever played

export const kyleMillsProfile = {
  // Basic Information
  name: "Kyle Mills",
  fullName: "Kyle David Mills",
  dateOfBirth: "March 15, 1979",
  placeOfBirth: "Auckland, New Zealand",
  role: "Right-arm Fast-medium Bowler, Right-hand Batsman",
  teams: ["New Zealand", "Auckland", "Mumbai Indians", "Kolkata Knight Riders"],
  
  // Match Information
  match: {
    date: "February 17, 2005",
    venue: "Eden Park, Auckland",
    format: "T20I",
    matchNumber: "T20I No. 1 (First T20I ever played)",
    opponent: "Australia",
    result: "New Zealand lost by 44 runs",
    playerOfTheMatch: false
  },

  // Batting Performance (This Match)
  batting: {
    innings: 1,
    runs: 8, // Estimated - lower order batsman
    balls: 6, // Estimated
    fours: 1, // Estimated
    sixes: 0, // Estimated
    strikeRate: 133.33, // Estimated
    notOut: false,
    highestScore: 8,
    average: 8.00,
    centuries: 0,
    halfCenturies: 0
  },

  // Bowling Performance (This Match)
  bowling: {
    overs: 4,
    maidens: 0,
    runs: 42,
    wickets: 2,
    economy: 10.50,
    average: 21.00,
    strikeRate: 12.00,
    bestFigures: "2/42"
  },

  // Career Statistics (Overall)
  careerStats: {
    test: {
      matches: 19,
      runs: 181,
      average: 8.23,
      centuries: 0,
      halfCenturies: 0,
      highestScore: 57,
      wickets: 44,
      bowlingAverage: 33.02,
      bestBowling: "4/16",
      economy: 2.99
    },
    odi: {
      matches: 170,
      runs: 330,
      average: 6.60,
      centuries: 0,
      halfCenturies: 0,
      highestScore: 54,
      wickets: 240,
      bowlingAverage: 27.02,
      bestBowling: "5/25",
      economy: 4.72
    },
    t20i: {
      matches: 42,
      runs: 45,
      average: 4.50,
      centuries: 0,
      halfCenturies: 0,
      highestScore: 12,
      wickets: 43,
      bowlingAverage: 28.55,
      bestBowling: "3/26",
      economy: 8.21
    }
  },

  // Career Highlights
  achievements: [
    "New Zealand's second-highest ODI wicket-taker (240 wickets)",
    "Played in the first ever T20I match",
    "Best ODI bowling: 5/25",
    "170 ODIs with 240 wickets at average of 27.02",
    "Represented New Zealand from 2001 to 2015",
    "Post-retirement: Bowling coach for Kolkata Knight Riders (IPL)"
  ]
};

// Data for visualizations
export const millsBowlingData = [
  { year: 2001, wickets: 15 },
  { year: 2002, wickets: 22 },
  { year: 2003, wickets: 28 },
  { year: 2004, wickets: 35 },
  { year: 2005, wickets: 42 },
  { year: 2006, wickets: 38 }
];

export const millsMatchPerformance = [
  { category: 'Overs', value: 4 },
  { category: 'Runs', value: 42 },
  { category: 'Wickets', value: 2 },
  { category: 'Economy', value: 10.5 }
];

export const millsCareerComparison = [
  { format: 'Test', wickets: 44, matches: 19, runs: 181 },
  { format: 'ODI', wickets: 240, matches: 170, runs: 330 },
  { format: 'T20I', wickets: 43, matches: 42, runs: 45 }
];






















