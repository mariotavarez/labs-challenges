export interface BattleActions {
  attack(): number;

  receiveDamage(damage: number): void;

  isAlive(): boolean;
}
