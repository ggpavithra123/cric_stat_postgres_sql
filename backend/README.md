# Cricket Statistics Backend API

A RESTful API backend for the Cricket Statistics Dashboard built with Node.js and Express.

## Features

- **Player Management**: CRUD operations for cricket players
- **Team Management**: Team statistics and comparisons
- **Match Management**: Match data and statistics
- **Search & Filter**: Search players by name, team, role, etc.
- **Team Comparison**: Compare two teams' statistics

## Installation

```bash
cd backend
npm install
```

## Configuration

Create a `.env` file in the `backend` directory:

```
PORT=3000
NODE_ENV=development
```

## Running the Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:3000` by default.

## API Endpoints

### Health Check

- **GET** `/health` - Check if the API is running

### Players

- **GET** `/api/players` - Get all players
- **GET** `/api/players/:id` - Get player by ID
- **GET** `/api/players/team/:team` - Get players by team (e.g., "Australia", "New Zealand")
- **GET** `/api/players/search?query=...` - Search players
- **POST** `/api/players` - Create new player
- **PUT** `/api/players/:id` - Update player
- **DELETE** `/api/players/:id` - Delete player

### Teams

- **GET** `/api/teams` - Get all teams with calculated statistics
- **GET** `/api/teams/:id` - Get team by ID with player details
- **GET** `/api/teams/code/:code` - Get team by code (AUS, NZ)
- **GET** `/api/teams/compare/:team1/:team2` - Compare two teams
- **POST** `/api/teams` - Create new team
- **PUT** `/api/teams/:id` - Update team

### Matches

- **GET** `/api/matches` - Get all matches
- **GET** `/api/matches/:id` - Get match by ID
- **GET** `/api/matches/format/:format` - Get matches by format (Test, ODI, T20I)
- **POST** `/api/matches` - Create new match
- **PUT** `/api/matches/:id` - Update match
- **DELETE** `/api/matches/:id` - Delete match

## Example Requests

### Get All Players
```bash
curl http://localhost:3000/api/players
```

### Get Player by ID
```bash
curl http://localhost:3000/api/players/player_ponting_001
```

### Search Players
```bash
curl http://localhost:3000/api/players/search?query=ponting
```

### Get Players by Team
```bash
curl http://localhost:3000/api/players/team/Australia
```

### Get All Teams
```bash
curl http://localhost:3000/api/teams
```

### Compare Teams
```bash
curl http://localhost:3000/api/teams/compare/AUS/NZ
```

### Get Matches by Format
```bash
curl http://localhost:3000/api/matches/format/T20I
```

## Response Format

All responses follow this format:

```json
{
  "success": true,
  "count": 7,
  "data": [...]
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error message here"
}
```

## Data Models

### Player
- `id`: Unique identifier
- `name`: Player name
- `fullName`: Full name
- `dateOfBirth`: Date of birth
- `placeOfBirth`: Place of birth
- `role`: Player role (Batsman, Bowler, All-rounder)
- `teams`: Array of team names
- `match`: Match information
- `batting`: Batting statistics
- `bowling`: Bowling statistics
- `careerStats`: Career statistics (Test, ODI, T20I)
- `battingRecords`: Array of batting records
- `achievements`: Array of achievements

### Team
- `id`: Unique identifier
- `name`: Team name
- `country`: Country name
- `code`: Team code (AUS, NZ)
- `players`: Array of player IDs
- `totalRuns`: Total runs (calculated)
- `totalWickets`: Total wickets (calculated)
- `avgStrikeRate`: Average strike rate (calculated)
- `avgEconomy`: Average economy rate (calculated)

### Match
- `id`: Unique identifier
- `date`: Match date
- `venue`: Venue name
- `format`: Match format (Test, ODI, T20I)
- `team1`: Team 1 ID
- `team2`: Team 2 ID
- `team1Score`: Team 1 score
- `team2Score`: Team 2 score
- `result`: Match result
- `playerOfTheMatch`: Player ID of the match winner

## Project Structure

```
backend/
├── controllers/     # Request handlers
│   ├── playerController.js
│   ├── teamController.js
│   └── matchController.js
├── models/          # Data models
│   ├── Player.js
│   ├── Team.js
│   └── Match.js
├── routes/          # API routes
│   ├── playerRoutes.js
│   ├── teamRoutes.js
│   └── matchRoutes.js
├── data/            # JSON data files
│   ├── players.json
│   ├── teams.json
│   └── matches.json
├── middleware/      # Middleware functions
│   └── errorHandler.js
├── server.js        # Main server file
└── package.json     # Dependencies
```

## Technologies Used

- **Node.js**: Runtime environment
- **Express**: Web framework
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

## License

ISC




















