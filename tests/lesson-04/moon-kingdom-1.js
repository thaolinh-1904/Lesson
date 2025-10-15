function createCharacters (){
    let characters = [
{name : 'linh', level : 1, health : 1000},
{name : 'linh ne', level : 2, health : 2000},
{name : 'hi linh', level : 3, health : 3000}]
 
let charactersPowerUp = characters.map(char => {
    char.name = char.name.toUpperCase();
    char.level *= 2;
    char.health *= 3;
    return char;
}
);
let possibleWinners = characters.filter(char => char.health > 1000);
console.log(charactersPowerUp);
console.log(possibleWinners);
}
createCharacters()
