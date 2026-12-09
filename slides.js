(function turtleSlides() {
  "use strict";

  const sprite = new Image();
  sprite.src = "usagi.gif";
  const create = (tag, className = "", text = "") => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  };
  const makeButton = (text, primary = false) => {
    const button = create("button", `button ${primary ? "primary" : "subtle"}`, text);
    button.type = "button";
    return button;
  };
  const rad = (degrees) => degrees * Math.PI / 180;
  const signed = (number) => Math.round(number) === 0 ? 0 : Math.round(number);
  const point = (x = 0, y = 0) => ({ x, y });
  const step = ({ x, y }, length, heading) => point(x + length * Math.cos(rad(heading)), y + length * Math.sin(rad(heading)));
  const drawLine = (ctx, first, last) => {
    ctx.beginPath();
    ctx.moveTo(first.x, first.y);
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  };

  function turtle(ctx, x, y, heading, color, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-rad(heading));
    ctx.scale(scale, scale);
    const oval = (cx, cy, rx, ry, fill) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
      ctx.fillStyle = fill;
      ctx.fill();
    };
    for (const [dx, dy] of [[-8, -8], [-8, 8], [6, -9], [6, 9]]) {
      oval(dx, dy, 4.2, 3.5, color);
    }
    oval(-12, 0, 4, 2.4, color);
    oval(12, 0, 6, 5, color);
    oval(0, 0, 11.3, 8.4, "#164a44");
    oval(0, 0, 8.8, 6.2, color);
    oval(14, -1, 1.25, 1.25, "#122637");
    oval(0, 0, 4.3, 3.6, "#ffffff42");
    ctx.restore();
  }

  function scene(canvas, dark = false, axes = false, scale = 1) {
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.strokeStyle = dark ? "#f0e9ff1f" : "#30245319";
    const spacing = 25 * scale;
    for (let x = centerX % spacing; x < width; x += spacing) {
      drawLine(ctx, point(x + .5, 0), point(x + .5, height));
    }
    for (let y = centerY % spacing; y < height; y += spacing) {
      drawLine(ctx, point(0, y + .5), point(width, y + .5));
    }
    if (axes) {
      ctx.strokeStyle = "#45655783";
      ctx.fillStyle = "#3e5f54";
      ctx.font = "13px Malgun Gothic, sans-serif";
      drawLine(ctx, point(11, centerY), point(width - 12, centerY));
      drawLine(ctx, point(centerX, 11), point(centerX, height - 12));
      ctx.fillText("x", width - 19, centerY - 7);
      ctx.fillText("y", centerX + 7, 17);
      ctx.fillText("0", centerX + 6, centerY + 16);
      for (const number of [-100, 100]) {
        ctx.fillText(String(number), centerX + number * scale - 12, centerY + 17);
        ctx.fillText(String(number), centerX - 30, centerY - number * scale + 4);
      }
    }
    return { ctx, screen: ({ x, y }) => point(centerX + x * scale, centerY - y * scale) };
  }

  function linePath(ctx, points, color, weight = 3) {
    ctx.beginPath();
    points.forEach(({ x, y }, i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function paths(angle, count, length) {
    const points = [point()];
    for (let index = 0; index < count; index++) {
      points.push(step(points.at(-1), length(index), -angle * index));
    }
    return points;
  }

  function fit(canvas, points, fill = .79, maximum = Infinity) {
    const xs = points.map(({ x }) => x);
    const ys = points.map(({ y }) => y);
    const left = Math.min(...xs);
    const bottom = Math.min(...ys);
    const width = Math.max(...xs) - left || 1;
    const height = Math.max(...ys) - bottom || 1;
    const scale = Math.min(canvas.width * fill / width, canvas.height * fill / height, maximum);
    return ({ x, y }) => point(canvas.width / 2 + (x - left - width / 2) * scale, canvas.height / 2 - (y - bottom - height / 2) * scale);
  }

  function cover(canvas) {
    const kind = canvas.dataset.cover;
    const ctx = canvas.getContext("2d");
    if (kind === "bounce") {
      const width = canvas.width;
      const height = canvas.height;
      const start = point(width * .2, height * .62);
      const last = point(width * .8, height * .36);
      ctx.setLineDash([6, 8]);
      linePath(ctx, [start, last], "#299c80", 3);
      ctx.setLineDash([]);
      turtle(ctx, start.x, start.y, 20, "#93d8c1", 1.02);
      turtle(ctx, last.x, last.y, 20, "#98e6b4", 1.25);
      return;
    }
    const hero = kind === "hero";
    const points = paths(hero ? 93 : 92, hero ? 97 : 68, i => i * 2);
    const place = fit(canvas, points, hero ? .79 : .85);
    const colors = hero ? ["#4cf5bb", "#a6f4f5", "#fff488", "#ff9bbd", "#afa4ff"] : ["#4c31d9", "#6e4eea", "#228f84"];
    if (hero) {
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(-.12);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);
    }
    for (let i = 1; i < points.length; i++) {
      const color = colors[Math.floor(i / 6) % colors.length];
      if (hero) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 9;
      }
      linePath(ctx, [place(points[i - 1]), place(points[i])], color, hero ? 2.35 : 1.75);
    }
    if (hero) {
      ctx.shadowBlur = 0;
      const last = place(points.at(-1));
      turtle(ctx, last.x, last.y, 25, "#9dffd4", 1.5);
      ctx.restore();
    }
  }

  function buildDemo(element, { dark = false, hasCanvas = true } = {}) {
    const layout = create("div", "demo-layout");
    const board = create("div", `board${dark ? " neon" : ""}`);
    const controls = create("div", "controls");
    const canvas = hasCanvas ? create("canvas") : null;
    if (canvas) {
      canvas.width = 620;
      canvas.height = 340;
      canvas.setAttribute("aria-label", "실습 결과 미리 보기");
      canvas.setAttribute("role", "img");
      board.append(canvas);
    }
    layout.append(board, controls);
    element.append(layout);
    return { board, controls, canvas };
  }

  function slider(controls, title, minimum, maximum, initial, draw, unit = "", increment = 1) {
    const label = create("label", "", title);
    const output = create("output");
    output.setAttribute("aria-hidden", "true");
    const input = create("input");
    Object.assign(input, { type: "range", min: minimum, max: maximum, step: increment, value: initial });
    input.setAttribute("aria-label", title);
    const sync = () => { output.textContent = `${input.value}${unit}`; };
    input.addEventListener("input", () => { sync(); draw(); });
    label.append(output, input);
    controls.append(label);
    sync();
    return {
      get value() { return Number(input.value); },
      set value(number) { input.value = number; sync(); }
    };
  }

  function select(controls, title, options, draw) {
    const label = create("label", "", title);
    const field = create("select");
    for (const [value, text] of options) {
      const option = create("option", "", text);
      option.value = value;
      field.append(option);
    }
    field.addEventListener("change", draw);
    label.append(field);
    controls.append(label);
    return field;
  }

  function checkbox(controls, title, checked, draw) {
    const label = create("label", "check");
    const input = create("input");
    input.type = "checkbox";
    input.checked = checked;
    input.addEventListener("change", draw);
    label.append(input, document.createTextNode(title));
    controls.append(label);
    return input;
  }

  function quickChoices(controls, options) {
    const choices = create("div", "choices");
    for (const [text, action] of options) {
      const button = makeButton(text);
      button.addEventListener("click", action);
      choices.append(button);
    }
    controls.append(choices);
  }

  function drawPractice(element, kind) {
    const dark = kind === "spiral";
    const { canvas, controls } = buildDemo(element, { dark });
    const readout = create("p", "readout");
    let angle, count, size, color;
    function draw() {
      const { ctx } = scene(canvas, dark);
      if (kind === "flower") {
        ctx.strokeStyle = "#693dd6";
        ctx.lineWidth = 2.4;
        const radius = size.value;
        for (let index = 0; index < 8; index++) {
          const direction = rad(index * 45);
          ctx.beginPath();
          ctx.arc(310 + Math.sin(direction) * radius, 170 - Math.cos(direction) * radius, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
        readout.textContent = `t.circle(${radius})`;
        return;
      }
      const force = size.value;
      const points = kind === "corner"
        ? [point(), point(force, 0), step(point(force, 0), 80, -angle.value)]
        : paths(angle.value, count.value, index => dark ? index * force : 80);
      const map = dark
        ? fit(canvas, paths(angle.value, 90, index => index * 2), .8, 1.75)
        : fit(canvas, points, .76, 1.28);
      const drawn = points.map(map);
      const ink = dark ? color.value : "#643ed4";
      if (dark) {
        ctx.shadowBlur = 11;
        ctx.shadowColor = ink;
      }
      linePath(ctx, drawn, ink, dark ? 2.65 : 3.5);
      ctx.shadowBlur = 0;
      const last = drawn.at(-1);
      const first = drawn[0];
      if (dark) {
        ctx.fillStyle = "#ffffffad";
        ctx.beginPath();
        ctx.arc(first.x, first.y, 3, 0, 2 * Math.PI);
        ctx.fill();
      } else {
        turtle(ctx, last.x, last.y, kind === "corner" ? -angle.value : -angle.value * count.value, "#9ceabc");
      }
      if (kind === "polygon") readout.textContent = `range(${count.value}) · t.right(${angle.value})`;
      else if (kind === "corner") readout.textContent = `t.forward(${force}) · t.right(${angle.value})`;
      else readout.textContent = `for i in range(${count.value}) · t.right(${angle.value})`;
    }
    if (kind === "flower") {
      size = slider(controls, "꽃잎 반지름", 25, 68, 45, draw);
    } else if (kind === "corner") {
      size = slider(controls, "첫 이동 거리", 25, 160, 80, draw);
      angle = slider(controls, "오른쪽 회전", 0, 150, 90, draw, "°");
    } else if (kind === "polygon") {
      angle = slider(controls, "회전 각도", 40, 150, 90, draw, "°");
      count = slider(controls, "반복 횟수", 2, 8, 4, draw, "회");
      size = { value: 80 };
      quickChoices(controls, [
        ["사각형", () => { angle.value = 90; count.value = 4; draw(); }],
        ["삼각형", () => { angle.value = 120; count.value = 3; draw(); }]
      ]);
    } else {
      angle = slider(controls, "회전 각도", 60, 145, 91, draw, "°");
      count = slider(controls, "반복 횟수", 15, 90, 90, draw, "회");
      size = slider(controls, "이동 거리 배수", 1, 2, 2, draw);
      color = select(controls, "선 색", [["#8df9e3", "청록"], ["#ff9ee3", "분홍"], ["#ffe777", "노랑"]], draw);
      quickChoices(controls, [90, 91, 121].map(value => [`${value}°`, () => { angle.value = value; draw(); }]));
    }
    controls.append(readout);
    draw();
  }

  function placePractice(element, kind) {
    const { canvas, controls, board } = buildDemo(element);
    const readout = create("p", "readout");
    const editable = kind === "coords" || kind === "usagi";
    const width = 1.13;
    let x, y;
    let position = point(0, 0);
    function draw() {
      const { ctx, screen } = scene(canvas, false, true, width);
      if (kind === "stamp") {
        const stamps = [point(-100, 0), point(0, y.value), point(100, 0)];
        for (const stamp of stamps) {
          const spot = screen(stamp);
          turtle(ctx, spot.x, spot.y, 0, "#87c8f1", 1.1);
        }
        readout.textContent = `가운데 도장  (0, ${y.value})`;
        return;
      }
      if (editable) position = point(x.value, y.value);
      const spot = screen(position);
      if (kind === "coords") {
        const start = screen(point(-100, 0));
        linePath(ctx, [screen(point()), start, spot], "#208770", 2.7);
        turtle(ctx, spot.x, spot.y, 0, "#a2e6ac");
      } else if (sprite.complete && sprite.naturalWidth) {
        ctx.drawImage(sprite, spot.x - 20, spot.y - 35, 40, 70);
      }
      const move = kind === "coords" ? "t.goto" : "usagi.goto";
      readout.textContent = `${move}(${position.x}, ${position.y})`;
    }
    if (kind === "stamp") {
      y = slider(controls, "가운데 도장 y", -110, 110, 70, draw);
    } else if (editable) {
      x = slider(controls, "가로 x", -200, 200, 100, draw);
      y = slider(controls, "세로 y", -100, 100, 0, draw);
      board.classList.add("controls-pointer");
      board.addEventListener("click", (event) => {
        const rect = canvas.getBoundingClientRect();
        // Canvas may be letterboxed when projected in a short window.
        const factor = Math.min(rect.width / canvas.width, rect.height / canvas.height);
        const dx = (event.clientX - rect.left - rect.width / 2) / factor / width;
        const dy = -(event.clientY - rect.top - rect.height / 2) / factor / width;
        x.value = Math.round(dx);
        y.value = Math.round(dy);
        draw();
      });
    } else {
      const randomize = makeButton("좌표 다시 뽑기", true);
      randomize.addEventListener("click", () => {
        position = point(Math.floor(Math.random() * 201) - 100, Math.floor(Math.random() * 161) - 80);
        draw();
      });
      controls.append(randomize);
    }
    controls.append(readout);
    if (kind === "random" || kind === "usagi") sprite.addEventListener("load", draw, { once: true });
    draw();
  }

  function movePractice(element, kind) {
    const { canvas, controls } = buildDemo(element);
    const button = makeButton("왕복 실행", true);
    const readout = create("p", "readout");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame, angle, count, marks, pen;
    const extra = kind === "bounce-extra";
    const once = kind === "bounce-once";
    const start = point(-100, 0);
    const end = () => step(start, 200, angle.value);
    function render(amount = 0) {
      const { ctx, screen } = scene(canvas, false, true, 1.28);
      const finish = end();
      const firstAt = screen(start);
      const lastAt = screen(finish);
      ctx.setLineDash([5, 7]);
      linePath(ctx, [firstAt, lastAt], "#23836d75", 2);
      ctx.setLineDash([]);
      const whole = Math.floor(amount);
      const progress = whole % 2 === 0 ? amount - whole : 1 - (amount - whole);
      const current = point(start.x + (finish.x - start.x) * progress, start.y + (finish.y - start.y) * progress);
      const at = screen(current);
      if (pen.checked && amount > 0) linePath(ctx, [firstAt, amount >= 1 ? lastAt : at], "#19765f", 3);
      if (marks.checked && whole > 0) turtle(ctx, lastAt.x, lastAt.y, angle.value, "#9ccfdd", .84);
      if (marks.checked && whole > 1) turtle(ctx, firstAt.x, firstAt.y, angle.value + 180, "#9ccfdd", .84);
      turtle(ctx, at.x, at.y, angle.value + (whole % 2 ? 180 : 0), "#9ceabc");
      readout.textContent = `현재 위치 (${signed(current.x)}, ${signed(current.y)})`;
    }
    function stop() { cancelAnimationFrame(frame); }
    function reset() { stop(); render(); }
    angle = extra ? slider(controls, "출발 방향", 0, 45, 30, reset, "°") : { value: 0 };
    count = once ? { value: 2 } : slider(controls, "반복 횟수", 2, 6, 4, reset, "회");
    marks = extra ? checkbox(controls, "도장 남기기", true, reset) : { checked: false };
    pen = once ? checkbox(controls, "이동 선 그리기", false, reset) : { checked: false };
    button.addEventListener("click", () => {
      stop();
      const started = performance.now();
      const animate = (time) => {
        const amount = reduced ? count.value : Math.min((time - started) / 680, count.value);
        render(amount);
        if (amount < count.value) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    });
    controls.append(button, readout);
    render();
    element.stopPractice = stop;
  }

  function gamePractice(element, isHit) {
    if (isHit) {
      const { canvas, controls, board } = buildDemo(element);
      const readout = create("p", "readout", "중심에서 50 이내면 성공");
      const { ctx, screen } = scene(canvas, false, true, 1.4);
      function draw(guess) {
        scene(canvas, false, true, 1.4);
        const origin = screen(point());
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 70, 0, 2 * Math.PI);
        ctx.fillStyle = "#f5bd7052";
        ctx.fill();
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = "#a44623";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.setLineDash([]);
        if (sprite.complete && sprite.naturalWidth) ctx.drawImage(sprite, origin.x - 23, origin.y - 40, 46, 80);
        if (guess) {
          const end = screen(guess);
          const distance = Math.hypot(guess.x, guess.y);
          const color = distance <= 50 ? "#17734b" : "#ac3d37";
          linePath(ctx, [origin, end], color, 2.5);
          ctx.beginPath();
          ctx.arc(end.x, end.y, 5, 0, 2 * Math.PI);
          ctx.fillStyle = color;
          ctx.fill();
          readout.textContent = `거리 ${distance.toFixed(1)} · ${distance <= 50 ? "성공" : "범위 밖"}`;
        }
      }
      board.classList.add("controls-pointer");
      board.addEventListener("click", (event) => {
        const rect = canvas.getBoundingClientRect();
        const factor = Math.min(rect.width / canvas.width, rect.height / canvas.height);
        draw(point((event.clientX - rect.left - rect.width / 2) / factor / 1.4, -(event.clientY - rect.top - rect.height / 2) / factor / 1.4));
      });
      quickChoices(controls, [["가까운 곳", () => draw(point(32, 18))], ["먼 곳", () => draw(point(80, 28))]]);
      controls.append(readout);
      sprite.addEventListener("load", () => draw(), { once: true });
      draw();
      return;
    }
    const { board, controls } = buildDemo(element, { hasCanvas: false });
    board.classList.add("game-area");
    const status = create("p", "game-message", "시작을 눌러 한 판 해 보세요.");
    const target = create("button", "game-target");
    target.type = "button";
    target.setAttribute("aria-label", "우사기 클릭");
    target.hidden = true;
    const image = create("img");
    image.src = "usagi.gif";
    image.alt = "";
    target.append(image);
    board.append(status, target);
    const tally = create("p", "game-tally");
    tally.setAttribute("aria-live", "off");
    const limit = select(controls, "제한 시간", [[20, "20초"], [10, "10초"]], reset);
    const points = select(controls, "한 번 클릭", [[1, "1점"], [2, "2점"]], reset);
    const start = makeButton("게임 시작", true);
    const finish = makeButton("중지");
    finish.hidden = true;
    controls.append(start, finish, tally);
    let score = 0;
    let end = 0;
    let timer;
    let previous;
    function showTime(seconds) { tally.textContent = `남은 시간 ${seconds}초 · ${score}점`; }
    function place() {
      const maxX = Math.max(0, board.clientWidth - 84);
      const maxY = Math.max(0, board.clientHeight - 110);
      let x, y;
      for (let attempt = 0; attempt < 12; attempt++) {
        x = 42 + Math.random() * maxX;
        y = 55 + Math.random() * maxY;
        if (!previous || Math.hypot(x - previous.x, y - previous.y) > 62) break;
      }
      target.style.left = `${x}px`;
      target.style.top = `${y}px`;
      previous = point(x, y);
    }
    function stop(message, focus = false) {
      clearInterval(timer);
      timer = undefined;
      target.hidden = true;
      finish.hidden = true;
      start.hidden = false;
      limit.disabled = false;
      points.disabled = false;
      status.hidden = false;
      status.textContent = message;
      if (focus) start.focus({ preventScroll: true });
    }
    function reset() {
      score = 0;
      stop("시작을 눌러 한 판 해 보세요.");
      showTime(Number(limit.value));
    }
    function tick() {
      const remaining = Math.max(0, Math.ceil((end - performance.now()) / 1000));
      showTime(remaining);
      if (!remaining) stop(`게임 끝 · 최종 ${score}점`, true);
    }
    start.addEventListener("click", () => {
      score = 0;
      previous = undefined;
      end = performance.now() + Number(limit.value) * 1000;
      start.hidden = true;
      finish.hidden = false;
      limit.disabled = true;
      points.disabled = true;
      status.hidden = true;
      place();
      target.hidden = false;
      target.focus({ preventScroll: true });
      tick();
      timer = setInterval(tick, 90);
    });
    finish.addEventListener("click", () => stop(`종료 · 최종 ${score}점`, true));
    target.addEventListener("click", () => {
      if (!timer) return;
      if (performance.now() >= end) { tick(); return; }
      score += Number(points.value);
      place();
      tick();
    });
    window.addEventListener("resize", () => { if (timer) place(); });
    reset();
    element.stopPractice = reset;
  }

  function setupDeck() {
    const slides = [...document.querySelectorAll(".slide")];
    if (!slides.length) return;
    const steps = [...document.querySelectorAll("[data-step]")];
    const previous = document.querySelector("[data-prev]");
    const next = document.querySelector("[data-next]");
    const nextLesson = document.querySelector(".next-lesson");
    const progress = document.querySelector("[data-progress]");
    const nav = document.querySelector(".slide-nav");
    const full = document.querySelector("[data-fullscreen]");
    let active = -1;
    let focusOnChange = false;

    function showFromAddress() {
      const index = slides.findIndex(slide => `#${slide.id}` === location.hash);
      const requested = Math.max(index, 0);
      if (active === requested) return;
      if (active >= 0) slides[active].querySelector(".demo").stopPractice?.();
      active = requested;
      slides.forEach((slide, i) => { slide.hidden = i !== active; });
      steps.forEach((link, i) => {
        if (i === active) link.setAttribute("aria-current", "step");
        else link.removeAttribute("aria-current");
      });
      previous.disabled = active === 0;
      next.hidden = active === slides.length - 1;
      nextLesson.hidden = !next.hidden;
      progress.textContent = `${active + 1} / ${slides.length} 슬라이드`;
      if (focusOnChange) {
        slides[active].querySelector("h1").focus({ preventScroll: true });
        window.scrollTo(0, 0);
        focusOnChange = false;
      }
    }
    function go(index) {
      if (index < 0 || index >= slides.length || index === active) return;
      focusOnChange = true;
      location.hash = slides[index].id;
    }
    previous.addEventListener("click", () => go(active - 1));
    next.addEventListener("click", () => go(active + 1));
    steps.forEach((link, i) => link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      go(i);
    }));
    window.addEventListener("hashchange", showFromAddress);
    window.addEventListener("keydown", (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.target.closest("input, select, textarea, pre")) return;
      if (["ArrowRight", "PageDown", "ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        go(active + (["ArrowRight", "PageDown"].includes(event.key) ? 1 : -1));
      }
    });
    if (document.fullscreenEnabled) {
      full.hidden = false;
      full.addEventListener("click", async () => {
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch {
          full.textContent = "전체 화면을 열 수 없음";
        }
      });
      document.addEventListener("fullscreenchange", () => {
        full.textContent = document.fullscreenElement ? "전체 화면 닫기" : "전체 화면";
      });
    }
    document.body.dataset.ready = "";
    nav.hidden = false;
    showFromAddress();
  }

  async function copyExample(button) {
    const text = button.closest(".codebox").querySelector("pre").textContent;
    let copied = false;
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        // File URLs and restricted browsers can require a selection.
      }
    }
    if (!copied) {
      const field = create("textarea");
      field.value = text;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      copied = document.execCommand("copy");
      field.remove();
      button.focus();
    }
    button.textContent = copied ? "복사됨" : "코드를 선택해 복사";
    setTimeout(() => { button.textContent = "코드 복사"; }, 1700);
  }

  document.querySelectorAll("[data-cover]").forEach(cover);
  document.querySelectorAll("[data-demo]").forEach((element) => {
    const kind = element.dataset.demo;
    if (["spiral", "corner", "polygon", "flower"].includes(kind)) drawPractice(element, kind);
    else if (["coords", "stamp", "random", "usagi"].includes(kind)) placePractice(element, kind);
    else if (kind.startsWith("bounce")) movePractice(element, kind);
    else if (kind === "game" || kind === "hit") gamePractice(element, kind === "hit");
  });
  document.querySelectorAll(".copy").forEach(button => button.addEventListener("click", () => copyExample(button)));
  setupDeck();
})();
