export abstract class BattleAttributes {
  public name: string;
  public level: number;
  public health: number;

  constructor(name: string, level: number, health: number) {
    this.name = name;
    this.level = level;
    this.health = health;
  }
}
