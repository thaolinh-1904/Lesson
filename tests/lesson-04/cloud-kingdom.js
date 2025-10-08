let playerName = "Mario";
let currentLives = 3;
const LEVEL1 = 25;
const LEVEL2 = 30;
const LEVEL3 = 45;

// giá trị trung bình coin của 3 level
let averageCoins = (LEVEL1 + LEVEL2 + LEVEL3) / 3;
console.log("Average coins:", averageCoins);

// Tính và in ra số coin dư khi chia cho 3
let remainder = (LEVEL1+ LEVEL2 + LEVEL3) % 3;
console.log("Số coin dư khi chia cho 3 là:", remainder);
