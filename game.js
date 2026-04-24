const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// 1. 초기 설정
let ball = { x: 400, y: 200, radius: 10, dx: 0, dy: 0, friction: 0.98 };
let player = { x: 150, y: 200, radius: 15, color: "#E53935", speed: 4 };
let keys = {};

// 키보드 이벤트 리스너
window.addEventListener("keydown", (e) => keys[e.code] = true);
window.addEventListener("keyup", (e) => keys[e.code] = false);

function update() {
    // 2. 플레이어 이동 조작
    if (keys["ArrowUp"] || keys["KeyW"]) player.y -= player.speed;
    if (keys["ArrowDown"] || keys["KeyS"]) player.y += player.speed;
    if (keys["ArrowLeft"] || keys["KeyA"]) player.x -= player.speed;
    if (keys["ArrowRight"] || keys["KeyD"]) player.x += player.speed;

    // 경기장 벽 제한 (플레이어)
    player.x = Math.max(player.radius, Math.min(canvas.width - player.radius, player.x));
    player.y = Math.max(player.radius, Math.min(canvas.height - player.radius, player.y));

    // 3. 충돌 로직 (플레이어와 공)
    let dist = Math.hypot(ball.x - player.x, ball.y - player.y);
    let minDist = player.radius + ball.radius;

    if (dist < minDist) {
        // 충돌 발생 시 각도 계산
        let angle = Math.atan2(ball.y - player.y, ball.x - player.x);
        let force = 5; // 밀려나는 힘

        // 공에 속도 부여
        ball.dx = Math.cos(angle) * force;
        ball.dy = Math.sin(angle) * force;

        // 공이 플레이어 몸 안으로 겹치지 않게 위치 보정
        ball.x = player.x + Math.cos(angle) * minDist;
        ball.y = player.y + Math.sin(angle) * minDist;
    }

    // 4. 공의 물리 효과 (마찰력 및 벽 튕기기)
    ball.x += ball.dx;
    ball.y += ball.dy;
    
    // 마찰력 적용 (서서히 멈추게 함)
    ball.dx *= ball.friction;
    ball.dy *= ball.friction;

    // 벽 튕기기
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) ball.dx *= -0.7;
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) ball.dy *= -0.7;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 공 그리기
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.shadowBlur = 10;
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.closePath();

    // 플레이어 그리기
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
    ctx.fillStyle = player.color;
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.closePath();

    update();
    requestAnimationFrame(draw);
}

draw();
