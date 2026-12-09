# 거북이로 그리고, 움직이고, 놀기

파이썬의 변수, 조건문, 반복문을 써 본 학생들과 함께하는 3차시 수업입니다. 차시당 50분을 기준으로 하되, 학생들이 바꾼 결과를 살펴볼 시간을 충분히 둡니다. 교사는 시작 예제와 완성 예제를 미리 나눠 주고, 학생은 실행해 본 뒤 한두 줄을 바꿉니다.

수업 전에는 실습용 컴퓨터에서 파이썬으로 터틀 창이 열리는지 확인합니다. 시작 예제와 완성 예제는 별도 파일에 저장하고, 다시 실행할 때는 이전 터틀 창을 닫습니다. 짧은 교체 코드는 안내된 줄에 넣어 실행합니다.

## 1차시. 네온 소용돌이 그리기

### 완성 그림 먼저 보기 · 5분

교사가 네온 소용돌이 완성 예제를 먼저 실행합니다. 선이 짧은 곳에서 시작해 바깥으로 뻗어 나가는 모습을 함께 봅니다.

### 거북이로 ㄱ자 그리기 · 8분

터틀 창이 열리면 거북이는 화면 가운데에서 오른쪽을 바라봅니다. `import turtle as t`는 터틀 명령을 `t`라는 짧은 이름으로 쓰겠다는 뜻입니다. `t.forward(80)`은 지금 바라보는 방향으로 80만큼 이동하고, `t.right(90)`은 그 자리에서 오른쪽으로 90도 방향을 바꿉니다. 펜이 내려가 있어서 움직인 자리에 선이 남습니다. 맨 끝의 `t.done()`은 그림을 다 그린 뒤에도 창을 열어 둡니다.

시작 예제를 실행합니다. 첫 번째 `80`을 `120`으로 바꾸거나, `right(90)`을 `right(45)`로 바꿔 어느 선이 달라지는지 봅니다.

```python
import turtle as t

t.shape("turtle")
t.forward(80)
t.right(90)
t.forward(80)
t.done()
```

### 사각형에서 삼각형으로 · 8분

`for i in range(4)`는 들여쓰기된 두 줄을 한 묶음으로 네 번 실행합니다. 한 변을 그린 뒤 90도씩 돌기 때문에 네 번 움직이면 출발점으로 돌아오고, 네 번 돌면 처음 바라보던 방향을 다시 바라봅니다.

앞 예제에서 `forward`와 `right`가 있는 세 줄을 아래 코드로 바꿉니다. `t.done()`은 맨 아래에 둡니다. 먼저 `range(4)`를 `range(3)`으로 바꿔 어디에서 멈추는지 봅니다. 이어서 회전 각도도 `90`에서 `120`으로 바꾸면 세 변이 만나 삼각형이 됩니다.

```python
for i in range(4):
    t.forward(80)
    t.right(90)
```

### 원을 겹쳐 꽃 그리기 · 9분

`circle(45)`는 반지름이 45인 원을 한 바퀴 그린 뒤 그리기 시작한 자리로 돌아옵니다. 여기서 방향을 45도 바꾸고 원을 다시 그리면 옆에 새 꽃잎이 생깁니다. 예제를 실행한 뒤 `circle(45)`의 `45`를 `30`이나 `60`으로 바꿔 꽃잎 크기를 비교합니다.

```python
import turtle as t

t.color("purple")
t.speed(0)

for i in range(8):
    t.circle(45)
    t.right(45)

t.done()
```

### 네온 소용돌이 그리기 · 12분

`range(90)`에서 `i`는 0부터 89까지 하나씩 커집니다. 이동 거리를 `i * 2`로 정하면 처음에는 0, 다음에는 2, 그다음에는 4만큼 움직입니다. 90도씩 네 번 돌면 처음 방향으로 돌아오고, 91도씩 네 번 돌면 처음 방향에서 4도 더 돌아 있습니다. 이 작은 차이가 반복되면서 소용돌이 모양이 달라집니다.

완성 예제를 실행한 뒤 `91`을 `90`으로 바꿔 두 그림을 비교해 봅니다.

