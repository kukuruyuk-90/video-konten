// ===== Brand mascot (vector recreation) — native coords ~860x1540, feet center at (383,1490) =====
const MK = { ol: '#141414', skin: '#f3c9a0', skinD: '#e3a77c', hair: '#211d20', hood: '#2266c8', hoodL: '#4287e0', hoodD: '#1a52a0', pants: '#10284a', coin: '#f2b52a' };
function mo(d, fill, sw = 10) { return `<path d="${d}" fill="${fill}" stroke="${MK.ol}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`; }
function ml(d, c, sw) { return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`; }
function mascotArmThumb() {
  return mo('M500 790 C470 800 470 860 505 885 C590 940 640 990 690 1030 C720 1055 770 1050 800 1015 C830 975 820 920 800 880 L700 880 C650 840 600 805 570 790 C545 780 515 783 500 790 Z', MK.hood) +
    mo('M690 885 L815 882 L812 918 C770 932 730 930 693 922 Z', MK.hoodL) +
    mo('M718 765 C712 720 715 670 735 652 C750 640 765 645 770 660 C775 690 770 730 760 765 Z', MK.skin) +
    mo('M700 770 L800 762 C808 765 810 775 808 790 L800 880 L705 885 Z', MK.skin) +
    ml('M707 797 L800 797 M707 828 L800 828 M707 858 L798 858', '#7a6555', 6);
}
function mascotArmWave() {
  return mo('M505 800 C470 815 480 870 520 880 C580 860 640 800 690 720 C720 680 740 620 735 590 L640 570 C630 640 600 700 560 760 C540 785 520 795 505 800 Z', MK.hood) +
    mo('M632 575 L742 598 L748 560 C712 545 672 540 640 545 Z', MK.hoodL) +
    mo('M650 548 C640 500 650 450 690 430 C730 415 760 440 755 480 C752 510 745 540 740 560 Z', MK.skin) +
    ml('M672 450 L668 420 M700 438 L700 405 M728 442 L734 412', MK.ol, 9);
}
function mascotArmPoint() { // pointing to the right/up
  return mo('M500 790 C470 800 470 860 505 885 C580 880 660 840 740 790 L720 720 C650 760 590 790 570 790 C545 780 515 783 500 790 Z', MK.hood) +
    mo('M712 715 L752 800 L782 785 C770 755 755 725 740 705 Z', MK.hoodL) +
    mo('M742 708 C770 690 800 690 830 680 C860 672 870 690 850 700 C830 708 815 712 800 716 C800 740 790 760 770 770 Z', MK.skin);
}
function mascot(x, y, s, o = {}) {
  const t = o.t || 0, seed = o.seed || 0;
  const bob = o.still ? 0 : Math.sin(t * 2.4 + seed) * 8;
  const ph = ((t + seed * 1.3) % 4.1); const bl = ph < 0.13 ? 0.12 : 1;
  const pose = o.pose || 'thumb';
  let g = '';
  if (o.shadow !== false) g += `<ellipse cx="383" cy="1490" rx="${320 - bob}" ry="35" fill="#000" opacity="0.18"/>`;
  let body = '';
  // legs & shoes
  body += mo('M175 1170 L185 1400 L360 1400 L383 1240 L405 1400 L580 1400 L590 1170 Z', MK.pants) + ml('M240 1222 L240 1380 M523 1222 L523 1380', '#1e3e6b', 8);
  const shoe = (dx, flip) => `<g transform="translate(${dx} 0) ${flip ? 'translate(766 0) scale(-1 1)' : ''}">` + mo('M145 1445 C145 1415 175 1400 220 1395 C240 1370 300 1365 335 1385 C360 1395 368 1420 368 1445 Z', '#fff') + mo('M140 1443 L375 1443 L372 1470 C372 1475 368 1476 362 1476 L150 1476 C144 1476 140 1472 140 1466 Z', '#dde5ee') + ml('M210 1420 Q270 1408 335 1410', '#2563c4', 14) + '</g>';
  body += shoe(0, false) + shoe(0, true);
  // torso
  body += mo('M215 790 C150 830 140 1000 145 1170 C300 1195 470 1195 615 1170 C600 1020 590 900 545 790 C490 760 280 760 215 790 Z', MK.hood);
  body += mo('M228 1028 L537 1028 L565 1150 C450 1170 320 1170 205 1160 Z', MK.hoodD) + ml('M382 1032 L382 1162', '#0f3a78', 5);
  body += mo('M145 1150 C300 1180 470 1180 612 1140 L616 1170 C470 1198 300 1198 145 1175 Z', MK.hoodL);
  // left arm (hand on hip)
  body += mo('M230 780 C180 790 60 900 48 1010 C40 1100 110 1160 200 1170 C240 1170 265 1130 255 1100 C240 1060 200 1050 175 1015 C170 990 215 920 270 880 C300 850 285 790 230 780 Z', MK.hood);
  body += mo('M180 1082 L162 1112 C158 1135 175 1150 195 1155 C222 1158 235 1138 232 1115 C228 1092 205 1080 180 1082 Z', MK.skin);
  // collar, neck, strings, coin
  body += mo('M333 742 L335 778 Q382 795 430 778 L428 742 Z', '#e5ac80');
  body += mo('M235 790 C260 750 330 742 382 742 C440 742 510 750 535 790 C500 845 440 860 382 860 C320 860 262 845 235 790 Z', MK.hoodL) + ml('M320 792 Q382 830 442 792', MK.ol, 7);
  body += ml('M345 832 L338 942 M417 832 L426 942', MK.ol, 22) + ml('M345 832 L338 942 M417 832 L426 942', '#fff', 11);
  body += `<circle cx="497" cy="905" r="45" fill="${MK.coin}" stroke="${MK.ol}" stroke-width="9"/><circle cx="497" cy="905" r="32" fill="none" stroke="#d48f12" stroke-width="5"/><text x="497" y="917" font-family="Inter, sans-serif" font-weight="900" font-size="34" fill="#b9730c" text-anchor="middle">Rp</text>`;
  // right arm
  if (pose === 'wave') { const a = Math.sin(t * 7) * 10; body += `<g transform="rotate(${a} 520 840)">${mascotArmWave()}</g>`; }
  else if (pose === 'point') body += mascotArmPoint();
  else body += mascotArmThumb();
  // head
  let hd = '';
  hd += mo('M98 520 C98 470 120 455 145 460 L160 580 C130 590 98 570 98 520 Z', MK.skin) + mo('M668 520 C668 470 646 455 621 460 L606 580 C636 590 668 570 668 520 Z', MK.skin);
  hd += mo('M150 380 C140 520 170 640 260 708 C320 742 440 742 505 708 C590 640 615 520 605 380 Z', MK.skin);
  hd += mo('M130 520 C100 380 110 230 205 160 C190 120 210 85 243 72 C240 100 255 120 285 133 C330 70 420 55 505 100 C500 70 520 50 545 50 C520 65 515 85 520 100 C600 120 650 190 660 300 C668 380 650 460 635 525 C620 470 610 420 580 365 C560 400 530 405 500 405 C520 380 525 355 520 335 C460 385 300 395 200 345 C180 410 150 460 130 520 Z', MK.hair);
  hd += ml('M280 162 Q380 128 475 148', '#3d3740', 14) + ml('M530 182 Q575 220 588 278', '#3d3740', 14);
  hd += ml('M218 433 Q280 405 345 428 M418 428 Q480 405 545 433', MK.ol, 16);
  const eye = (cx) => `<g transform="translate(${cx} 520) scale(1 ${bl}) translate(${-cx} -520)"><ellipse cx="${cx}" cy="520" rx="60" ry="68" fill="#fff" stroke="${MK.ol}" stroke-width="10"/>` + (bl > 0.5 ? `<circle cx="${cx + 6}" cy="530" r="42" fill="#6b3a22"/><circle cx="${cx + 6}" cy="530" r="24" fill="#111"/><circle cx="${cx - 10}" cy="510" r="13" fill="#fff"/><circle cx="${cx + 20}" cy="552" r="5" fill="#fff"/>` : '') + '</g>';
  hd += eye(282) + eye(482);
  hd += ml('M368 592 Q382 605 396 592', MK.skinD, 6);
  hd += `<ellipse cx="230" cy="622" rx="40" ry="24" fill="#f7a59a"/><ellipse cx="535" cy="622" rx="40" ry="24" fill="#f7a59a"/>`;
  hd += mo('M292 632 L472 632 C440 680 410 695 382 695 C350 695 320 680 292 632 Z', '#7a2418') + `<path d="M300 638 L464 638 L452 654 L312 654 Z" fill="#fff"/><ellipse cx="382" cy="686" rx="24" ry="7" fill="#e98080"/>`;
  const tilt = o.still ? 0 : Math.sin(t * 1.7 + seed) * 2;
  body += `<g transform="rotate(${tilt} 383 740)">${hd}</g>`;
  g += `<g transform="translate(0 ${bob})">${body}</g>`;
  const svg = `<g${o.op !== undefined && o.op < 1 ? ` opacity="${Math.max(0, o.op).toFixed(3)}"` : ''} transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s}) translate(-383 -1490)">${g}</g>`;
  if (o.inline || typeof MLAYER === 'undefined' || MLAYER === null) return svg;
  if (!(o.op <= 0)) MLAYER.push(svg); return '';
}
var MLAYER = null;
// persistent corner bug
function mascotBug(t) {
  return `<g opacity="0.97">${mascot(1830, 1062, 0.118, { t, seed: 2, shadow: false, inline: true })}</g>`;
}
