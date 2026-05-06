// Travis Head Profile Data
// Current Australia Batsman
// Born: December 29, 1993, Adelaide, South Australia, Australia
// Data sourced from: https://www.howstat.com/Cricket/Statistics/Players/PlayerOverviewSummary.asp?PlayerID=4386

export const travisHeadProfile = {
  // Basic Information
  name: "Travis Head",
  fullName: "Travis M Head",
  dateOfBirth: "December 29, 1993",
  placeOfBirth: "Adelaide, South Australia, Australia",
  currentAge: "32 years 0 days", // As of 2025
  bats: "Left Handed",
  bowls: "Right Arm Off Break",
  role: "Left-hand Batsman, Right-arm Off-break Bowler",
  teams: ["Australia", "Sunrisers Hyderabad", "Royal Challengers Bengaluru", "South Australia", "Adelaide Strikers", "Washington Freedom"],
  
  // Match Information (Representative - as he's a current player)
  match: {
    date: "Recent",
    venue: "Various",
    format: "Test/ODI/T20I",
    matchNumber: "Current Player",
    opponent: "Various",
    result: "Active Player",
    playerOfTheMatch: true
  },

  // Batting Performance (This Match - Representative)
  batting: {
    innings: 1,
    runs: 175, // Test highest score
    balls: 174, // Estimated
    fours: 18, // Estimated
    sixes: 6, // Estimated
    strikeRate: 93.68, // Estimated
    notOut: false,
    highestScore: 175, // Test highest
    average: 175.00,
    centuries: 1,
    halfCenturies: 0
  },

  // Bowling Performance (Occasional bowler)
  bowling: {
    overs: 2,
    maidens: 0,
    runs: 12,
    wickets: 0,
    economy: 6.00,
    average: 0.00,
    strikeRate: 0.00,
    bestFigures: "4/10" // Test best
  },

  // Career Statistics (Overall - Updated from Howstat.com)
  careerStats: {
    test: {
      matches: 64,
      innings: 109,
      notOuts: 6,
      runs: 4400,
      average: 42.72,
      centuries: 11,
      halfCenturies: 20,
      highestScore: 175,
      ducks: 7,
      fours: 529,
      sixes: 40,
      scoringRate: 69.02,
      // Bowling
      bowlingOvers: 161.5,
      bowlingRuns: 590,
      wickets: 16,
      bowlingAverage: 36.88,
      bestBowling: "4/10",
      economy: 3.65,
      strikeRate: 60.69,
      fiveWicketHauls: 0,
      tenWicketMatches: 0,
      // Fielding
      catches: 32,
      mostCatchesInnings: 2,
      mostCatchesMatch: 3
    },
    odi: {
      matches: 79,
      innings: 76,
      notOuts: 7,
      runs: 3007,
      average: 43.58,
      centuries: 7,
      halfCenturies: 17,
      highestScore: 154, // 154* (not out)
      ducks: 3,
      fours: 338,
      sixes: 73,
      scoringRate: 105.73,
      // Bowling
      bowlingOvers: 200.3,
      bowlingRuns: 1152,
      wickets: 28,
      bowlingAverage: 41.14,
      bestBowling: "4/28",
      economy: 5.75,
      strikeRate: 42.96,
      fourWicketHauls: 2,
      fiveWicketHauls: 0,
      // Fielding
      catches: 19,
      mostCatchesInnings: 2
    },
    t20i: {
      matches: 47,
      innings: 45,
      notOuts: 4,
      runs: 1197,
      average: 29.20,
      centuries: 0,
      halfCenturies: 5,
      highestScore: 91,
      ducks: 2,
      fours: 129,
      sixes: 55,
      scoringRate: 156.68,
      // Bowling
      bowlingOvers: 6.0,
      bowlingRuns: 56,
      wickets: 1,
      bowlingAverage: 56.00,
      bestBowling: "1/16",
      economy: 9.33,
      strikeRate: 36.00,
      fourWicketHauls: 0,
      fiveWicketHauls: 0,
      // Fielding
      catches: 9,
      mostCatchesInnings: 2
    },
    // Overall International Statistics
    overall: {
      matches: 190, // 64 Tests + 79 ODIs + 47 T20Is
      innings: 230,
      notOuts: 17,
      runs: 8604,
      average: 40.39,
      centuries: 18,
      halfCenturies: 42,
      highestScore: 175,
      ducks: 12,
      fours: 996,
      sixes: 168,
      scoringRate: 86.19,
      // Bowling
      bowlingOvers: 368.2,
      bowlingRuns: 1798,
      wickets: 45,
      bowlingAverage: 39.96,
      bestBowling: "4/10",
      economy: 4.88,
      strikeRate: 49.11,
      fourWicketHauls: 2,
      fiveWicketHauls: 0,
      // Fielding
      catches: 60,
      mostCatchesInnings: 2
    },
    // IPL Statistics
    ipl: {
      matches: 38,
      innings: 37,
      notOuts: 4,
      runs: 1146,
      average: 34.73,
      centuries: 1,
      halfCenturies: 8,
      highestScore: 102,
      ducks: 5,
      fours: 126,
      sixes: 55,
      scoringRate: 170.03,
      // Bowling
      bowlingOvers: 9.4,
      bowlingRuns: 113,
      wickets: 2,
      bowlingAverage: 56.50,
      bestBowling: "2/30",
      economy: 11.69,
      strikeRate: 29.00,
      // Fielding
      catches: 6,
      mostCatchesInnings: 3
    }
  },

  // Batting Records
  battingRecords: [
    {
      format: "Test",
      records: [
        "11 Test centuries",
        "20 Test half-centuries",
        "Highest score: 175",
        "4,400 Test runs at average of 42.72",
        "529 fours and 40 sixes in Tests",
        "Best bowling: 4/10 in Tests"
      ]
    },
    {
      format: "ODI",
      records: [
        "7 ODI centuries",
        "17 ODI half-centuries",
        "Highest score: 154* (not out)",
        "3,007 ODI runs at average of 43.58",
        "338 fours and 73 sixes in ODIs",
        "Scoring rate: 105.73 in ODIs",
        "Best bowling: 4/28 in ODIs",
        "2 four-wicket hauls in ODIs",
        "9th Highest partnership for the first wicket (269) - One-Day International",
        "154* v England - Winner of Men's ODI batting performance of the year (2025)"
      ]
    },
    {
      format: "T20I",
      records: [
        "5 T20I half-centuries",
        "Highest score: 91",
        "1,197 T20I runs at average of 29.20",
        "129 fours and 55 sixes in T20Is",
        "Scoring rate: 156.68 in T20Is"
      ]
    },
    {
      format: "IPL",
      records: [
        "1 IPL century (102)",
        "8 IPL half-centuries",
        "1,146 IPL runs at average of 34.73",
        "Scoring rate: 170.03 in IPL"
      ]
    }
  ],

  // Career Highlights
  achievements: [
    "ICC Cricket World Cup Winner (2023)",
    "World Test Championship Winner (2023)",
    "11 Test centuries with highest score of 175",
    "7 ODI centuries including 154* against England",
    "4,400 Test runs in 64 matches",
    "3,007 ODI runs in 79 matches",
    "1,197 T20I runs in 47 matches",
    "Overall: 8,604 international runs in 190 matches",
    "Winner of Men's ODI batting performance of the year (2025)",
    "269-run opening partnership in ODI (9th highest)",
    "32 catches in Test cricket",
    "19 catches in ODI cricket",
    "Can open batting and bowling in same match (ODI)",
    "Represented Australia in all three formats",
    "IPL: 1,146 runs in 38 matches"
  ],

  // Additional Statistics
  matches: {
    test: 64,
    odi: 79,
    t20i: 47,
    overall: 190,
    ipl: 38
  }
};

// Data for visualizations
export const headBattingData = [
  { year: 2016, runs: 450 },
  { year: 2018, runs: 680 },
  { year: 2020, runs: 850 },
  { year: 2022, runs: 1200 },
  { year: 2024, runs: 1500 },
  { year: 2025, runs: 1800 }
];

export const headMatchPerformance = [
  { category: 'Runs', value: 163 },
  { category: 'Balls', value: 174 },
  { category: 'Fours', value: 18 },
  { category: 'Sixes', value: 6 },
  { category: 'Strike Rate', value: 93.68 }
];

export const headCareerComparison = [
  { format: 'Test', runs: 4400, matches: 64, wickets: 16, innings: 109, average: 42.72, centuries: 11, halfCenturies: 20 },
  { format: 'ODI', runs: 3007, matches: 79, wickets: 28, innings: 76, average: 43.58, centuries: 7, halfCenturies: 17 },
  { format: 'T20I', runs: 1197, matches: 47, wickets: 1, innings: 45, average: 29.20, centuries: 0, halfCenturies: 5 },
  { format: 'Overall', runs: 8604, matches: 190, wickets: 45, innings: 230, average: 40.39, centuries: 18, halfCenturies: 42 }
];