```python
import turtle as t

t.shape("turtle")
t.bgcolor("black")
t.color("cyan")
t.speed(8)

for i in range(90):
    t.forward(i * 2)
    t.right(91)

t.done()
```

### 마음에 드는 소용돌이 고르기 · 8분

각도를 `121`로 바꾸거나, `i * 2`를 `i * 1`로 바꿔 소용돌이의 크기를 비교합니다. 마음에 드는 모양을 골랐다면 선 색을 `"magenta"`나 `"yellow"`로 바꿔 봅니다. 원하면 옆 친구에게 화면을 보여 줍니다.

## 2차시. 거북이 왕복시키기

### 움직임 먼저 보기 · 5분

교사가 완성 예제로 거북이가 화면 안에서 오가는 모습을 보여 줍니다. 거북이가 어느 쪽에서 방향을 바꾸는지 함께 봅니다.

### 왼쪽과 오른쪽으로 이동하기 · 8분

화면 가운데의 좌표는 `(0, 0)`입니다. 첫 번째 숫자 `x`는 가로 위치로, 음수면 왼쪽, 양수면 오른쪽입니다. 두 번째 숫자 `y`는 세로 위치로, 음수면 아래, 양수면 위입니다. `goto(x, y)`는 거북이가 어디에 있든 그 좌표로 이동시킵니다. `forward(80)`은 지금 서 있는 자리와 바라보는 방향을 기준으로 움직입니다.

시작 예제를 실행합니다. 두 번째 `goto`의 `0`을 `60`으로 바꾸면 도착점이 위로 올라갑니다.

```python
import turtle as t

t.shape("turtle")
t.goto(-100, 0)
t.goto(100, 0)
t.done()
```

### 화면에 거북이 도장 찍기 · 9분

`stamp()`는 현재 자리에 거북이 모양을 복사해 남깁니다. `penup()`으로 펜을 들어도 도장은 찍을 수 있습니다. 세 도장이 어디에 놓일지 짐작한 뒤 실행하고, 가운데 도장의 `y` 좌표 `70`을 `-70`으로 바꿔 배치를 비교합니다.

```python
import turtle as t

t.shape("turtle")
t.color("royalblue")
t.penup()
t.goto(-100, 0)
t.stamp()
t.goto(0, 70)
t.stamp()
t.goto(100, 0)
t.stamp()
t.hideturtle()
t.done()
```

### 선 없이 한 번 왕복하기 · 10분

`penup()`은 종이에서 펜을 떼듯이, 거북이가 움직일 때 선이 남지 않게 합니다. `goto(-100, 0)`으로 왼쪽에 가도 거북이가 바라보는 방향은 그대로입니다. 처음처럼 오른쪽을 바라보므로 `forward(200)`을 하면 오른쪽으로 가고, `right(180)`으로 반 바퀴 돈 다음 같은 거리만큼 움직이면 출발점으로 돌아옵니다.

왼쪽과 오른쪽으로 이동했던 시작 예제를 다시 엽니다. 첫 번째 `goto` 바로 위에 `t.penup()`을 넣고 실행해 선이 사라지는 걸 확인합니다. 두 번째 `goto` 한 줄을 아래 코드로 바꿔 왕복하는 모습을 봅니다.

```python
t.forward(200)
t.right(180)
t.forward(200)
```

### 반복문으로 왕복 이어 가기 · 12분

완성 예제를 실행합니다. 한 번 반복할 때마다 거북이가 앞으로 가서 반 바퀴 돕니다. `range(4)`를 `range(3)`으로 바꾸고, 거북이가 마지막에 왼쪽과 오른쪽 중 어디에 멈출지 짐작한 뒤 실행해 봅니다.

```python
import turtle as t

t.shape("turtle")
t.color("green")
t.penup()
t.goto(-100, 0)
t.speed(2)

for i in range(4):
    t.forward(200)
    t.right(180)

t.done()
```

### 왕복 길 바꿔 보기 · 6분

완성 예제의 `t.goto(-100, 0)` 바로 아래에 `t.left(30)`을 넣어 대각선으로 오가게 합니다. 방향을 바꾸는 자리에 표시를 남기고 싶으면 반복문 안의 `t.forward(200)` 바로 아래에 같은 들여쓰기로 `t.stamp()`를 넣어 봅니다. `"turtle"`을 `"circle"`로 바꿔 공 모양으로 움직여도 좋습니다.

