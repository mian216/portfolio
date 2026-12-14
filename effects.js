// ===== 星星 =====
(function () {
  // 使用者系統設定「減少動態效果」時，不顯示星星
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'stars';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let w, h;
  function resize() { w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
  resize();
  addEventListener('resize', resize);

  const count = innerWidth < 600 ? 25 : 55;       // 手機少一點，比較不卡
  const stars = Array.from({ length: count }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 5 + 3,                     // 星星大小
    speed: Math.random() * 0.5 + 0.2,             // 下落速度
    rot: Math.random() * Math.PI,                 // 旋轉角度
    spin: (Math.random() - 0.5) * 0.02,           // 旋轉速度
    phase: Math.random() * Math.PI * 2            // 閃爍的相位
  }));

  // 畫一顆五角星：外圈 5 個尖角、內圈 5 個凹點，共 10 個點連起來
  function drawStar(x, y, r, rot) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? r : r * 0.45;
      const angle = rot + (i * Math.PI) / 5 - Math.PI / 2;
      ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
    }
    ctx.closePath();
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#d4b06a';                    // 金色
    ctx.shadowColor = 'rgba(212,176,106,.8)';     // 發光感
    ctx.shadowBlur = 8;
    stars.forEach(s => {
      s.y += s.speed;
      s.rot += s.spin;
      s.phase += 0.04;
      ctx.globalAlpha = 0.45 + 0.45 * Math.sin(s.phase);   // 忽明忽暗的閃爍
      if (s.y > h + 10) { s.y = -10; s.x = Math.random() * w; }
      drawStar(s.x, s.y, s.r, s.rot);
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
})();

// ===== 鼠標拖尾 =====
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let last = 0;
  document.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - last < 25) return;                  // 限制頻率，避免產生太多元素
    last = now;
    const t = document.createElement('span');
    t.className = 'trail';
    t.style.left = e.clientX + 'px';
    t.style.top = e.clientY + 'px';
    document.body.appendChild(t);
    t.addEventListener('animationend', () => t.remove());
  });
})();

// ===== 點擊冒泡泡 =====
document.addEventListener('click', (e) => {
  if (!e.target.closest('a, button, summary, .skill-tile, .card')) return;
  for (let i = 0; i < 8; i++) {
    const b = document.createElement('span');
    b.className = 'bubble';
    const size = Math.random() * 18 + 8;
    b.style.width = b.style.height = size + 'px';
    b.style.left = e.clientX + 'px';
    b.style.top = e.clientY + 'px';
    b.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');   // 左右隨機
    b.style.setProperty('--dy', -(Math.random() * 120 + 60) + 'px');  // 往上飄
    document.body.appendChild
