// =============================
// Professional Snake Game
// Part 3.1
// =============================

// Canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Size
const box = 20;
const rows = canvas.width / box;
const cols = canvas.height / box;

// Snake
let snake = [];
snake.push({
    x: 10,
    y: 10
});

// Direction
let direction = "RIGHT";
let nextDirection = "RIGHT";

// Food
let food = randomFood();

// Game
let game = null;
let speed = 120;

// Score
let score = 0;
let lives = 3;

// High Score
let highScore = localStorage.getItem("snakeHighScore") || 0;
document.getElementById("highScore").innerHTML = highScore;

// Pause
let paused = false;

// Buttons
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");

// Events
startBtn.addEventListener("click", startGame);
pauseBtn.addEventListener("click", pauseGame);
restartBtn.addEventListener("click", restartGame);

document.addEventListener("keydown", changeDirection);

// -----------------------------
// Mobile Controls
// -----------------------------

function moveUp() {
    if(direction!="DOWN")
        nextDirection="UP";
}

function moveDown() {
    if(direction!="UP")
        nextDirection="DOWN";
}

function moveLeft() {
    if(direction!="RIGHT")
        nextDirection="LEFT";
}

function moveRight() {
    if(direction!="LEFT")
        nextDirection="RIGHT";
}

// -----------------------------
// Keyboard
// -----------------------------

function changeDirection(e){

    if(e.key=="ArrowUp" && direction!="DOWN")
        nextDirection="UP";

    if(e.key=="ArrowDown" && direction!="UP")
        nextDirection="DOWN";

    if(e.key=="ArrowLeft" && direction!="RIGHT")
        nextDirection="LEFT";

    if(e.key=="ArrowRight" && direction!="LEFT")
        nextDirection="RIGHT";
}

// -----------------------------
// Random Food
// -----------------------------

function randomFood(){

    return{

        x:Math.floor(Math.random()*rows),

        y:Math.floor(Math.random()*cols)

    };

}

// -----------------------------
// Start Game
// -----------------------------

function startGame(){

    if(game!=null) return;

    game=setInterval(draw, speed);

}

// -----------------------------
// Pause
// -----------------------------

function pauseGame(){

    if(!paused){

        clearInterval(game);

        game=null;

        paused=true;

        pauseBtn.innerHTML="Resume";

    }

    else{

        paused=false;

        pauseBtn.innerHTML="Pause";

        game=setInterval(draw,speed);

    }

}

// -----------------------------
// Restart
// -----------------------------

function restartGame(){

    clearInterval(game);

    snake=[];}


    // =====================================
// Professional Snake Game
// Part 3.2
// =====================================

// Draw Game
function draw() {

    direction = nextDirection;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x * box, food.y * box, box, box);

    // Draw Snake
    for (let i = 0; i < snake.length; i++) {

        if (i == 0)
            ctx.fillStyle = "#00ff66";
        else
            ctx.fillStyle = "#00aa33";

        ctx.fillRect(
            snake[i].x * box,
            snake[i].y * box,
            box,
            box
        );

        ctx.strokeStyle = "#000";
        ctx.strokeRect(
            snake[i].x * box,
            snake[i].y * box,
            box,
            box
        );
    }

    // Head Position
    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction == "UP") headY--;
    if (direction == "DOWN") headY++;
    if (direction == "LEFT") headX--;
    if (direction == "RIGHT") headX++;

    let newHead = {
        x: headX,
        y: headY
    };

    // Eat Food
    if (headX == food.x && headY == food.y) {

        score++;

        document.getElementById("score").innerHTML = score;

        food = randomFood();

    } else {

        snake.pop();

    }

    // Wall Collision
    if (
        headX < 0 ||
        headY < 0 ||
        headX >= rows ||
        headY >= cols
    ) {

        gameOver();
        return;

    }

    // Self Collision
    for (let i = 0; i < snake.length; i++) {

        if (
            snake[i].x == newHead.x &&
            snake[i].y == newHead.y
        ) {

            gameOver();
            return;

        }

    }

    snake.unshift(newHead);

}

// ==========================
// Game Over
// ==========================

function gameOver() {

    clearInterval(game);

    game = null;

    if (score > highScore) {

        highScore = score;

        localStorage.setItem(
            "snakeHighScore",
            highScore
        );

        document.getElementById("highScore").innerHTML =
            highScore;

    }

    alert("Game Over!\n\nScore : " + score);

}


// =====================================
// Professional Snake Game
// Part 3.3
// =====================================

// Lives
let missedFood = 0;
const maxMissedFood = 25;

// Bomb
let bomb = randomBomb();

// Walking Man
let man = null;
let manActive = false;

// -------------------------
// Random Bomb
// -------------------------

function randomBomb(){

    return{

        x:Math.floor(Math.random()*rows),

        y:Math.floor(Math.random()*cols)

    };

}

// -------------------------
// Draw Bomb
// -------------------------

function drawBomb(){

    ctx.fillStyle="black";

    ctx.beginPath();

    ctx.arc(

        bomb.x*box+10,

        bomb.y*box+10,

        8,

        0,

        Math.PI*2

    );

    ctx.fill();

}

// -------------------------
// Walking Man
// -------------------------

function triggerMan(){

    if(manActive) return;

    manActive=true;

    man={

        x:-20,

        y:snake[snake.length-1].y*box,

        target:snake[snake.length-1].x*box

    };

}

// -------------------------
// Draw Man
// -------------------------

function drawMan(){

    if(!manActive) return;

    ctx.fillStyle="blue";

    ctx.fillRect(man.x,man.y,20,20);

    ctx.beginPath();

    ctx.arc(man.x+10,man.y-5,5,0,Math.PI*2);

    ctx.fillStyle="yellow";

    ctx.fill();

    man.x+=4;

    if(man.x>=man.target){

        for(let i=0;i<3;i++){

            if(snake.length>1)
                snake.pop();

        }

        manActive=false;

        man=null;

    }

}

// -------------------------
// Bomb Collision
// -------------------------

function checkBomb(head){

    if(head.x==bomb.x && head.y==bomb.y){

        lives--;

        document.getElementById("lives").innerHTML=lives;

        bomb=randomBomb();

        if(lives<=0){

            gameOver();

        }

    }

}

// =====================================
// Professional Snake Game
// Part 3.4 (Final)
// =====================================

// ---------- Sound Effects ----------
const eatSound = new Audio("sounds/eat.mp3");
const gameOverSound = new Audio("sounds/gameover.mp3");

// ---------- Play Eat Sound ----------
function playEatSound() {
    eatSound.currentTime = 0;
    eatSound.play();
}

// ---------- Play Game Over Sound ----------
function playGameOverSound() {
    gameOverSound.currentTime = 0;
    gameOverSound.play();
}

// ---------- Win Message ----------
function checkWinner() {

    if (score >= 50) {

        clearInterval(game);

        alert("🎉 Congratulations!\nYou Win!");

    }

}

// ---------- Update High Score ----------
function updateHighScore() {

    if (score > highScore) {

        highScore = score;

        localStorage.setItem("snakeHighScore", highScore);

        document.getElementById("highScore").innerHTML = highScore;

    }

}

// ---------- Animate Score ----------
function animateScore() {

    const scoreBox = document.getElementById("score");

    scoreBox.style.transform = "scale(1.3)";

    setTimeout(() => {

        scoreBox.style.transform = "scale(1)";

    }, 150);

}