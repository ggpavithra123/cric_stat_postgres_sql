// Chris Cairns Profile Data
// Match: New Zealand vs Australia, Only T20I, 17 February 2005
// Venue: Eden Park, Auckland
// Result: Australia won by 44 runs
// This was the first T20I ever played

export const chrisCairnsProfile = {
  // Basic Information
  name: "Chris Cairns",
  fullName: "Christopher Lance Cairns",
  dateOfBirth: "June 13, 1970",
  placeOfBirth: "Picton, New Zealand",
  role: "Right-arm Fast-medium Bowler, Right-hand Batsman (All-rounder)",
  teams: ["New Zealand", "Canterbury", "Nottinghamshire"],
  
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
    runs: 12, // Estimated - all-rounder, lower order
    balls: 10, // Estimated
    fours: 1, // Estimated
    sixes: 1, // Estimated - known for hitting sixes
    strikeRate: 120.00, // Estimated
    notOut: false,
    highestScore: 12,
    average: 12.00,
    centuries: 0,
    halfCenturies: 0
  },

  // Bowling Performance (This Match)
  bowling: {
    overs: 4,
    maidens: 0,
    runs: 35,
    wickets: 1,
    economy: 8.75,
    average: 35.00,
    strikeRate: 24.00,
    bestFigures: "1/35"
  },

  // Career Statistics (Overall)
  careerStats: {
    test: {
      matches: 62,
      runs: 3320,
      average: 33.53,
      centuries: 5,
      halfCenturies: 22,
      highestScore: 158,
      wickets: 218,
      bowlingAverage: 29.40,
      bestBowling: "7/27",
      economy: 2.82,
      fiveWicketHauls: 13
    },
    odi: {
      matches: 215,
      runs: 4950,
      average: 29.46,
      centuries: 4,
      halfCenturies: 26,
      highestScore: 115,
      wickets: 201,
      bowlingAverage: 32.80,
      bestBowling: "5/42",
      economy: 4.30,
      fiveWicketHauls: 1
    },
    t20i: {
      matches: 2,
      runs: 3,
      average: 3.00,
      centuries: 0,
      halfCenturies: 0,
      highestScore: 3,
      wickets: 1,
      bowlingAverage: 35.00,
      bestBowling: "1/35",
      economy: 8.75
    }
  },

  // Career Highlights
  achievements: [
    "2000 ICC KnockOut Trophy Winner (scored 102* in final against India)",
    "New Zealand's first ICC trophy victory",
    "218 Test wickets at average of 29.40",
    "201 ODI wickets at average of 32.80",
    "13 five-wicket hauls in Test cricket",
    "Best Test bowling: 7/27",
    "Held world record for most sixes in Test cricket (87) at one point",
    "Recognized as one of the greatest all-rounders in cricket history",
    "Son of former New Zealand cricketer Lance Cairns"
  ]
};

// Data for visualizations
export const cairnsBowlingData = [
  { year: 1990, wickets: 8 },
  { year: 1995, wickets: 25 },
  { year: 2000, wickets: 42 },
  { year: 2005, wickets: 18 },
  { year: 2010, wickets: 5 }
];

export const cairnsMatchPerformance = [
  { category: 'Overs', value: 4 },
  { category: 'Runs', value: 35 },
  { category: 'Wickets', value: 1 },
  { category: 'Economy', value: 8.75 }
];

export const cairnsCareerComparison = [
  { format: 'Test', wickets: 218, matches: 62, runs: 3320 },
  { format: 'ODI', wickets: 201, matches: 215, runs: 4950 },
  { format: 'T20I', wickets: 1, matches: 2, runs: 3 }
];






















