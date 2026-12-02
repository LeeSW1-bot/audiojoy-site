/* ========================================================================
   AudioJoy · festive layer  (seasonal — safe to delete with festive.css)
   Builds a drifting snowfall and a small lit tree. Purely decorative:
   both layers are pointer-events:none and are skipped entirely if the
   viewer has asked for reduced motion to be respected at the OS level
   (the CSS still renders them, just still).
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- snow ---------------- */
  var FLAKES = window.matchMedia('(max-width: 640px)').matches ? 22 : 38;

  var snow = document.createElement('div');
  snow.id = 'festive-snow';
  snow.setAttribute('aria-hidden', 'true');

  for (var i = 0; i < FLAKES; i++) {
    var f = document.createElement('span');
    f.className = 'flake';

    var size = 2 + Math.random() * 4;                 // 2–6px
    var dur = 11 + Math.random() * 16;                // 11–27s
    var delay = -Math.random() * 27;                  // pre-seed, no empty start
    var drift = (Math.random() * 16 - 8).toFixed(1);  // -8vw … +8vw sideways
    var peak = (0.25 + Math.random() * 0.45).toFixed(2);

    f.style.left = (Math.random() * 100).toFixed(2) + 'vw';
    f.style.width = size.toFixed(1) + 'px';
    f.style.height = size.toFixed(1) + 'px';
    f.style.animationDuration = dur.toFixed(1) + 's';
    f.style.animationDelay = delay.toFixed(1) + 's';
    f.style.setProperty('--drift', drift + 'vw');
    f.style.setProperty('--peak', peak);
    if (size > 4.4) f.style.filter = 'blur(0.7px)';   // depth

    snow.appendChild(f);
  }
  document.body.appendChild(snow);

  /* ---------------- tree ---------------- */
  // Rainbow, but muted to sit beside the site's gold rather than fight it.
  var LIGHTS = [
    [50.0, 30.5, '#ff6b6b'], [41.0, 41.0, '#ffd166'], [59.5, 41.5, '#8ce99a'],
    [34.0, 52.0, '#74c0fc'], [50.0, 52.5, '#f7a8e0'], [66.5, 52.0, '#ffd166'],
    [28.0, 63.5, '#8ce99a'], [43.0, 64.0, '#74c0fc'], [57.5, 64.0, '#ff6b6b'],
    [72.0, 63.5, '#c7a3ff'], [23.0, 75.0, '#ffd166'], [38.0, 75.5, '#f7a8e0'],
    [52.0, 76.0, '#74c0fc'], [66.0, 75.5, '#8ce99a'], [78.5, 75.0, '#ff6b6b']
  ];

  var lights = LIGHTS.map(function (l, n) {
    var delay = (n * 0.21).toFixed(2);
    return '<circle class="bauble" cx="' + l[0] + '" cy="' + l[1] + '" r="2.5" fill="' + l[2] +
           '" style="animation-delay:' + delay + 's"/>';
  }).join('');

  var tree = document.createElement('div');
  tree.id = 'festive-tree';
  tree.setAttribute('aria-hidden', 'true');
  tree.innerHTML =
    '<svg viewBox="0 0 100 108" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<radialGradient id="treeglow">' +
          '<stop offset="0" stop-color="#f5a623" stop-opacity=".22"/>' +
          '<stop offset="1" stop-color="#f5a623" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<linearGradient id="needle" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#2f6b46"/>' +
          '<stop offset="1" stop-color="#1b4530"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<circle cx="50" cy="56" r="52" fill="url(#treeglow)"/>' +
      '<rect x="45" y="88" width="10" height="13" rx="2" fill="#4a3321"/>' +
      // three tiers, soft rounded edges
      '<path d="M50 16 L68 44 Q69 47 65 47 L35 47 Q31 47 32 44 Z" fill="url(#needle)"/>' +
      '<path d="M50 32 L74 62 Q76 65 71 65 L29 65 Q24 65 26 62 Z" fill="url(#needle)"/>' +
      '<path d="M50 48 L82 82 Q85 86 79 86 L21 86 Q15 86 18 82 Z" fill="url(#needle)"/>' +
      // a dusting of snow on each tier
      '<path d="M35 47 Q42 44 50 46 Q58 44 65 47 Z" fill="#fff" fill-opacity=".30"/>' +
      '<path d="M29 65 Q40 61 50 64 Q61 61 71 65 Z" fill="#fff" fill-opacity=".26"/>' +
      '<path d="M21 86 Q36 81 50 84 Q65 81 79 86 Z" fill="#fff" fill-opacity=".22"/>' +
      lights +
      // star
      '<g class="star-glow">' +
        '<circle cx="50" cy="13" r="8" fill="#f5a623" fill-opacity=".20"/>' +
        '<path d="M50 5 L52.4 11.2 L59 11.6 L53.8 15.6 L55.6 22 L50 18.3 L44.4 22 L46.2 15.6 L41 11.6 L47.6 11.2 Z" fill="#f5c96b"/>' +
      '</g>' +
    '</svg>';

  document.body.appendChild(tree);
})();
