# Technical Documentation - Cricket Statistics Dashboard

## 📚 Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Component Architecture](#component-architecture)
3. [Data Flow](#data-flow)
4. [State Management](#state-management)
5. [Component API Reference](#component-api-reference)
6. [Data Models](#data-models)
7. [Authentication Flow](#authentication-flow)
8. [Routing & Navigation](#routing--navigation)
9. [Styling Approach](#styling-approach)
10. [Performance Considerations](#performance-considerations)

## 🏗️ Architecture Overview

The application follows a **component-based architecture** using React functional components with hooks. The structure is organized into:

- **Presentation Layer**: React components for UI
- **Data Layer**: JavaScript modules containing player statistics
- **State Management**: React useState hooks for local state
- **Visualization Layer**: Recharts library for data visualization

## 🧩 Component Architecture

### Component Hierarchy

```
App.jsx
├── Login.jsx (Conditional - if not authenticated)
└── Main Application (if authenticated)
    ├── Navigation Bar
    ├── TeamView.jsx
    ├── TeamProfiles.jsx
    ├── Compare.jsx
    ├── BatsmanVsBowler.jsx
    └── PlayerProfile.jsx
        ├── LineGraph.jsx
        ├── BarChart.jsx
        ├── Histogram.jsx
        └── VennDiagram.jsx
```

### Component Responsibilities

#### App.jsx (Root Component)
- **Purpose**: Main application container
- **Responsibilities**:
  - Authentication state management
  - View routing/navigation
  - Data aggregation and passing
  - User session management

#### Login.jsx
- **Purpose**: User authentication
- **Props**: `onLogin(username: string) => void`
- **State**: 
  - `username: string`
  - `password: string`
  - `error: string`

#### PlayerProfile.jsx
- **Purpose**: Display individual player statistics
- **Props**:
  - `profile: PlayerProfile`
  - `battingData: Array<{year: number, runs: number}>`
  - `matchPerformance: Array<{category: string, value: number}>`
  - `careerComparison: Array<{format: string, runs: number, matches: number, wickets?: number}>`

#### Compare.jsx
- **Purpose**: Team-level comparison
- **Props**:
  - `australiaPlayers: Array<PlayerData>`
  - `newZealandPlayers: Array<PlayerData>`

#### TeamView.jsx
- **Purpose**: Team roster display
- **Props**:
  - `australiaPlayers: Array<PlayerData>`
  - `newZealandPlayers: Array<PlayerData>`

#### TeamProfiles.jsx
- **Purpose**: Aggregated team statistics
- **Props**:
  - `australiaPlayers: Array<PlayerData>`
  - `newZealandPlayers: Array<PlayerData>`

#### BatsmanVsBowler.jsx
- **Purpose**: Matchup analysis
- **Props**:
  - `batsmen: Array<PlayerProfile>`
  - `bowlers: Array<PlayerProfile>`

## 🔄 Data Flow

```
User Action
    ↓
App.jsx (State Update)
    ↓
Component Re-render
    ↓
Props Passed to Child Components
    ↓
Data Visualization (Recharts)
    ↓
UI Update
```

### Example: Viewing Player Profile

1. User clicks "Ricky Ponting" button
2. `App.jsx` updates `selectedView` state to 'ponting'
3. `getCurrentProfile()` returns Ponting's data
4. `PlayerProfile` component receives props
5. Component renders statistics and charts
6. Recharts generates visualizations

## 📊 State Management

### Global State (App.jsx)

```javascript
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [username, setUsername] = useState('');
const [selectedView, setSelectedView] = useState('teams');
```

### State Flow

1. **Authentication State**: Controls login visibility
2. **View State**: Determines which component to render
3. **User State**: Stores logged-in username

### Local Component State

Each component manages its own local state:
- Form inputs (Login)
- Selected player (TeamView)
- Analysis calculations (Compare, BatsmanVsBowler)

## 📋 Component API Reference

### Login Component

```jsx
<Login onLogin={handleLogin} />
```

**Props:**
- `onLogin: (username: string) => void` - Callback when login succeeds

**Returns:** Login form UI

### PlayerProfile Component

```jsx
<PlayerProfile
  profile={playerProfile}
  battingData={battingData}
  matchPerformance={matchPerformance}
  careerComparison={careerComparison}
/>
```

**Props:**
- `profile: PlayerProfile` - Complete player data object
- `battingData: Array` - Historical batting data for charts
- `matchPerformance: Array` - Match-specific performance metrics
- `careerComparison: Array` - Career statistics by format

### Compare Component

```jsx
<Compare
  australiaPlayers={australiaPlayersArray}
  newZealandPlayers={newZealandPlayersArray}
/>
```

**Props:**
- `australiaPlayers: Array<PlayerData>` - Array of Australian player objects
- `newZealandPlayers: Array<PlayerData>` - Array of New Zealand player objects

## 📦 Data Models

### PlayerProfile Structure

```typescript
interface PlayerProfile {
  name: string;
  fullName: string;
  dateOfBirth: string;
  placeOfBirth: string;
  role: string;
  teams: string[];
  match: {
    date: string;
    venue: string;
    format: string;
    opponent: string;
    result: string;
    playerOfTheMatch: boolean;
  };
  batting: {
    innings: number;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    strikeRate: number;
    notOut: boolean;
    highestScore: number;
    average: number;
    centuries: number;
    halfCenturies: number;
  };
  bowling: {
    overs: number;
    maidens: number;
    runs: number;
    wickets: number;
    economy: number;
    average: number;
    strikeRate: number;
    bestFigures: string;
  };
  careerStats: {
    test: CareerFormatStats;
    odi: CareerFormatStats;
    t20i: CareerFormatStats;
  };
  battingRecords?: Array<{
    format: string;
    records: string[];
  }>;
  achievements: string[];
}
```

### CareerFormatStats Structure

```typescript
interface CareerFormatStats {
  matches: number;
  runs: number;
  average: number;
  centuries: number;
  halfCenturies: number;
  highestScore: number;
  wickets?: number;
  bowlingAverage?: number;
  bestBowling?: string;
  economy?: number;
  fiveWicketHauls?: number;
  tenWicketHauls?: number;
}
```

## 🔐 Authentication Flow

```
1. App Loads
   ↓
2. Check isLoggedIn state (default: false)
   ↓
3. Show Login Component
   ↓
4. User Enters Credentials
   ↓
5. Form Validation
   ↓
6. onLogin(username) Called
   ↓
7. setIsLoggedIn(true)
   ↓
8. setUsername(username)
   ↓
9. Navigate to Teams View
   ↓
10. Show Main Application
```

### Logout Flow

```
1. User Clicks Logout
   ↓
2. setIsLoggedIn(false)
   ↓
3. setUsername('')
   ↓
4. setSelectedView('teams')
   ↓
5. Show Login Component
```

## 🧭 Routing & Navigation

The application uses **state-based routing** (no React Router):

- `selectedView` state determines which component to render
- Navigation buttons update `selectedView`
- Conditional rendering in `App.jsx` displays appropriate component

### Available Views

- `'teams'` - TeamView component
- `'teamProfiles'` - TeamProfiles component
- `'compare'` - Compare component
- `'batsmanVsBowler'` - BatsmanVsBowler component
- `'ponting'` - Ricky Ponting profile
- `'symonds'` - Andrew Symonds profile
- `'mills'` - Kyle Mills profile
- `'cairns'` - Chris Cairns profile
- `'cummins'` - Pat Cummins profile
- `'head'` - Travis Head profile
- `'williamson'` - Kane Williamson profile

## 🎨 Styling Approach

### Inline Styles
- All components use inline styles for component isolation
- No external CSS dependencies
- Easy to customize per component

### Color Scheme
- **Australia**: Gold (#ffd700)
- **New Zealand**: Black (#000)
- **Primary**: Blue (#4a90e2)
- **Success**: Green (#82ca9d)
- **Warning**: Yellow (#ffc658)
- **Danger**: Red (#ff6b6b)

### Responsive Design
- CSS Grid for layouts
- `repeat(auto-fit, minmax(...))` for responsive columns
- Flexible container widths

## ⚡ Performance Considerations

### Optimization Strategies

1. **Component Memoization**: Consider React.memo for expensive components
2. **Lazy Loading**: Could implement code splitting for large components
3. **Data Caching**: Player data is static, loaded once
4. **Chart Optimization**: Recharts handles large datasets efficiently

### Current Performance
- Initial load: Fast (static data)
- Navigation: Instant (state updates)
- Chart rendering: Optimized by Recharts
- No API calls: All data is local

## 🔧 Configuration

### Vite Configuration (`vite.config.js`)

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5175  // Custom port
  }
})
```

### Package Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.10.3"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.8"
  }
}
```

## 🧪 Testing Recommendations

### Unit Tests
- Component rendering
- Form validation
- Data calculations
- State management

### Integration Tests
- Authentication flow
- Navigation between views
- Data passing between components

### E2E Tests
- Complete user workflows
- Login to profile viewing
- Team comparison analysis

## 🐛 Known Issues & Limitations

1. **No Backend**: All data is static, no real-time updates
2. **No Persistence**: Login state resets on page refresh
3. **Limited Validation**: Basic form validation only
4. **No Error Boundaries**: Could add React error boundaries
5. **No Loading States**: All data loads instantly (could add for API calls)

## 🔄 Future Architecture Improvements

1. **State Management**: Consider Redux or Zustand for complex state
2. **Routing**: Implement React Router for proper URL routing
3. **API Integration**: Add backend API for real-time data
4. **Caching**: Implement data caching strategy
5. **Error Handling**: Add comprehensive error boundaries
6. **TypeScript**: Migrate to TypeScript for type safety

## 📝 Code Style Guidelines

- Use functional components with hooks
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use descriptive variable and function names
- Add comments for complex calculations
- Maintain consistent formatting

## 🔍 Debugging Tips

1. **React DevTools**: Use for component inspection
2. **Console Logging**: Add logs for state changes
3. **Browser DevTools**: Check network and console
4. **Vite HMR**: Hot module replacement for fast development

---

**Last Updated**: December 2025
**Version**: 1.0.0






















