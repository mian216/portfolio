// ===== 雪花 =====
(function () {
  // 使用者系統設定「減少動態效果」時，不顯示雪花
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'snow';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let w, h;
  function resize() { w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
  resize();
  addEventListener('resize', resize);

  const count = innerWidth < 600 ? 40 : 90;      // 手機少一點，比較不卡
  const flakes = Array.from({ length: count }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 3 + 1,                    // 大小
    speed: Math.random() * 0.8 + 0.4,            // 下落速度
    drift: Math.random() * Math.PI * 2           // 左右飄的相位
  }));

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.95)';
    ctx.shadowColor = 'rgba(138,122,92,.5)';     // 淡淡的卡其陰影，米色底上才看得到
    ctx.shadowBlur = 4;
    flakes.forEach(f => {
      f.y += f.speed;
      f.drift += 0.01;
      f.x += Math.sin(f.drift) * 0.5;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }   // 掉到底就回到頂端
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);                 // 每一幀重畫
  }
  draw();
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
    document.body.appendChild(b);
    b.addEventListener('animationend', () => b.remove());             // 動畫結束就刪掉
  }
});
