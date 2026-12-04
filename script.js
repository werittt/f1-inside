function showTeam(team, points) {
    console.log("Команда: " + team);
    console.log("Очки: " + points);
}

showTeam("Mercedes", 450);

function showDriver(name, team, wins) {
    console.log("Пилот: " + name);
    console.log("Команда: " + team);
    console.log("Победы: " + wins)
}

showDriver("Макс Ферстаппен", "Red Bull Racing", 4);

function calculatePoints(racePoints, sprintPoints) {
    return racePoints + sprintPoints;
}

let total = calculatePoints(25, 8);

console.log(total);

function calculateWins(firstFriverWins, secondDriverWins) {
    return firstFriverWins - secondDriverWins;
}

let difference = calculateWins(7, 4);
console.log(difference);

let teams = ["Mercedes", "Red Bull Racing", "Scuderia Ferrari"];
console.log(teams[1]);
teams.push("Williams");
console.log(teams);
teams.push("McLaren");
teams.pop();
console.log(teams);

let drivers = ["Max Verstappen", "Charles Leclerc", "Valterri Bottas", "Checo Perez"];
console.log(drivers.length);

teams.pop();
for (let i = 0; i < teams.length; i++) {
    console.log((i + 1) + ". " + teams[i]);
}