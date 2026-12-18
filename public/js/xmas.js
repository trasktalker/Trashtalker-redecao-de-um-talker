// Tema de Natal: overlay decorativo, não interativo. Ativado pela flag XMAS_THEME em theme.js.
(function mount() {
  if (!document.body) return document.addEventListener('DOMContentLoaded', mount);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var SANTA_CSS = ".xs-santa{position:relative;width:220px;height:70px;background:transparent;filter:drop-shadow(0 0 1px rgba(255,255,255,.9)) drop-shadow(0 1px 1px rgba(0,0,0,.45))}.xs-santa *{position:absolute;box-sizing:border-box}.xs-santa i,.xs-santa b{display:block}.xs-sack{left:6px;top:30px;width:26px;height:24px;background:#8a5a2b;border-radius:50% 50% 30% 30%;border:1px solid #5a3a1a}.xs-rein{left:96px;top:38px;width:30px;height:1px;background:#5a3a1a;transform:rotate(-4deg);transform-origin:left}.xs-sleigh{left:12px;top:42px;width:86px;height:17px;background:#d22;border:1px solid #8a1010;border-radius:2px 2px 14px 14px;box-shadow:inset 0 3px 0 #f55}.xs-curl{right:-6px;top:-8px;width:12px;height:12px;border:3px solid #d22;border-left:0;border-bottom:0;border-radius:0 12px 0 0}.xs-runner{left:6px;top:61px;width:98px;height:4px;background:#f0b400;border-radius:2px 8px 2px 2px;border:1px solid #9a7000}.xs-runner:before,.xs-runner:after{content:\"\";position:absolute;top:-6px;width:3px;height:6px;background:#f0b400;left:16px}.xs-runner:after{left:72px}.xs-body{left:36px;top:28px;width:28px;height:20px;background:#d22;border-radius:10px 10px 2px 2px;border:1px solid #8a1010}.xs-body:after{content:\"\";position:absolute;left:0;right:0;top:11px;height:3px;background:#222}.xs-head{left:41px;top:16px;width:18px;height:16px;background:#f5c9a0;border-radius:8px 8px 6px 6px;border:1px solid #c08a60}.xs-eye{left:10px;top:4px;width:2px;height:2px;background:#222;border-radius:50%}.xs-beard{left:-2px;top:7px;width:20px;height:12px;background:#fff;border-radius:2px 2px 10px 10px;border:1px solid #bbb}.xs-hat{left:39px;top:6px;width:22px;height:13px;background:#d22;border-radius:10px 10px 1px 1px;border:1px solid #8a1010;border-bottom:3px solid #fff;transform:rotate(8deg)}.xs-pom{right:-6px;top:-3px;width:8px;height:8px;background:#fff;border-radius:50%;border:1px solid #bbb}.xs-arm{left:56px;top:34px;width:14px;height:6px;background:#d22;border:1px solid #8a1010;border-radius:3px;transform:rotate(-12deg)}.xs-deer{top:20px;width:38px;height:44px}.xs-d1{left:124px}.xs-d2{left:174px}.xs-torso{left:2px;top:12px;width:28px;height:13px;background:#8b5a2b;border-radius:8px;border:1px solid #5a3a1a}.xs-tail{left:0;top:13px;width:5px;height:5px;background:#fff;border-radius:50%}.xs-neck{left:23px;top:5px;width:7px;height:14px;background:#8b5a2b;transform:rotate(18deg);border-radius:3px}.xs-hd{left:27px;top:0;width:11px;height:8px;background:#9a6a38;border-radius:4px 5px 4px 3px;border:1px solid #5a3a1a}.xs-nose{right:-3px;top:2px;width:5px;height:5px;background:#3a2a1a;border-radius:50%}.xs-nm{background:#f22;animation:xs-glow 1s ease-in-out infinite alternate}.xs-ant{left:28px;top:-9px;width:9px;height:9px;border:2px solid #e8d6a8;border-bottom:0;border-radius:6px 6px 0 0;transform:rotate(15deg)}.xs-leg{top:23px;width:3px;height:16px;background:#6b4220;border-radius:1px;transform-origin:top;animation:xs-run .5s ease-in-out infinite alternate}.xs-l1{left:5px}.xs-l2{left:24px;animation-direction:alternate-reverse}.xs-d2 .xs-leg{animation-delay:-.25s}@keyframes xs-run{from{transform:rotate(-25deg)}to{transform:rotate(25deg)}}@keyframes xs-glow{from{box-shadow:0 0 1px #f66}to{box-shadow:0 0 6px 3px #f44}}", SANTA_HTML = "<div class=\"xs-santa\"><div class=\"xs-sack\"></div><div class=\"xs-rein\"></div><div class=\"xs-sleigh\"><div class=\"xs-curl\"></div></div><div class=\"xs-runner\"></div><div class=\"xs-body\"></div><div class=\"xs-head\"><div class=\"xs-eye\"></div><div class=\"xs-beard\"></div></div><div class=\"xs-hat\"><div class=\"xs-pom\"></div></div><div class=\"xs-arm\"></div>\n<div class=\"xs-deer xs-d1\"><i class=\"xs-tail\"></i><i class=\"xs-leg xs-l1\"></i><i class=\"xs-leg xs-l2\"></i><i class=\"xs-torso\"></i><i class=\"xs-neck\"></i><i class=\"xs-hd\"><b class=\"xs-nose\"></b></i><i class=\"xs-ant\"></i></div>\n<div class=\"xs-deer xs-d2\"><i class=\"xs-tail\"></i><i class=\"xs-leg xs-l1\"></i><i class=\"xs-leg xs-l2\"></i><i class=\"xs-torso\"></i><i class=\"xs-neck\"></i><i class=\"xs-hd\"><b class=\"xs-nose xs-nm\"></b></i><i class=\"xs-ant\"></i></div></div>";
  var TREE_CSS = ".xt-tree{position:relative;width:70px;height:100px;pointer-events:none}.xt-tree i,.xt-tree b{position:absolute;display:block}.xt-l{width:0;height:0;border-style:solid;border-color:transparent;left:50%;transform:translateX(-50%)}.xt-l1{top:10px;border-width:0 19px 30px;border-bottom-color:#3fae5a}.xt-l2{top:30px;border-width:0 27px 32px;border-bottom-color:#2e8f48}.xt-l3{top:52px;border-width:0 35px 34px;border-bottom-color:#1f7038}.xt-trunk{left:29px;top:86px;width:12px;height:14px;background:#8a5a2b;border-radius:0 0 2px 2px}.xt-star{left:26px;top:0;width:18px;height:17px;background:#ffc830;filter:drop-shadow(0 0 2px #ffe27a);clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%)}.xt-bulb{width:7px;height:7px;border-radius:50%;background:#e53935;box-shadow:0 0 4px 1px currentColor;color:#e53935;animation:xt-a 2.4s ease-in-out infinite}.xt-bulb:nth-of-type(3n+2){background:#ffd93b;color:#ffd93b;animation-name:xt-b}.xt-bulb:nth-of-type(3n){background:#3d8bff;color:#3d8bff;animation-delay:-1.2s}.xt-bulb:nth-of-type(2n){animation-delay:-.6s}@keyframes xt-a{0%,100%{opacity:1}50%{opacity:.3}}@keyframes xt-b{0%,100%{opacity:.3}50%{opacity:1}}", TREE_HTML = "<div class=\"xt-tree\"><i class=\"xt-star\"></i><i class=\"xt-l xt-l1\"></i><i class=\"xt-l xt-l2\"></i><i class=\"xt-l xt-l3\"></i><i class=\"xt-trunk\"></i><b class=\"xt-bulb\" style=\"left:31px;top:26px\"></b><b class=\"xt-bulb\" style=\"left:22px;top:46px\"></b><b class=\"xt-bulb\" style=\"left:41px;top:44px\"></b><b class=\"xt-bulb\" style=\"left:12px;top:72px\"></b><b class=\"xt-bulb\" style=\"left:31px;top:64px\"></b><b class=\"xt-bulb\" style=\"left:50px;top:72px\"></b><b class=\"xt-bulb\" style=\"left:31px;top:80px\"></b></div>";

  var css = document.createElement('style');
  // z-index 899: acima do conteúdo e da nav, abaixo do aviso de cookies (900) e dos modais (2000).
  css.textContent =
    '.xmas{position:fixed;inset:0;pointer-events:none;z-index:899;overflow:hidden}' +
    // Neve: 3 camadas de profundidade; o wrapper cai, o miolo balança.
    '.xmas-snow{position:absolute;top:-12px;animation:xmas-fall linear infinite}' +
    '.xmas-snow i{display:block;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff 0 45%,rgba(255,255,255,.75) 70%,rgba(255,255,255,0) 100%);' +
      'box-shadow:0 0 3px rgba(80,95,120,.35);animation:xmas-sway ease-in-out infinite alternate}' +
    'html.dark .xmas-snow i{box-shadow:0 0 6px rgba(255,255,255,.55)}' +
    '.xmas-snow.far i{filter:blur(1px);opacity:.55}.xmas-snow.near i{opacity:.95}' +
    '@keyframes xmas-fall{to{transform:translateY(calc(100vh + 24px))}}' +
    '@keyframes xmas-sway{from{transform:translateX(calc(var(--s) * -1))}to{transform:translateX(var(--s))}}' +
    // Trenó: faixa alta da tela, entre a nav e o conteúdo, cruzando rápido a cada 30s.
    '.xmas-sleigh{position:absolute;top:11vh;left:0;transform:translateX(-260px);animation:xmas-fly 30s linear 2s infinite}' +
    '@keyframes xmas-fly{0%{transform:translate(-260px,0) rotate(-3deg)}12%{transform:translate(50vw,-3vh) rotate(2deg)}24%,100%{transform:translate(calc(100vw + 40px),-1vh) rotate(-2deg)}}' +
    '.xmas-corner{position:absolute;bottom:.5rem;opacity:.9}' +
    '.xmas-lights{position:absolute;top:0;left:0;right:0;height:6px;background:repeating-linear-gradient(90deg,#e53935 0 12px,transparent 12px 24px,#43a047 24px 36px,transparent 36px 48px,#fdd835 48px 60px,transparent 60px 72px);animation:xmas-blink 1.6s steps(2) infinite}' +
    '@keyframes xmas-blink{50%{opacity:.4}}' +
    '@media (max-width:640px){.xmas-corner{display:none}.xmas-sleigh{top:8vh}.xmas-sleigh>*{transform:scale(.7);transform-origin:left top}}' +
    '@media (prefers-reduced-motion:reduce){.xmas *,.xmas *::before,.xmas *::after{animation:none!important}}' +
    SANTA_CSS + TREE_CSS;
  document.head.appendChild(css);

  var root = document.createElement('div');
  root.className = 'xmas';
  root.setAttribute('aria-hidden', 'true');
  var html = '<div class="xmas-lights"></div>' +
    '<div class="xmas-corner" style="left:.75rem">' + TREE_HTML + '</div>' +
    '<div class="xmas-corner" style="right:.75rem">' + TREE_HTML + '</div>';
  if (!reduce) {
    html += '<div class="xmas-sleigh">' + SANTA_HTML + '</div>';
    var layers = [['far', 2, 4, 18, 26], ['mid', 4, 6, 12, 18], ['near', 6, 9, 8, 13]]; // nome, tamanho min/max px, queda min/max s
    var per = innerWidth < 640 ? 7 : 16;
    layers.forEach(function (l) {
      for (var i = 0; i < per; i++) {
        var size = l[1] + Math.random() * (l[2] - l[1]), dur = l[3] + Math.random() * (l[4] - l[3]);
        html += '<span class="xmas-snow ' + l[0] + '" style="left:' + (Math.random() * 100).toFixed(2) + 'vw;animation-duration:' +
          dur.toFixed(1) + 's;animation-delay:-' + (Math.random() * dur).toFixed(1) + 's"><i style="width:' + size.toFixed(1) +
          'px;height:' + size.toFixed(1) + 'px;--s:' + (10 + Math.random() * 25).toFixed(0) + 'px;animation-duration:' +
          (2 + Math.random() * 3).toFixed(1) + 's"></i></span>';
      }
    });
  }
  root.innerHTML = html;
  document.body.appendChild(root);
})();
