// 捲動到畫面時，讓區塊淡入（加上 .show）
const targets = document.querySelectorAll('.section');
targets.forEach(el => el.classList.add('fade-in'));

// IntersectionObserver：偵測元素是否進入視窗
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });   // 元素露出 15% 就觸發

targets.forEach(el => observer.observe(el));
