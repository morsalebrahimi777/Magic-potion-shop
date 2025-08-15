
let playerName = prompt(" Welcome to the potion shop!what is your name?");
let playerAge = Number(prompt("how old are you?"));
let favElement = prompt("What is your favorite element? (fire, water, earth, air)");

alert(`Welcome morsal! at 19, you are just the right age to master the powers of fire`);

let potions = ["Healing Potion", "Mana Elixir", "Invisibility Draft", "Fire Resistance"];

let potionStock = {
    "Healing Potion": { quantity: 5, price: 10 },
    "Mana Elixir": { quantity: 3, price: 15 },
    "Invisibility Draft": { quantity: 2, price: 25 },
    "Fire Resistance": { quantity: 4, price: 20 }
};

let gold = 0; 
let customersHelped = 0; 
let potionsBrewed = 0; 

for (let i = 0; i < 3; i++) {
    let customerHere = prompt("A customer has arrived! Shall we take an order? (yes or no)   ").trim().toLowerCase();

    if (customerHere === "yes") {
        
        let menu = potions.map((p, idx) => `${idx + 1}. ${p} - ${potionStock[p].price} gold (Inventory: ${potionStock[p].quantity})`).join("\n");
        alert("Potion menu:\n" + menu);

        let choice = prompt("Which potion does the customer want? Type its name:").trim();
        let chosenPotion = potions.find(p => p.toLowerCase() === choice.toLowerCase());

        if (chosenPotion) {
            if (potionStock[chosenPotion].quantity > 0) {
                potionStock[chosenPotion].quantity--;
                gold += potionStock[chosenPotion].price;
                customersHelped++;
                alert(`You sold a ${chosenPotion}! You now have ${gold} gold.`);
            } else {
                alert(`Sorry, ${chosenPotion} is out of stock!`);
            }
        } else {
            alert("That potion doesn't exist!");
        }
    } else {
        alert("You ignored the customer. They left the shop.");
    }
}
    

function brewPotion(potionName, amount) {
    potionName = potionName.trim().toLowerCase();
    let foundPotion = potions.find(p => p.toLowerCase() === potionName);

    if (foundPotion) {
        potionStock[foundPotion].quantity += amount;
        potionsBrewed += amount;
        alert(`You brewed${amount}${foundPotion}(s)! `);
    } else {
        alert("That potion is not in your recipe book!");
    }
}

let brewTimes = 0;
while (brewTimes < 3) {
    let brewChoice = prompt("Do you want to brew a potion? (yes or no)").trim().toLowerCase();
    if (brewChoice === "yes") {
        let potionName = prompt("Which potion do you want to  brew?");
        let amount = Number(prompt("How many batches do you want to brew?"));
        if (!isNaN(amount) && amount > 0) {
            brewPotion(potionName, amount);
        } else {
            alert("Invalid amount entered!");
        }
    } else {
        break;
    }
    brewTimes++;
}

let stockReport = "";
for (let p in potionStock) {
    stockReport +=`${p}: ${potionStock[p].quantity} left\n;` 
}

alert(
    `End of Day Report:\n` +
     `------------------------\n`+
    stockReport +
    `Gold Earned: ${gold}\n`
    `Great job, ${playerName}! You brewed ${potionsBrewed} potions and helped ${customersHelped} customers today!`

);