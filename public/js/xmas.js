// Tema de Natal: overlay decorativo, não interativo. Ativado pela flag XMAS_THEME em theme.js.
(function () {
  if (!document.body) return document.addEventListener('DOMContentLoaded', arguments.callee);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    '.xmas{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}' +
    '.xmas-flake{position:absolute;top:-2rem;color:#fff;text-shadow:0 0 3px rgba(0,0,0,.35);opacity:.85;animation:xmas-fall linear infinite}' +
    '@keyframes xmas-fall{to{transform:translate(var(--dx),110vh) rotate(360deg)}}' +
    '.xmas-santa{position:absolute;top:40vh;left:0;font-size:2.5rem;white-space:nowrap;transform:translateX(-30vw);animation:xmas-fly 25s linear 3s infinite}' +
    '@keyframes xmas-fly{0%{transform:translate(-30vw,0)}20%{transform:translate(50vw,-4vh)}40%,100%{transform:translate(130vw,2vh)}}' +
    '.xmas-tree{position:absolute;bottom:.5rem;font-size:3rem;opacity:.75}' +
    '.xmas-lights{position:absolute;top:0;left:0;right:0;height:6px;background:repeating-linear-gradient(90deg,#e53935 0 12px,transparent 12px 24px,#43a047 24px 36px,transparent 36px 48px,#fdd835 48px 60px,transparent 60px 72px);animation:xmas-blink 1.6s steps(2) infinite}' +
    '@keyframes xmas-blink{50%{opacity:.4}}' +
    '@media (max-width:640px){.xmas-tree{display:none}.xmas-santa{font-size:1.8rem}}' +
    '@media (prefers-reduced-motion:reduce){.xmas *{animation:none!important}}';
  document.head.appendChild(css);

  var root = document.createElement('div');
  root.className = 'xmas';
  root.setAttribute('aria-hidden', 'true');
  var html = '<div class="xmas-lights"></div>' +
    '<span class="xmas-tree" style="left:.5rem">🎄</span><span class="xmas-tree" style="right:.5rem">🎄</span>';
  if (!reduce) {
    html += '<div class="xmas-santa">🦌🦌🛷🎅</div>';
    var n = innerWidth < 640 ? 18 : 40;
    for (var i = 0; i < n; i++) {
      html += '<span class="xmas-flake" style="left:' + (Math.random() * 100) + 'vw;font-size:' + (8 + Math.random() * 12) +
        'px;--dx:' + (Math.random() * 10 - 5) + 'vw;animation-duration:' + (8 + Math.random() * 10) +
        's;animation-delay:-' + (Math.random() * 18) + 's">❄</span>';
    }
  }
  root.innerHTML = html;
  document.body.appendChild(root);
})();
