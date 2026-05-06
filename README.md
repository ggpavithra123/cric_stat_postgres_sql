# Cricket Statistics Visualization Dashboard

A comprehensive React-based web application for visualizing and analyzing cricket statistics from ESPNcricinfo records. This project provides detailed player profiles, team comparisons, and interactive data visualizations.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Components](#components)
- [Data Sources](#data-sources)
- [Usage Guide](#usage-guide)
- [Player Profiles](#player-profiles)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)

## 🎯 Overview

This project visualizes cricket statistics using four different data visualization types:
1. **Line Graph** – Comparison of two players' performance over time
2. **Bar Chart** – Category-wise comparison (e.g., top wicket-takers)
3. **Histogram** – Distribution of numerical variables (e.g., runs per innings)
4. **Venn Diagram** – Overlap between cricket-related achievement sets

The application includes player profiles for both Australian and New Zealand cricket teams, with comprehensive statistics, batting records, and performance analysis.

## ✨ Features

### Authentication
- **Login System**: Secure login page with username/password authentication
- **Session Management**: User session tracking with logout functionality
- **Demo Mode**: Accepts any credentials for testing (min 4 characters)

### Team Management
- **Australia Team**: 
  - Ricky Ponting (Batsman)
  - Andrew Symonds (All-rounder)
  - Pat Cummins (Bowler/Captain)
  - Travis Head (Batsman)
  
- **New Zealand Team**:
  - Kyle Mills (Bowler)
  - Chris Cairns (All-rounder)
  - Kane Williamson (Batsman/Captain)

### Visualization Features
1. **Team View**: Browse players organized by teams
2. **Team Profiles**: Aggregated team statistics and comparisons
3. **Compare Teams**: Side-by-side comparison of all players from both teams
4. **Batsmen vs Bowlers**: Statistical analysis and matchup recommendations
5. **Individual Profiles**: Detailed player statistics with batting records
6. **Performance Analysis**: Automated comments and insights

### Data Visualizations
- Interactive bar charts for performance metrics
- Line graphs for trend analysis
- Career statistics comparisons
- Match performance breakdowns
- Team strength analysis

## 🛠️ Technologies Used

- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool and development server
- **Recharts 2.10.3** - Charting library for React
- **JavaScript (JSX)** - Programming language

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd cricket_stats
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open your browser and navigate to: `http://localhost:5175`
   - Default port can be changed in `vite.config.js`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
cricket_stats/
├── src/
│   ├── components/
│   │   ├── Login.jsx              # Authentication component
│   │   ├── PlayerProfile.jsx      # Individual player profile page
│   │   ├── Compare.jsx            # Team comparison with analysis
│   │   ├── TeamView.jsx            # Team roster view
│   │   ├── TeamProfiles.jsx       # Aggregated team statistics
│   │   ├── BatsmanVsBowler.jsx    # Batsmen vs Bowlers analysis
│   │   ├── LineGraph.jsx          # Line chart component
│   │   ├── BarChart.jsx           # Bar chart component
│   │   ├── Histogram.jsx          # Histogram component
│   │   └── VennDiagram.jsx        # Venn diagram component
│   ├── data/
│   │   ├── sampleData.js          # Sample cricket statistics
│   │   ├── rickyPontingProfile.js # Ricky Ponting data
│   │   ├── andrewSymondsProfile.js # Andrew Symonds data
│   │   ├── kyleMillsProfile.js    # Kyle Mills data
│   │   ├── chrisCairnsProfile.js  # Chris Cairns data
│   │   ├── patCumminsProfile.js   # Pat Cummins data
│   │   ├── travisHeadProfile.js    # Travis Head data
│   │   └── kaneWilliamsonProfile.js # Kane Williamson data
│   ├── App.jsx                    # Main application component
│   ├── main.jsx                   # Application entry point
│   └── style.css                  # Global styles
├── public/                        # Static assets
├── index.html                     # HTML entry point
├── vite.config.js                 # Vite configuration
├── package.json                   # Project dependencies
└── README.md                      # Project documentation
```

## 🧩 Components

### 1. Login Component (`Login.jsx`)
- Authentication interface
- Form validation
- Error handling
- Demo credentials display

**Demo Credentials:**
- Username: `admin`
- Password: `admin123`
- (Or any username/password with min 4 characters)

### 2. PlayerProfile Component (`PlayerProfile.jsx`)
- Complete player information
- Match performance statistics
- Career statistics (Test, ODI, T20I)
- Batting records display
- Visual charts and graphs
- Achievements list

### 3. Compare Component (`Compare.jsx`)
- Team roster display
- Match performance comparison
- Career statistics comparison
- Individual player performance charts
- Performance analysis with comments
- Summary and insights

### 4. TeamView Component (`TeamView.jsx`)
- Team-organized player display
- Quick stats preview
- Click to view full profiles
- Team color coding

### 5. TeamProfiles Component (`TeamProfiles.jsx`)
- Aggregated team statistics
- Team comparison charts
- Team strengths analysis
- Match summary

### 6. BatsmanVsBowler Component (`BatsmanVsBowler.jsx`)
- Statistical matchup analysis
- Matchup score calculations
- Strategic recommendations
- Detailed comparison tables

## 📊 Data Sources

All player statistics are based on:
- **ESPNcricinfo** - Freely accessible cricket records
- Match data from historical cricket matches
- Career statistics from official cricket databases

### Sample Data Structure

```javascript
{
  name: "Player Name",
  batting: {
    runs: 98,
    balls: 55,
    strikeRate: 178.18,
    fours: 8,
    sixes: 5
  },
  bowling: {
    wickets: 2,
    runs: 42,
    economy: 10.50
  },
  careerStats: {
    test: { matches: 72, runs: 13378, wickets: 312 },
    odi: { matches: 375, runs: 13704, wickets: 0 },
    t20i: { matches: 17, runs: 401, wickets: 0 }
  }
}
```

## 🚀 Usage Guide

### Login
1. Open the application
2. Enter username and password
3. Click "Sign In"
4. You'll be redirected to the Teams view

### Navigation
- **Teams**: View players organized by teams
- **Team Profiles**: See aggregated team statistics
- **Compare**: Compare all Australian vs New Zealand players
- **Batsmen vs Bowlers**: Analyze matchups and get recommendations
- **Individual Player Buttons**: View specific player profiles

### Viewing Player Profiles
1. Click on a player card in Teams view, OR
2. Click the player's button in the navigation bar
3. View comprehensive statistics, records, and achievements

### Team Comparison
1. Click "Compare" in navigation
2. View side-by-side team statistics
3. Read performance analysis and comments
4. See individual player comparisons

## 👥 Player Profiles

### Australia Team

#### Ricky Ponting
- **Role**: Right-hand Batsman
- **Career**: 13,378 Test runs, 13,704 ODI runs
- **Achievements**: ICC Hall of Fame, 2x World Cup Winner
- **Match Performance**: 98 runs (Player of the Match)

#### Andrew Symonds
- **Role**: All-rounder
- **Career**: 5,088 ODI runs, 133 ODI wickets
- **Achievements**: 2x World Cup Winner
- **Match Performance**: 85 runs, 1 wicket

#### Pat Cummins
- **Role**: Fast Bowler, Test Captain
- **Career**: 312 Test wickets at 22.10 average
- **Achievements**: World Test Championship Winner, World Cup Winner
- **Match Performance**: 3 wickets, 2.50 economy

#### Travis Head
- **Role**: Left-hand Batsman
- **Career**: 3,197 Test runs, 3,007 ODI runs
- **Achievements**: World Cup Winner, 7 ODI centuries
- **Match Performance**: 163 runs
- **Records**: 154* v England (Award Winner), 269-run opening partnership

### New Zealand Team

#### Kyle Mills
- **Role**: Fast-medium Bowler
- **Career**: 240 ODI wickets (2nd highest for NZ)
- **Achievements**: New Zealand's 2nd highest ODI wicket-taker
- **Match Performance**: 2 wickets, 10.50 economy

#### Chris Cairns
- **Role**: All-rounder
- **Career**: 218 Test wickets, 201 ODI wickets
- **Achievements**: 2000 ICC KnockOut Trophy Winner
- **Match Performance**: 1 wicket, 8.75 economy
- **Records**: 13 five-wicket hauls in Tests

#### Kane Williamson
- **Role**: Right-hand Batsman, Captain
- **Career**: 9,000 Test runs, 7,000 ODI runs
- **Achievements**: World Test Championship Winner, Wisden Award
- **Match Performance**: 132 runs
- **Records**: Hundred on debut, 8th fastest to 9,000 Test runs

## 📸 Key Features Screenshots

### Login Page
- Clean, centered login form
- Demo credentials displayed
- Form validation

### Teams View
- Australia team (Gold theme)
- New Zealand team (Black theme)
- Player cards with quick stats

### Compare Screen
- Team rosters side-by-side
- Performance comparison charts
- Detailed analysis with comments
- Summary and insights

### Player Profiles
- Comprehensive statistics
- Batting records by format
- Career achievements
- Interactive charts

## 🔮 Future Enhancements

- [ ] Real-time data fetching from ESPNcricinfo API
- [ ] CSV data import functionality
- [ ] Advanced filtering and sorting
- [ ] Player search functionality
- [ ] Match-by-match analysis
- [ ] Export statistics to PDF/Excel
- [ ] Dark mode theme
- [ ] Responsive mobile design improvements
- [ ] User preferences and saved comparisons
- [ ] Historical match replays
- [ ] Player head-to-head records
- [ ] Tournament-specific statistics
- [ ] Integration with live match data

## 📝 Academic Notes

- **Data Source**: ESPNcricinfo Records (freely accessible)
- **Tools Used**: React, Recharts, Vite
- **Visualization Types**: Line graph, Bar chart, Histogram, Venn diagram
- **Use Case**: Cricket performance analysis and comparison
- **Project Type**: Data Visualization Dashboard

## 🐛 Troubleshooting

### Port Already in Use
If port 5175 is already in use, update `vite.config.js`:
```javascript
server: {
  port: 5176  // or any available port
}
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear build cache
rm -rf dist
npm run build
```

## 📄 License

This project is created for educational and demonstration purposes.

## 👨‍💻 Development

### Running in Development Mode
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Code Structure
- Components are modular and reusable
- Data is separated from presentation logic
- Styling uses inline styles for component isolation
- All components are functional with React Hooks

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review component documentation
3. Verify data file structure matches expected format

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Recharts Documentation](https://recharts.org/)
- [Vite Documentation](https://vitejs.dev/)
- [ESPNcricinfo](https://www.espncricinfo.com/)

---

**Note**: This project uses sample data based on ESPNcricinfo records. For production use, implement proper data validation and API integration.
