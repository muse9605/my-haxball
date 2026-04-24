const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// 공 설정
let ball = { x: 400, y: 200, radius: 10, dx: 2, dy: 2 };

// 플레이어 설정
let player = { x: 50, y: 200, radius: 15, color: "red" };

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 공 그리기
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();

    // 플레이어 그리기
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
    ctx.fillStyle = player.color;
    ctx.fill();
    ctx.closePath();

    // 간단한 물리: 벽 튕기기
    if (ball.x + ball.dx > canvas.width || ball.x + ball.dx < 0) ball.dx = -ball.dx;
    if (ball.y + ball.dy > canvas.height || ball.y + ball.dy < 0) ball.dy = -ball.dy;

    ball.x += ball.dx;
    ball.y += ball.dy;

    requestAnimationFrame(draw);
}

draw();
