// Match Model
export class Match {
  constructor(data) {
    this.id = data.id || this.generateId();
    this.date = data.date;
    this.venue = data.venue;
    this.format = data.format; // Test, ODI, T20I
    this.matchNumber = data.matchNumber;
    this.team1 = data.team1; // Team ID
    this.team2 = data.team2; // Team ID
    this.team1Score = data.team1Score || {};
    this.team2Score = data.team2Score || {};
    this.result = data.result;
    this.playerOfTheMatch = data.playerOfTheMatch || null; // Player ID
    this.players = data.players || []; // Array of player IDs
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
  }

  generateId() {
    return `match_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  addPlayer(playerId) {
    if (!this.players.includes(playerId)) {
      this.players.push(playerId);
      this.updatedAt = new Date().toISOString();
    }
    return this;
  }

  setResult(team1Score, team2Score, winner) {
    this.team1Score = team1Score;
    this.team2Score = team2Score;
    this.result = winner;
    this.updatedAt = new Date().toISOString();
    return this;
  }

  toJSON() {
    return {
      id: this.id,
      date: this.date,
      venue: this.venue,
      format: this.format,
      matchNumber: this.matchNumber,
      team1: this.team1,
      team2: this.team2,
      team1Score: this.team1Score,
      team2Score: this.team2Score,
      result: this.result,
      playerOfTheMatch: this.playerOfTheMatch,
      players: this.players,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}




















