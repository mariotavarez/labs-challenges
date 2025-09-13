import { BattleActions } from "./BattleActions";
import { BattleAttributes } from "./BattleAttributes";

export class Demon extends BattleAttributes implements BattleActions {
  public type: string;

  public power: number;

  constructor(
    name: string,
    type: string,
    level: number,
    health: number,
    power: number
  ) {
    super(name, level, health);
    this.type = type;
    this.power = power;
  }

  /**
   * @description return a attack based on strength and level
   * @returns number
   */
  public attack(): number {
    const levelStrength = 1.5;
    return this.power * levelStrength;
  }

  /**
   * @description receive damage bla bla bla
   * @param damage
   * @returns void
   */
  public receiveDamage(damage: number): void {
    this.health -= damage;
    const isNegativeHealth = this.health < 0;

    if (isNegativeHealth) {
      this.health = 0;
    }
  }

  /**
   * @description Verify if hunter is alive, if health is equals to 0 is death
   * @returns boolean
   */
  public isAlive(): boolean {
    const hasHealth: boolean = this.health > 0;

    return hasHealth;
  }
}
