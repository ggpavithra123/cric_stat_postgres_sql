# Cricket Statistics Frontend

A React-based frontend application for visualizing and analyzing cricket statistics.

## Features

- **Login System**: Secure authentication with demo credentials
- **Team Views**: Browse players by team (Australia & New Zealand)
- **Player Profiles**: Detailed individual player statistics
- **Team Comparison**: Compare team performance metrics
- **Batsmen vs Bowlers**: Analyze matchups and recommendations
- **Team Profiles**: Comprehensive team statistics and analysis
- **Data Visualizations**: Charts and graphs using Recharts

## Project Structure

```
frontend/
├── src/
│   ├── views/              # Main view components
│   │   ├── LoginView.jsx
│   │   ├── TeamsView.jsx
│   │   ├── CompareView.jsx
│   │   ├── BatsmanVsBowlerView.jsx
│   │   ├── TeamProfilesView.jsx
│   │   └── PlayerProfileView.jsx
│   ├── components/         # Reusable components
│   │   ├── charts/         # Chart components
│   │   │   ├── LineGraph.jsx
│   │   │   ├── BarChart.jsx
│   │   │   ├── Histogram.jsx
│   │   │   └── VennDiagram.jsx
│   │   └── common/         # Common components
│   ├── data/               # Static data files
│   ├── services/           # API services
│   │   └── api.js          # Backend API integration
│   ├── utils/              # Utility functions
│   │   └── constants.js    # Application constants
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── style.css           # Global styles
├── public/                 # Static assets
├── package.json
├── vite.config.js
└── index.html
```

## Installation

```bash
cd frontend
npm install
```

## Running the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

The application will run on `http://localhost:5175` by default.

## Views

### LoginView
- User authentication
- Demo credentials: `admin` / `admin123`

### TeamsView
- Display players grouped by teams
- Click on player cards to view detailed profiles
- Australia and New Zealand team sections

### PlayerProfileView
- Individual player statistics
- Match performance
- Career statistics (Test, ODI, T20I)
- Batting and bowling records
- Achievements

### CompareView
- Team vs Team comparison
- Match performance metrics
- Career statistics comparison
- Performance analysis and insights

### BatsmanVsBowlerView
- Matchup analysis
- Strategic recommendations
- Detailed statistics comparison
- Best matchup suggestions

### TeamProfilesView
- Team composition
- Team statistics overview
- Performance charts
- Strengths analysis

## API Integration

The frontend is configured to connect to the backend API running on `http://localhost:3000`. The API service is located in `src/services/api.js`.

### API Endpoints Used:
- `/api/players` - Get all players
- `/api/teams` - Get all teams
- `/api/matches` - Get all matches

## Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Recharts**: Charting library for data visualization
- **Axios**: HTTP client for API calls

## Environment Variables

Create a `.env` file in the `frontend` directory:

```
VITE_API_URL=http://localhost:3000/api
```

## Demo Credentials

- **Username**: `admin`
- **Password**: `admin123`

Or use any username and password (minimum 4 characters).

## License

ISC




















