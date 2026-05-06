// Travis Head Profile Data
// Current Australia Batsman
// Born: December 29, 1993, Adelaide, South Australia, Australia

export const travisHeadProfile = {
  // Basic Information
  name: "Travis Head",
  fullName: "Travis Michael Head",
  dateOfBirth: "December 29, 1993",
  placeOfBirth: "Adelaide, South Australia, Australia",
  role: "Left-hand Batsman, Right-arm Off-break Bowler",
  teams: ["Australia", "South Australia", "Adelaide Strikers", "Sunrisers Hyderabad", "Washington Freedom"],
  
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
    runs: 163, // High score capability
    balls: 174, // Estimated
    fours: 18, // Estimated
    sixes: 6, // Estimated
    strikeRate: 93.68, // Estimated
    notOut: false,
    highestScore: 163,
    average: 163.00,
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
    bestFigures: "N/A"
  },

  // Career Statistics (Overall - Based on current career)
  careerStats: {
    test: {
      matches: 47,
      runs: 3197,
      average: 45.67,
      centuries: 8,
      halfCenturies: 15,
      highestScore: 163,
      wickets: 5,
      bowlingAverage: 42.80,
      bestBowling: "1/4",
      economy: 3.20
    },
    odi: {
      matches: 79,
      runs: 3007,
      average: 43.57,
      centuries: 7,
      halfCenturies: 17,
      highestScore: 154,
      wickets: 28,
      bowlingAverage: 41.14,
      bestBowling: "2/10",
      economy: 5.10
    },
    t20i: {
      matches: 47,
      runs: 1197,
      average: 29.19,
      centuries: 0,
      halfCenturies: 5,
      highestScore: 91,
      wickets: 1,
      bowlingAverage: 56.00,
      bestBowling: "1/16",
      economy: 7.50
    }
  },

  // Batting Records
  battingRecords: [
    {
      format: "Test",
      records: [
        "3rd Best strike rate in an innings (142.86) - Test matches",
        "Highest score: 163",
        "8 Test centuries",
        "15 Test half-centuries"
      ]
    },
    {
      format: "ODI",
      records: [
        "9th Highest partnership for the first wicket (269) - One-Day International",
        "Opening the batting and bowling in the same match - One-Day International",
        "7 ODI centuries",
        "17 ODI half-centuries",
        "Highest score: 154*",
        "154* v England - Winner of Men's ODI batting performance of the year (2025)"
      ]
    },
    {
      format: "T20I",
      records: [
        "Highest score: 91",
        "5 T20I half-centuries"
      ]
    }
  ],

  // Career Highlights
  achievements: [
    "ICC Cricket World Cup Winner (2023)",
    "World Test Championship Winner (2023)",
    "7 ODI centuries including 154* against England",
    "8 Test centuries with highest score of 163",
    "Winner of Men's ODI batting performance of the year (2025)",
    "269-run opening partnership in ODI (9th highest)",
    "Can open batting and bowling in same match (ODI)",
    "Represented Australia in all three formats"
  ]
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
  { format: 'Test', runs: 3197, matches: 47, wickets: 5 },
  { format: 'ODI', runs: 3007, matches: 79, wickets: 28 },
  { format: 'T20I', runs: 1197, matches: 47, wickets: 1 }
];






















