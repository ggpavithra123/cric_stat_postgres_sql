// Kane Williamson Profile Data
// New Zealand Captain and Batsman
// Born: August 8, 1990, Tauranga, Bay of Plenty, New Zealand

export const kaneWilliamsonProfile = {
  // Basic Information
  name: "Kane Williamson",
  fullName: "Kane Stuart Williamson",
  dateOfBirth: "August 8, 1990",
  placeOfBirth: "Tauranga, Bay of Plenty, New Zealand",
  role: "Right-hand Batsman, Right-arm Off-break Bowler",
  teams: ["New Zealand", "Northern Districts", "Sunrisers Hyderabad", "Durban Super Giants", "London Spirit"],
  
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
    runs: 132, // High score capability
    balls: 178, // Estimated
    fours: 15, // Estimated
    sixes: 2, // Estimated
    strikeRate: 74.16, // Estimated
    notOut: false,
    highestScore: 132,
    average: 132.00,
    centuries: 1,
    halfCenturies: 0
  },

  // Bowling Performance (Occasional bowler)
  bowling: {
    overs: 1,
    maidens: 0,
    runs: 8,
    wickets: 0,
    economy: 8.00,
    average: 0.00,
    strikeRate: 0.00,
    bestFigures: "N/A"
  },

  // Career Statistics (Overall - Based on current career)
  careerStats: {
    test: {
      matches: 100, // Estimated
      runs: 9000, // Estimated - based on "8th Fastest to 9000 runs"
      average: 54.50, // Estimated
      centuries: 32, // Estimated
      halfCenturies: 33, // Estimated
      highestScore: 251, // Estimated
      wickets: 29, // Estimated
      bowlingAverage: 40.50, // Estimated
      bestBowling: "4/44", // Estimated
      economy: 2.80 // Estimated
    },
    odi: {
      matches: 170, // Estimated
      runs: 7000, // Estimated - based on "3rd Fastest to 7000 runs"
      average: 47.50, // Estimated
      centuries: 14, // Estimated
      halfCenturies: 45, // Estimated
      highestScore: 148, // Estimated
      wickets: 40, // Estimated
      bowlingAverage: 35.20, // Estimated
      bestBowling: "4/22", // Estimated
      economy: 4.50 // Estimated
    },
    t20i: {
      matches: 95, // Estimated
      runs: 2500, // Estimated - based on "9th Fastest to 2500 runs"
      average: 33.50, // Estimated
      centuries: 0,
      halfCenturies: 18, // Estimated
      highestScore: 95, // Estimated
      wickets: 28, // Estimated
      bowlingAverage: 28.50, // Estimated
      bestBowling: "4/15", // Estimated
      economy: 6.80 // Estimated
    }
  },

  // Batting Records
  battingRecords: [
    {
      format: "Test",
      records: [
        "Hundred on debut (131) - Test matches",
        "Hundred in each innings of a match - Test matches",
        "8th Fastest to 9000 runs (182 innings) - Test matches",
        "5000 runs and 50 fielding dismissals - Test matches",
        "2nd Highest partnership for the sixth wicket (365*) - Test matches"
      ]
    },
    {
      format: "ODI",
      records: [
        "9th Youngest captain (21y 332d) - One-Day International",
        "8th Most runs in a series by a captain (578) - One-Day International",
        "2nd Most nineties in career (9) - One-Day International",
        "3rd Fifties in consecutive innings (6) - One-Day International",
        "3rd Fastest to 7000 runs (159 innings) - One-Day International",
        "5000 runs and 50 fielding dismissals - One-Day International"
      ]
    },
    {
      format: "T20I",
      records: [
        "5th Most matches as captain (75) - Twenty20 International",
        "4th Highest percentage of runs in a completed innings (70%) - Twenty20 International",
        "9th Fastest to 2500 runs (86 innings) - Twenty20 International"
      ]
    },
    {
      format: "Combined",
      records: [
        "9th Most matches as captain (206) - Combined Test, ODI and T20I record",
        "5th Most runs in a calendar year (2692) - Combined Test, ODI and T20I record",
        "2nd Most nineties in career (15) - Combined Test, ODI and T20I record",
        "3rd Fifties in consecutive innings (7) - Combined Test, ODI and T20I record"
      ]
    }
  ],

  // Career Highlights
  achievements: [
    "Current New Zealand Captain (Test, ODI, T20I)",
    "ICC World Test Championship Winner (2021)",
    "ICC Cricket World Cup Runner-up (2015, 2019)",
    "8th Fastest to 9000 Test runs (182 innings)",
    "3rd Fastest to 7000 ODI runs (159 innings)",
    "Hundred on Test debut (131)",
    "Hundred in each innings of a Test match",
    "2nd Highest partnership for 6th wicket in Tests (365*)",
    "5th Most runs in a calendar year (2692)",
    "2nd Most nineties in career across all formats (15)",
    "Wisden Leading Cricketer in the World (2015)"
  ]
};

// Data for visualizations
export const williamsonBattingData = [
  { year: 2010, runs: 200 },
  { year: 2015, runs: 1200 },
  { year: 2018, runs: 1800 },
  { year: 2020, runs: 2200 },
  { year: 2022, runs: 2500 },
  { year: 2024, runs: 2800 }
];

export const williamsonMatchPerformance = [
  { category: 'Runs', value: 132 },
  { category: 'Balls', value: 178 },
  { category: 'Fours', value: 15 },
  { category: 'Sixes', value: 2 },
  { category: 'Strike Rate', value: 74.16 }
];

export const williamsonCareerComparison = [
  { format: 'Test', runs: 9000, matches: 100, wickets: 29 },
  { format: 'ODI', runs: 7000, matches: 170, wickets: 40 },
  { format: 'T20I', runs: 2500, matches: 95, wickets: 28 }
];






















