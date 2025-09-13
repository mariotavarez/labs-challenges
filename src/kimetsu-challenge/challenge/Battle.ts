import { Demon } from "./Demon";
import { Hunter } from "./Hunter";

export class Battle {
  private hunter: Hunter;
  private demon: Demon;

  constructor(hunter: Hunter, demon: Demon) {
    this.hunter = hunter;
    this.demon = demon;
  }

  public startCombat(): void {
    const hunterName = this.hunter.name;
    const demonName = this.demon.name;

    console.log("Battle Start");
    console.log(`Hunter: ${hunterName}`);
    console.log("VS");
    console.log(`Demon ${demonName}: `);

    let turn = 1;

    const hunterAndDemonAreAlive =
      this.hunter.isAlive() && this.demon.isAlive();

    while (hunterAndDemonAreAlive) {
      console.log(`Turn -> ${turn}`);

      const hunterDamage = this.hunter.attack();
      this.demon.receiveDamage(hunterDamage);
      console.log(
        `Hunter ${hunterName} ataca con ${this.hunter.breathing} causando ${hunterDamage} al ${demonName}`
      );
      console.log(
        `El Demon ${demonName} tiene ahora ${this.demon.health} de vida restante`
      );

      const demonIsAlive = this.demon.isAlive();

      if (!demonIsAlive) {
        break;
      }

      const demonDamage = this.demon.attack();
      this.hunter.receiveDamage(demonDamage);
      console.log(
        `El demon contratacata al ${hunterName}  causando un daño de ${demonDamage}`
      );

      console.log(
        `El hunter ${hunterName} tiene ahora ${this.hunter.health} de vida restante`
      );

      console.log("--------------------");
      turn += 1;
    }

    const hunterIsAlive = this.hunter.isAlive();
    if (hunterIsAlive) {
      console.log(`Hunter ${hunterName} gana`);
      return;
    }
    console.log(`Demon ${demonName} gana`);
  }
}
