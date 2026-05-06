// Team Model
export class Team {
  constructor(data) {
    this.id = data.id || this.generateId();
    this.name = data.name;
    this.country = data.country;
    this.code = data.code; // e.g., 'AUS', 'NZ'
    this.players = data.players || [];
    this.totalRuns = data.totalRuns || 0;
    this.totalWickets = data.totalWickets || 0;
    this.avgStrikeRate = data.avgStrikeRate || 0;
    this.avgEconomy = data.avgEconomy || 0;
    this.totalCareerRuns = data.totalCareerRuns || 0;
    this.totalCareerWickets = data.totalCareerWickets || 0;
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
  }

  generateId() {
    return `team_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  addPlayer(playerId) {
    if (!this.players.includes(playerId)) {
      this.players.push(playerId);
      this.updatedAt = new Date().toISOString();
    }
    return this;
  }

  removePlayer(playerId) {
    this.players = this.players.filter(id => id !== playerId);
    this.updatedAt = new Date().toISOString();
    return this;
  }

  calculateStats(playersData) {
    const teamPlayers = playersData.filter(p => this.players.includes(p.id));
    
    this.totalRuns = teamPlayers.reduce((sum, p) => sum + (p.batting?.runs || 0), 0);
    this.totalWickets = teamPlayers.reduce((sum, p) => sum + (p.bowling?.wickets || 0), 0);
    
    const strikeRates = teamPlayers.map(p => p.batting?.strikeRate || 0).filter(sr => sr > 0);
    this.avgStrikeRate = strikeRates.length > 0 
      ? strikeRates.reduce((a, b) => a + b, 0) / strikeRates.length 
      : 0;

    const economies = teamPlayers
      .filter(p => p.bowling?.wickets > 0)
      .map(p => p.bowling?.economy || 0);
    this.avgEconomy = economies.length > 0 
      ? economies.reduce((a, b) => a + b, 0) / economies.length 
      : 0;

    this.totalCareerRuns = teamPlayers.reduce((sum, p) => {
      return sum + (p.careerStats?.test?.runs || 0) + 
                    (p.careerStats?.odi?.runs || 0) + 
                    (p.careerStats?.t20i?.runs || 0);
    }, 0);

    this.totalCareerWickets = teamPlayers.reduce((sum, p) => {
      return sum + (p.careerStats?.test?.wickets || 0) + 
                    (p.careerStats?.odi?.wickets || 0) + 
                    (p.careerStats?.t20i?.wickets || 0);
    }, 0);

    this.updatedAt = new Date().toISOString();
    return this;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      country: this.country,
      code: this.code,
      players: this.players,
      totalRuns: this.totalRuns,
      totalWickets: this.totalWickets,
      avgStrikeRate: this.avgStrikeRate,
      avgEconomy: this.avgEconomy,
      totalCareerRuns: this.totalCareerRuns,
      totalCareerWickets: this.totalCareerWickets,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}




















