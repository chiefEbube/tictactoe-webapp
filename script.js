const players = [
    { name: "David", symbol: "X" },
    { name: "Elizabeth", symbol: "O" }
];

// Declare a players variable containing 2 objects and each objects contains a player name and symbol

let currentPlayerIndex = 0

document.getElementById("p1-name").textContent = players[0].name
document.getElementById("p2-name").textContent = players[1].name

const squares = document.querySelectorAll(".square")

squares[0].addEventListener("click", function(){
    squares[0].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[1].addEventListener("click", function(){
    squares[1].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[2].addEventListener("click", function(){
    squares[2].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[3].addEventListener("click", function(){
    squares[3].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[4].addEventListener("click", function(){
    squares[4].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[5].addEventListener("click", function(){
    squares[5].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[6].addEventListener("click", function(){
    squares[6].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[7].addEventListener("click", function(){
    squares[7].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})

squares[8].addEventListener("click", function(){
    squares[8].textContent = players[currentPlayerIndex].symbol;
    
    if (currentPlayerIndex === 0) {
        currentPlayerIndex = 1
    } else {
        currentPlayerIndex = 0
    }
})