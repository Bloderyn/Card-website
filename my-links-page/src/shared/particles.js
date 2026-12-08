export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initializeEffects() {
  const canvas = document.getElementById("particles");
  if (!canvas) return undefined;

  const ctx = canvas.getContext("2d");
  const colors = [
    [161, 124, 73],
    [175, 143, 104],
    [152, 115, 131],
    [117, 129, 107],
  ];
  const count = 24;
  const points = [];
  let width = 0;
  let height = 0;
  let rafId;
  let lastTime = 0;
  // 30 frames a second look the same for slow dots, at a much lower cost.
  const frameDuration = 1000 / 30;

  const random = (min, max) => Math.random() * (max - min) + min;
  const reducedMotion = prefersReducedMotion();
  const sprites = colors.map(([red, green, blue]) => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const spriteContext = sprite.getContext("2d");
    const gradient = spriteContext.createRadialGradient(16, 16, 0, 16, 16, 16);

    gradient.addColorStop(0, `rgba(${red}, ${green}, ${blue}, 1)`);
    gradient.addColorStop(0.15, `rgba(${red}, ${green}, ${blue}, 0.9)`);
    gradient.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
    spriteContext.fillStyle = gradient;
    spriteContext.fillRect(0, 0, 32, 32);

    return sprite;
  });

  function makePoint(scatter) {
    const index = Math.floor(Math.random() * colors.length);
    const maxLife = random(300, 700);

    return {
      x: random(0, width || 1),
      y: scatter ? random(0, height || 1) : (height || 600) + 5,
      vx: random(-0.12, 0.12),
      vy: random(-0.55, -0.2),
      size: random(1, 2.2),
      life: scatter ? random(0, maxLife) : 0,
      maxLife,
      maxOpacity: random(0.2, 0.38),
      sprite: sprites[index],
    };
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    for (const point of points) {
      if (point.x > width) point.x = random(0, width);
      if (point.y > height) point.y = random(0, height);
    }
  }

  function drawFrame(time) {
    rafId = requestAnimationFrame(drawFrame);
    const elapsed = time - lastTime;
    // The slack lets a 60 Hz screen draw every other frame, not every third.
    if (elapsed < frameDuration - 4) return;
    lastTime = time;
    // Speeds are per 60th of a second, so they match on every screen. The cap
    // stops dots jumping after the tab was in the background.
    const steps = Math.min(elapsed, 100) / (1000 / 60);
    ctx.clearRect(0, 0, width, height);

    for (const point of points) {
      point.life += steps;
      point.x += point.vx * steps;
      point.y += point.vy * steps;

      const halfLife = point.maxLife / 2;
      const opacity =
        point.life < halfLife
          ? (point.life / halfLife) * point.maxOpacity
          : ((point.maxLife - point.life) / halfLife) * point.maxOpacity;

      if (point.life >= point.maxLife) Object.assign(point, makePoint(false));

      ctx.globalAlpha = Math.max(0, opacity);
      const diameter = point.size * 12;
      ctx.drawImage(
        point.sprite,
        point.x - diameter / 2,
        point.y - diameter / 2,
        diameter,
        diameter,
      );
    }

    ctx.globalAlpha = 1;
  }

  if (!reducedMotion) {
    window.addEventListener("resize", resize);
    resize();
    for (let index = 0; index < count; index += 1) {
      points.push(makePoint(true));
    }
    rafId = requestAnimationFrame(drawFrame);
  }

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    ctx.clearRect(0, 0, width, height);
  };
}
