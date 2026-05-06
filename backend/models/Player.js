// Player Model
export class Player {
  constructor(data) {
    this.id = data.id || this.generateId();
    this.name = data.name;
    this.fullName = data.fullName;
    this.dateOfBirth = data.dateOfBirth;
    this.placeOfBirth = data.placeOfBirth;
    this.role = data.role;
    this.teams = data.teams || [];
    this.match = data.match || {};
    this.batting = data.batting || {};
    this.bowling = data.bowling || {};
    this.careerStats = data.careerStats || {};
    this.battingRecords = data.battingRecords || [];
    this.achievements = data.achievements || [];
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
  }

  generateId() {
    return `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      fullName: this.fullName,
      dateOfBirth: this.dateOfBirth,
      placeOfBirth: this.placeOfBirth,
      role: this.role,
      teams: this.teams,
      match: this.match,
      batting: this.batting,
      bowling: this.bowling,
      careerStats: this.careerStats,
      battingRecords: this.battingRecords,
      achievements: this.achievements,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  update(data) {
    Object.keys(data).forEach(key => {
      if (key !== 'id' && key !== 'createdAt') {
        this[key] = data[key];
      }
    });
    this.updatedAt = new Date().toISOString();
    return this;
  }
}




















