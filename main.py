import pygame
import math

# 초기화
pygame.init()

# 설정
WIDTH, HEIGHT = 800, 400
FPS = 60
WHITE = (255, 255, 255)
GREEN = (67, 142, 62)
RED = (229, 57, 53)

screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Python Haxball")
clock = pygame.time.Clock()

# 객체 설정
player = {"x": 150, "y": 200, "radius": 15, "speed": 5}
ball = {"x": 400, "y": 200, "radius": 10, "dx": 0, "dy": 0, "friction": 0.98}

running = True
while running:
    screen.fill(GREEN)
    
    # 1. 이벤트 처리
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

    # 2. 플레이어 조작 (키 입력)
    keys = pygame.key.get_pressed()
    if keys[pygame.K_LEFT] or keys[pygame.K_a]: player["x"] -= player["speed"]
    if keys[pygame.K_RIGHT] or keys[pygame.K_d]: player["x"] += player["speed"]
    if keys[pygame.K_UP] or keys[pygame.K_w]: player["y"] -= player["speed"]
    if keys[pygame.K_DOWN] or keys[pygame.K_s]: player["y"] += player["speed"]

    # 벽 경계 제한
    player["x"] = max(player["radius"], min(WIDTH - player["radius"], player["x"]))
    player["y"] = max(player["radius"], min(HEIGHT - player["radius"], player["y"]))

    # 3. 충돌 로직
    dist = math.hypot(ball["x"] - player["x"], ball["y"] - player["y"])
    min_dist = player["radius"] + ball["radius"]

    if dist < min_dist:
        angle = math.atan2(ball["y"] - player["y"], ball["x"] - player["x"])
        force = 7
        ball["dx"] = math.cos(angle) * force
        ball["dy"] = math.sin(angle) * force
        
        # 겹침 방지 보정
        ball["x"] = player["x"] + math.cos(angle) * min_dist
        ball["y"] = player["y"] + math.sin(angle) * min_dist

    # 4. 공 물리 이동
    ball["x"] += ball["dx"]
    ball["y"] += ball["dy"]
    ball["dx"] *= ball["friction"]
    ball["dy"] *= ball["friction"]

    # 공 벽 튕기기
    if ball["x"] - ball["radius"] < 0 or ball["x"] + ball["radius"] > WIDTH:
        ball["dx"] *= -0.8
    if ball["y"] - ball["radius"] < 0 or ball["y"] + ball["radius"] > HEIGHT:
        ball["dy"] *= -0.8

    # 5. 그리기
    # 경기장 선
    pygame.draw.rect(screen, WHITE, (0, 0, WIDTH, HEIGHT), 5)
    pygame.draw.line(screen, WHITE, (WIDTH//2, 0), (WIDTH//2, HEIGHT), 2)
    pygame.draw.circle(screen, WHITE, (WIDTH//2, HEIGHT//2), 50, 2)

    # 플레이어와 공
    pygame.draw.circle(screen, RED, (int(player["x"]), int(player["y"])), player["radius"])
    pygame.draw.circle(screen, WHITE, (int(ball["x"]), int(ball["y"])), ball["radius"])

    pygame.display.flip()
    clock.tick(FPS)

pygame.quit()
