import { BattleActions } from "./BattleActions";
import { BattleAttributes } from "./BattleAttributes";

export class Hunter extends BattleAttributes implements BattleActions {
  public breathing: string;
  public strength: number;

  constructor(
    name: string,
    breathing: string,
    level: number,
    health: number,
    strength: number
  ) {
    super(name, level, health);

    this.breathing = breathing;

    this.strength = strength;
  }
  /**
   * @description return a attack based on strengh and lavel
   * @returns number
   */
  public attack(): number {
    return this.strength * this.level;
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