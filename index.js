let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;
let inventory = ["stick"];

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterNameText");
const monsterHealthText = document.querySelector("#monsterHealthText");
const inventoryList = document.querySelector("#inventoryList");

const locations = [
  {
    name: "town square",
    "button text": ["Go to store", "Go to cave", "Fight dragon"],
    "button functions": [goStore, goCave, fightDragon],
    text: "You are in the town square. Where do you want to go?"
  },
  {
    name: "store",
    "button text": ["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go to town square"],
    "button functions": [buyHealth, buyWeapon, goTown],
    text: "You are in the store."
  },
  {
    name: "cave",
    "button text": ["Fight slime", "Fight orc", "Go to town square"],
    "button functions": [fightSlime, fightOrc, goTown],
    text: "You are in the cave. You see some monsters."
  },
  {
    name: "fight",
    "button text": ["Attack", "Dodge", "Run"],
    "button functions": [attack, dodge, run],
    text: "You are fighting a monster."
  },
  {
    name: "kill monster",
    "button text": ["Go to town square", "Go to store", "Go to cave"],
    "button functions": [goTown, goStore, goCave],
    text: "You defeated the monster!"
  },
  {
    name: "lose",
    "button text": ["Play again?", "Exit"],
    "button functions": [restart, exitGame],
    text: "You died. ☠️"
  },
  {
    name: "win",
    "button text": ["Play again?", "Exit"],
    "button functions": [restart, exitGame],
    text: "You defeated the dragon and won! 🎉"
  }
];

const weapons = [
  { name: "stick", damage: 5 },
  { name: "dagger", damage: 10 },
  { name: "sword", damage: 15 },
  { name: "axe", damage: 20 }
];

const monsters = [
  { name: "slime", level: 2, health: 15 },
  { name: "orc", level: 8, health: 60 },
  { name: "dragon", level: 20, health: 300 }
];

function update(loc) {
  monsterStats.style.display = "none";
  button1.innerText = loc["button text"][0];
  button2.innerText = loc["button text"][1];
  button3.innerText = loc["button text"][2];
  button1.onclick = loc["button functions"][0];
  button2.onclick = loc["button functions"][1];
  button3.onclick = loc["button functions"][2];
  text.innerText = loc.text;
}

function goTown() { update(locations[0]); }
function goStore() { update(locations[1]); }
function goCave() { update(locations[2]); }

function fightSlime() { fighting = 0; goFight(); }
function fightOrc() { fighting = 1; goFight(); }
function fightDragon() { fighting = 2; goFight(); }

function buyHealth() {
  if (gold >= 10) {
    gold -= 10;
    health += 10;
    goldText.innerText = gold;
    healthText.innerText = health;
  } else {
    text.innerText = "Not enough gold!";
  }
}

function buyWeapon() {
  if (currentWeapon < weapons.length - 1) {
    if (gold >= 30) {
      gold -= 30;
      currentWeapon++;
      inventory.push(weapons[currentWeapon].name);
      goldText.innerText = gold;
      inventoryList.innerText = inventory.join(", ");
    } else {
      text.innerText = "Not enough gold!";
    }
  } else {
    text.innerText = "You already have the best weapon!";
  }
}

function goFight() {
  update(locations[3]);
  monsterHealth = monsters[fighting].health;
  monsterStats.style.display = "block";
  monsterNameText.innerText = monsters[fighting].name;
  monsterHealthText.innerText = monsterHealth;
}

function attack() {
  const monster = monsters[fighting];

  if (Math.random() > 0.3) {
    health -= monster.level * 5;
  }

  monsterHealth -= weapons[currentWeapon].damage;

  healthText.innerText = health;
  monsterHealthText.innerText = monsterHealth;

  if (health <= 0) {
    update(locations[5]);
  } else if (monsterHealth <= 0) {
    if (fighting === 2) {
      update(locations[6]);
    } else {
      gold += monster.level * 20;
      xp += monster.level * 10;
      goldText.innerText = gold;
      xpText.innerText = xp;
      update(locations[4]);
    }
  }
}

function dodge() {
  text.innerText = "You attempt to dodge!";
}

function run() {
  goTown();
}

function restart() {
  xp = 0;
  health = 100;
  gold = 50;
  currentWeapon = 0;
  inventory = ["stick"];

  xpText.innerText = xp;
  healthText.innerText = health;
  goldText.innerText = gold;
  inventoryList.innerText = inventory.join(", ");

  goTown();
}

function exitGame() {
  text.innerText = "Thanks for playing!";
  button1.style.display = "none";
  button2.style.display = "none";
  button3.style.display = "none";
}

goTown();