## 3차시. 우사기 클릭 게임

교사는 [완성 예제](clicker.py), 시작 예제와 [우사기 이미지](usagi.gif)를 같은 폴더에 둡니다. 학생들은 그 폴더에서 파이썬 파일을 실행합니다. 우사기 그림은 애니메이션 공식 캐릭터 소개에서 가져왔습니다. [치이카와 공식 캐릭터 소개](https://www.anime-chiikawa.jp/chara.html)

### 우사기 클릭 게임 먼저 해 보기 · 5분

20초 동안 화면에 나타나는 우사기를 클릭합니다. 클릭할 때마다 1점이 오르고, 우사기가 다른 곳으로 이동합니다. 창 제목에서 남은 시간과 점수를 확인합니다.

### 우사기 그림 띄우기 · 10분

`screen = t.Screen()`으로 화면을 준비하고 `screen.register_shape("usagi.gif")`로 그림을 등록합니다. `usagi = t.Turtle()`은 캐릭터로 쓸 거북이를 만들고 그 이름을 `usagi`로 정합니다. `usagi.shape("usagi.gif")`로 모양을 바꾸고 `usagi.goto()`로 그 캐릭터를 움직입니다.

시작 예제를 실행해 우사기를 화면에 띄웁니다. 2차시에 썼던 `goto()`를 다시 써서 `usagi.goto(100, 0)`을 `usagi.goto(-100, 60)`으로 바꾸고 그림이 어디로 옮겨 가는지 확인합니다.

```python
import turtle as t

screen = t.Screen()
screen.setup(600, 400)
screen.bgcolor("lavender")
screen.register_shape("usagi.gif")

usagi = t.Turtle()
usagi.shape("usagi.gif")
usagi.penup()
usagi.goto(100, 0)

screen.mainloop()
```

### 실행할 때마다 우사기 위치 바꾸기 · 10분

`random.randint(-100, 100)`은 -100과 100을 포함해 그 사이의 정수 하나를 무작위로 고릅니다. 아래 코드는 가로 위치와 세로 위치를 각각 뽑아 `usagi.goto()`에 전달합니다. 게임에서도 우사기를 맞힐 때마다 이 방법으로 새 좌표를 뽑습니다.

시작 예제의 `import turtle as t` 아래에 `import random`을 추가합니다. `goto` 줄을 아래처럼 바꾼 뒤 여러 번 실행해 봅니다.

```python
usagi.goto(random.randint(-100, 100), random.randint(-80, 80))
```

### 클릭했을 때 일어나는 일 살펴보기 · 15분

게임이 시작되면 `start`에 시작 시각을 저장합니다. 현재 시각에서 `start`를 빼면 몇 초가 지났는지 알 수 있습니다. `while`은 그 시간이 `limit`보다 작은 동안 클릭 위치를 확인하고 화면을 갱신합니다.

`click`은 마지막으로 클릭한 자리를 기억하는 숨은 거북이입니다. `usagi.distance(click)`은 우사기 중심에서 그 자리까지의 거리를 구합니다. 중심에서 50 이내를 클릭하면 `if` 아래의 코드가 실행됩니다. `score = score + 1`은 지금 점수에 1을 더해 다시 저장합니다. 그다음 우사기를 새 위치로 옮기고, 클릭 표시를 화면 밖으로 보내 같은 클릭이 또 점수로 계산되지 않게 합니다.

완성 예제를 다시 실행해 빈 곳과 우사기를 한 번씩 클릭해 봅니다. 코드에서 점수를 1 올리는 줄과 우사기를 무작위 위치로 옮기는 줄을 함께 찾습니다. 원하는 학생은 `score = score + 1`의 `1`을 `2`로 바꿔 한 번 클릭할 때 몇 점씩 오르는지 확인합니다.

```python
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
```

### 한 가지 바꾸고 다시 한 판 · 10분

`limit = 20`을 `limit = 10`으로 바꾸거나 `screen.bgcolor("lavender")`의 색을 `"lightblue"`로 바꾼 뒤 한 판 더 해 봅니다. 원하면 친구와 번갈아 직접 바꾼 게임을 해 봅니다.
