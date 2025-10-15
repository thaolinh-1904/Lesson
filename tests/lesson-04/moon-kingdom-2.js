function printLeaderboard(players) {
    //players.sort((a, b) => b.score - a.score);
    for (let i = 0; i < players.length - 1; i++) {
        for (let j = i + 1; j < players.length; j++) {
            if (players[j].score > players[i].score) {
                let temp = players[i];
                players[i] = players[j];
                players[j] = temp;
            }
        }
    }
    for (let i = 0; i<players.length; i++){
        switch (i){
            case 0:
                console.log(" Gold Medal " + (i+1) + ". "+ players[i].name + " - " + players[i].score + "pts");
                break;
            case 1:
                console.log(" Silver Medal " + (i+1) + ". "+ players[i].name + " - " + players[i].score + "pts");
                break;
            case 2:
                console.log(" Bronze Medal " + (i+1) + ". "+ players[i].name + " - " + players[i].score + "pts");
                break;
            default:
                console.log(i+1 + ". "+ players[i].name + " - " + players[i].score + "pts" );
            }
        }
    }
  
players = [
    { name: "Mario", score: 1000 },
    { name: "Luigi", score: 900 },
    { name: "Yoshi", score: 800 },
    { name: "Peach", score: 850 },
    { name: "Phong", score: 500 },
    { name: "Linh", score: 950 }
];
 
printLeaderboard(players);