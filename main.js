class createHero {
  constructor(nome, idade, type) {
    this.nome = nome;
    this.idade = idade;
    this.type = type;
  }
  toAtack(type) {
    let atack;
    if (this.type === "mago") {
      atack = "magia";
    } else if (this.type === "guerreiro") {
      atack = "espada";
    } else if (this.type === "monge") {
      atack = "artes marciais";
    } else if (this.type === "ninja") {
      atack = "shuriken";
    }
    return `O ${this.type} atacou usando ${atack}.`;
  }
}
const hero = new createHero("Harold", 85, "mago");
const hero1 = new createHero("Warrior", 35, "guerreiro");
const hero2 = new createHero("Hyon", 70, "monge");
const hero3 = new createHero("Uchiha", 15, "ninja");
console.log(hero.toAtack());
console.log(hero1.toAtack());
console.log(hero2.toAtack());
console.log(hero3.toAtack());
