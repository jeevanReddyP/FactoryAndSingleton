class Character{
constructor(name){
this.name=name
}
getStats(){
throw new Error("Method 'getStats()' must be implemented.")
}
}

class Warrior extends Character{
getStats(){
return `Warrior ${this.name} - Strength: 90, Agility: 50`
}
}

class Archer extends Character{
getStats(){
return `Archer ${this.name} - Agility: 80, Strength: 40`
}
}

class Mage extends Character{
getStats(){
return `Mage ${this.name} - Intelligence: 90, Mana: 100`
}
}

class CharacterFactory{
static createCharacter(type,name){
switch(type){
case"Warrior":return new Warrior(name)
case"Archer":return new Archer(name)
case"Mage":return new Mage(name)
default:throw new Error("Unknown character type")
}
}
}

const archer=CharacterFactory.createCharacter("Archer","Eldrin")
console.log(archer.getStats())

const mage=CharacterFactory.createCharacter("Mage","Gandalf")
console.log(mage.getStats())

const warrior=CharacterFactory.createCharacter("Warrior","Thorin")
console.log(warrior.getStats())
