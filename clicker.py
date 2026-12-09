import turtle as t
import random
import time

screen = t.Screen()
screen.setup(600, 400)
screen.bgcolor("lavender")
screen.tracer(0)
screen.register_shape("usagi.gif")

usagi = t.Turtle()
usagi.shape("usagi.gif")
usagi.penup()
usagi.goto(random.randint(-250, 250), random.randint(-150, 150))

# 마지막 클릭 위치를 기억하는 숨은 거북이
click = t.Turtle(visible=False)
click.penup()
click.setx(1000)
screen.onclick(click.goto)

score = 0
limit = 20
start = time.monotonic()

while time.monotonic() - start < limit:
    if usagi.distance(click) <= 50:
        score = score + 1
        usagi.goto(random.randint(-250, 250), random.randint(-150, 150))
        click.setx(1000)

    remaining = limit - int(time.monotonic() - start)
    screen.title(f"우사기 클릭 게임 | 남은 시간 {remaining}초 | {score}점")
    screen.update()
    time.sleep(0.02)

screen.onclick(None)
usagi.hideturtle()
screen.title(f"게임 끝 | 최종 점수 {score}점")
screen.update()
screen.mainloop()
