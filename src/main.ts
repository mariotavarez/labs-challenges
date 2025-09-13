import { Battle } from "./kimetsu-challenge/challenge/Battle";
import { Demon } from "./kimetsu-challenge/challenge/Demon";
import { Hunter } from "./kimetsu-challenge/challenge/Hunter";

const tanjiro = new Hunter("Tanjiro Kamado", "Water breathing", 3, 100, 25);


const akaza = new Demon("Akaza", "Superior Moon", 2, 80, 20);

const battle = new Battle(tanjiro, akaza);

battle.startCombat();
