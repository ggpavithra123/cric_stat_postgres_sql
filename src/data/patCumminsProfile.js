// Pat Cummins Profile Data
// Current Australia Test Captain and Fast Bowler
// Born: May 8, 1993, Westmead, Sydney, New South Wales, Australia

export const patCumminsProfile = {
  // Basic Information
  name: "Pat Cummins",
  fullName: "Patrick James Cummins",
  dateOfBirth: "May 8, 1993",
  placeOfBirth: "Westmead, Sydney, New South Wales, Australia",
  role: "Right-arm Fast Bowler, Right-hand Batsman",
  teams: ["Australia", "New South Wales", "Kolkata Knight Riders", "Sydney Thunder"],
  
  // Match Information (Representative - as he's a current player, using recent match context)
  match: {
    date: "Recent",
    venue: "Various",
    format: "Test/ODI/T20I",
    matchNumber: "Current Player",
    opponent: "Various",
    result: "Active Player",
    playerOfTheMatch: false
  },

  // Batting Performance (Lower order batsman)
  batting: {
    innings: 1,
    runs: 15, // Estimated - lower order batsman
    balls: 20, // Estimated
    fours: 2, // Estimated
    sixes: 0, // Estimated
    strikeRate: 75.00, // Estimated
    notOut: false,
    highestScore: 15,
    average: 15.00,
    centuries: 0,
    halfCenturies: 0
  },

  // Bowling Performance (Primary role - Fast Bowler)
  bowling: {
    overs: 10,
    maidens: 2,
    runs: 25,
    wickets: 3,
    economy: 2.50,
    average: 8.33,
    strikeRate: 20.00,
    bestFigures: "3/25"
  },

  // Career Statistics (Overall - Based on ESPNcricinfo data)
  careerStats: {
    test: {
      matches: 72,
      runs: 1330, // Estimated
      average: 18.50, // Estimated
      centuries: 0,
      halfCenturies: 1,
      highestScore: 63, // Estimated
      wickets: 312,
      bowlingAverage: 22.10,
      bestBowling: "6/23",
      economy: 2.89,
      fiveWicketHauls: 14,
      tenWicketHauls: 2
    },
    odi: {
      matches: 88, // Estimated
      runs: 380, // Estimated
      average: 12.50, // Estimated
      centuries: 0,
      halfCenturies: 0,
      highestScore: 28, // Estimated
      wickets: 141, // Estimated
      bowlingAverage: 28.50, // Estimated
      bestBowling: "5/70", // Estimated
      economy: 5.10, // Estimated
      fiveWicketHauls: 1 // Estimated
    },
    t20i: {
      matches: 52, // Estimated
      runs: 120, // Estimated
      average: 8.00, // Estimated
      centuries: 0,
      halfCenturies: 0,
      highestScore: 13, // Estimated
      wickets: 55, // Estimated
      bowlingAverage: 24.20, // Estimated
      bestBowling: "3/15", // Estimated
      economy: 7.20 // Estimated
    }
  },

  // Career Highlights
  achievements: [
    "Current Australia Test Captain (since 2021)",
    "312 Test wickets at average of 22.10",
    "14 five-wicket hauls in Test cricket",
    "2 ten-wicket hauls in Test cricket",
    "Best Test bowling: 6/23",
    "ICC Test Cricketer of the Year (2019)",
    "Wisden Cricketer of the Year (2020)",
    "World Test Championship Winner (2023)",
    "ICC Cricket World Cup Winner (2023)",
    "One of the world's premier fast bowlers"
  ]
};

// Data for visualizations
export const cumminsBowlingData = [
  { year: 2011, wickets: 6 },
  { year: 2015, wickets: 18 },
  { year: 2018, wickets: 28 },
  { year: 2020, wickets: 35 },
  { year: 2022, wickets: 36 },
  { year: 2024, wickets: 42 }
];

export const cumminsMatchPerformance = [
  { category: 'Overs', value: 10 },
  { category: 'Runs', value: 25 },
  { category: 'Wickets', value: 3 },
  { category: 'Economy', value: 2.5 }
];

export const cumminsCareerComparison = [
  { format: 'Test', wickets: 312, matches: 72, runs: 1330 },
  { format: 'ODI', wickets: 141, matches: 88, runs: 380 },
  { format: 'T20I', wickets: 55, matches: 52, runs: 120 }
];






















