import { drawRoom, drawBruno, drawHeart, drawItem, drawShieldAura, drawSpark, items, outfits } from './art.js';
import { prepareAudio, setAudio, soundEffect } from './audio.js';
import { rememberBest, syncBest } from './best-score.js';

const select = (selector) => document.querySelector(selector);
const stage = select('#stage');
const shell = select('.shell');
const field = select('#playfield');
const context = field.getContext('2d');
const room = select('#room');
const confetti = select('#confetti');
const confettiContext = confetti.getContext('2d');
const title = select('#title');
const hud = select('#hud');
const hint = select('#hint');
const boosts = select('#boosts');
const zoomBadge = select('#zoom');
const feverBadge = select('#fever');
const shieldBadge = select('#shield');
const score = select('#score');
const combo = select('#combo');
const hearts = select('#hearts');
const heartIcons = [...hearts.children];
const sound = select('#sound');
const overlay = select('#overlay');
const play = select('#play');
const action = select('#continue');
const home = select('#home');
const bestDisplay = select('#best-score');
const announcement = select('#announcement');
const outfitPrev = select('#outfit-prev');
const outfitNext = select('#outfit-next');
const outfitCurrent = select('#outfit-current');
const outfitName = select('#outfit-name');
const outfitTag = select('#outfit-tag');
const outfitSwatch = select('#outfit-swatch');
const outfitStorageKey = 'brunos-treat-catcher:outfit';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const number = new Intl.NumberFormat();
const messages = [
  '10/10 good human, would beg for treats again.',
  'My favorite treat is spending time with you.',
  'I’m not saying I need another snack… but I do.',
  'Paws down, you’re my favorite person.',
  'That was fun! Can we be couch potatoes now?',
];
const opening = ['biscuit', 'toy', 'biscuit', 'coffee', 'shield'];
const hazards = ['sponge', 'drop', 'dryer'];
const pastel = ['#e6957e', '#f0bf64', '#9eb78d', '#eab4be', '#b8aad0', '#f7d6b9'];
const keys = new Set();
const maxHearts = 3;

let width = 0;
let height = 0;
let pixelRatio = 1;
let screen = 'title';
let audioOn = true;
let lastMessage = -1;
let previousFrame = 0;
let clock = 0;
let focusFrame = 0;
let game;
let confettiPieces = [];
let outfitIndex = Math.max(0, outfits.findIndex((entry) => entry.id === localStorage.getItem(outfitStorageKey)));

const currentOutfit = () => outfits[outfitIndex] || outfits[0];

function renderOutfitPicker(announce = false) {
  const chosen = currentOutfit();
  outfitName.textContent = chosen.name;
  outfitTag.textContent = chosen.tag;
  outfitSwatch.style.setProperty('--swatch', chosen.swatch);
  if (announce) announcement.textContent = `Bruno is wearing ${chosen.name} (${chosen.tag}).`;
}

function stepOutfit(delta) {
  outfitIndex = (outfitIndex + delta + outfits.length) % outfits.length;
  try { localStorage.setItem(outfitStorageKey, currentOutfit().id); } catch {}
  renderOutfitPicker(true);
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const random = (min, max) => min + Math.random() * (max - min);
const choose = (values) => values[Math.floor(Math.random() * values.length)];
const multiplier = (streak) => streak >= 10 ? 3 : streak >= 5 ? 2 : 1;
const dogScale = () => clamp(Math.min(width / 565, height / 560), .53, .97);
const itemSize = () => clamp(Math.min(width / 11, height / 12), 26, 42);
const ground = () => height - clamp(height * .075, 23, 41);
const catchLine = () => ground() - dogScale() * 101;
const edge = () => Math.min(width * .2, 53 * dogScale());

function resize() {
  const beforeWidth = width;
  const beforeHeight = height;
  width = field.clientWidth;
  height = field.clientHeight;
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  if (!width || !height) return;
  for (const canvas of [room, field, confetti]) {
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.getContext('2d').setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }
  drawRoom(room.getContext('2d'), width, height);
  if (game && beforeWidth && beforeHeight) {
    for (const point of [...game.falling, ...game.effects, ...game.trail, ...confettiPieces]) {
      point.x *= width / beforeWidth;
      point.y *= height / beforeHeight;
    }
    game.x *= width / beforeWidth;
    game.target *= width / beforeWidth;
  }
}

function updateHud() {
  if (game.lastPoints !== game.points) {
    score.textContent = number.format(game.points);
    game.lastPoints = game.points;
  }
  if (game.lastHearts !== game.hearts) {
    heartIcons.forEach((heart, index) => heart.classList.toggle('lost', index >= game.hearts));
    hearts.setAttribute('aria-label', `${game.hearts} of ${maxHearts} hearts`);
    game.lastHearts = game.hearts;
  }
  if (game.lastStreak !== game.streak) {
    const factor = multiplier(game.streak);
    combo.hidden = game.streak < 2;
    combo.textContent = factor === 1 ? `${game.streak} streak` : `${factor}× Combo`;
    game.lastStreak = game.streak;
  }
  hint.hidden = screen !== 'playing' || game.elapsed > 6;
  zoomBadge.hidden = game.zoom <= 0;
  feverBadge.hidden = game.fever <= 0;
  shieldBadge.hidden = !game.shield;
  boosts.hidden = zoomBadge.hidden && feverBadge.hidden && shieldBadge.hidden;
  if (game.zoom) zoomBadge.style.setProperty('--remaining', game.zoom / 3);
  if (game.fever) feverBadge.style.setProperty('--remaining', game.fever / 5);
}

function setScreen(next, focus) {
  screen = next;
  shell.dataset.screen = next;
  const atTitle = next === 'title';
  const dialog = next === 'milestone' || next === 'over';
  title.hidden = !atTitle;
  hud.hidden = atTitle;
  hud.inert = dialog;
  overlay.hidden = !dialog;
  hint.hidden = next !== 'playing';
  if (atTitle) boosts.hidden = true;
  select('.room-number').hidden = atTitle;
  (atTitle ? select('#sound-home') : select('#sound-game')).append(sound);
  field.setAttribute('aria-label', atTitle ? 'An illustrated living room with Bruno the Shih Tzu' : 'Game area. Move or drag to guide Bruno, or use the left and right arrow keys.');
  field.tabIndex = next === 'playing' ? 0 : -1;
  keys.clear();
  cancelAnimationFrame(focusFrame);
  if (focus) focusFrame = requestAnimationFrame(() => focus.focus({ preventScroll: true }));
}

function start() {
  prepareAudio();
  confettiPieces = [];
  confetti.hidden = true;
  game = {
    points: 0, hearts: maxHearts, streak: 0, elapsed: 0, spawnIn: .4, spawned: 0, sinceBone: 0,
    zoom: 0, fever: 0, shield: false, invincible: 0, recoil: 0, squash: 0, ending: 0, trailIn: 0,
    birthday: false, x: width * .5, target: width * .5, lean: 0, falling: [], effects: [], trail: [],
  };
  announcement.textContent = 'Catch treats and dodge bath time. Three hearts. Use your pointer or the arrow keys.';
  setScreen('playing', field);
  updateHud();
}

function showDialog(kind) {
  const birthday = kind === 'milestone';
  select('#dialog-kicker').textContent = birthday ? 'A BIRTHDAY SURPRISE' : 'THAT’S A WRAP!';
  select('#dialog-heading').textContent = birthday ? '230 Points!' : 'Good game, human!';
  const copy = select('#dialog-copy');
  if (birthday) {
    copy.textContent = 'Happy 23rd — Bruno loves you!';
    const paw = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#paw-mark');
    paw.setAttribute('aria-hidden', 'true');
    paw.append(use);
    copy.append(paw);
    game.birthday = true;
    soundEffect('birthday');
    launchConfetti();
  } else {
    lastMessage = (lastMessage + 1 + Math.floor(Math.random() * (messages.length - 1))) % messages.length;
    copy.textContent = `“${messages[lastMessage]}” — Bruno`;
    select('#final-score').textContent = number.format(game.points);
    bestDisplay.textContent = number.format(rememberBest(game.points));
    paintSyncedBest(syncBest());
  }
  select('#scorecard').hidden = birthday;
  home.hidden = birthday;
  action.querySelector('span').textContent = birthday ? 'Keep Playing' : 'Play Again';
  setScreen(kind, action);
}

async function paintSyncedBest(pending) {
  const best = await pending;
  if (screen === 'over') bestDisplay.textContent = number.format(Math.max(best, rememberBest()));
}

function launchConfetti() {
  if (reducedMotion.matches) return;
  confetti.hidden = false;
  confettiPieces = Array.from({ length: 92 }, (_, index) => ({
    x: width * (index % 2 ? .29 : .71), y: height * .6,
    vx: random(-220, 220), vy: random(-415, -115),
    rotation: random(0, Math.PI * 2), spin: random(-8, 8),
    color: choose(pastel), size: random(4, 10), life: random(1.3, 2.7), heart: index % 6 === 0,
  }));
}

function animateConfetti(delta) {
  if (confetti.hidden) return;
  confettiContext.clearRect(0, 0, width, height);
  confettiPieces = confettiPieces.filter((piece) => piece.life > 0 && piece.y < height + 20);
  for (const piece of confettiPieces) {
    piece.life -= delta;
    piece.x += piece.vx * delta;
    piece.y += piece.vy * delta;
    piece.vy += 420 * delta;
    piece.rotation += piece.spin * delta;
    confettiContext.save();
    confettiContext.globalAlpha = Math.min(1, Math.max(0, piece.life * 2));
    if (piece.heart) drawHeart(confettiContext, piece.x, piece.y, piece.size * 1.5, piece.color, piece.rotation);
    else {
      confettiContext.translate(piece.x, piece.y);
      confettiContext.rotate(piece.rotation);
      confettiContext.fillStyle = piece.color;
      confettiContext.fillRect(-piece.size / 2, -2, piece.size, 4);
    }
    confettiContext.restore();
  }
  if (!confettiPieces.length) confetti.hidden = true;
}

function spawn() {
  let kind = opening[game.spawned];
  if (!kind) {
    const roll = Math.random();
    const hazardChance = .21 + Math.min(.14, Math.max(0, game.elapsed - 10) * .003);
    if (!game.fever && ((game.sinceBone >= 8 && roll < .05) || game.sinceBone >= 22)) kind = 'bone';
    else if (roll < hazardChance) kind = game.fever ? 'bonus' : choose(hazards);
    else if (roll >= .94) kind = 'cookie';
    else if (roll >= .89 && !game.shield && !game.falling.some((item) => item.kind === 'shield')) kind = 'shield';
    else if (roll > .78) kind = 'coffee';
    else kind = roll > .62 ? 'toy' : 'biscuit';
  }
  const margin = Math.min(width * .22, itemSize() * .85);
  const firstX = width * .5 + random(-width * .06, width * .06);
  game.falling.push({
    kind, x: game.spawned < 1 ? firstX : random(margin, width - margin), y: -itemSize(),
    rotation: random(-.18, .18), wobble: random(0, Math.PI * 2),
  });
  game.spawned++;
  game.sinceBone = kind === 'bone' ? 0 : game.sinceBone + 1;
}

function flashEffect(item, { gained, label, color = items[item.kind].color || '#a85048' } = {}) {
  if (label || gained) game.effects.push({ label: label || `+${gained}`, x: item.x, y: item.y - 13, vx: 0, vy: -54, age: 0, life: .91, color });
  if (reducedMotion.matches) return;
  for (let index = 0; index < (item.kind === 'bone' ? 17 : 7); index++) {
    game.effects.push({
      x: item.x, y: item.y, vx: random(-89, 89), vy: random(-110, -22), age: 0, life: random(.37, .65),
      size: random(3, 7), color: color === items.shield.color ? choose(['#629061', '#a4c28e', '#e1efd4']) : item.kind === 'bone' ? choose(['#e5a039', '#ffe2a1', '#d99c46']) : choose(['#ca7565', '#efb39c', '#f0aab1']),
      heart: !!gained && index % 2 === 0,
    });
  }
}

function handleCatch(item) {
  if (items[item.kind].hazard) {
    if (game.invincible > 0) return;
    if (game.shield) {
      game.shield = false;
      flashEffect(item, { label: 'Blocked!', color: items.shield.color });
      soundEffect('block');
      announcement.textContent = 'Paw Shield blocked bath time! Bruno kept his hearts and streak.';
      updateHud();
      return;
    }
    game.hearts--;
    game.streak = 0;
    game.invincible = 1.35;
    game.recoil = .55;
    game.squash = .34;
    soundEffect('bonk');
    flashEffect(item);
    announcement.textContent = `${game.hearts} ${game.hearts === 1 ? 'heart' : 'hearts'} left.`;
    if (!reducedMotion.matches) field.animate([
      { transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' },
      { transform: 'translateX(-2px)' }, { transform: 'translateX(0)' },
    ], { duration: 240, easing: 'ease-out' });
    if (!game.hearts) {
      setScreen('ending');
      game.ending = .55;
    }
  } else {
    game.streak++;
    const gained = items[item.kind].points * multiplier(game.streak);
    game.points += gained;
    rememberBest(game.points);
    game.squash = .23;
    const healed = item.kind === 'cookie' && game.hearts < maxHearts;
    if (healed) {
      game.hearts++;
      announcement.textContent = `Heart Cookie restored one heart. ${game.hearts} of ${maxHearts} hearts.`;
    }
    if (item.kind === 'shield') {
      game.shield = true;
      announcement.textContent = 'Paw Shield ready! Blocks the next bath hazard.';
    }
    flashEffect(item, { gained, label: healed ? `+${gained} · +1 ♥` : undefined });
    if (item.kind === 'coffee') game.zoom = 3;
    if (item.kind === 'bone') {
      game.fever = 5;
      for (const falling of game.falling) {
        if (items[falling.kind].hazard) falling.kind = 'bonus';
      }
    }
    soundEffect(item.kind);
    if (!game.birthday && game.points >= 230) showDialog('milestone');
    else if (item.kind === 'bone') announcement.textContent = 'Golden Fever! All bath hazards turn into treats for five seconds.';
    else if (item.kind === 'coffee') announcement.textContent = 'Zoomies! Bruno can move faster for three seconds.';
  }
  updateHud();
}

function stepEffects(delta) {
  game.recoil = Math.max(0, game.recoil - delta);
  game.squash *= Math.exp(-7 * delta);
  for (const effect of [...game.effects, ...game.trail]) {
    effect.age += delta;
    effect.x += (effect.vx || 0) * delta;
    effect.y += (effect.vy || 0) * delta;
    if (!effect.label && effect.vy) effect.vy += 135 * delta;
  }
  game.effects = game.effects.filter((effect) => effect.age < effect.life);
  game.trail = game.trail.filter((effect) => effect.age < effect.life);
}

function step(delta) {
  game.elapsed += delta;
  game.zoom = Math.max(0, game.zoom - delta);
  game.fever = Math.max(0, game.fever - delta);
  game.invincible = Math.max(0, game.invincible - delta);
  const direction = Number(keys.has('ArrowRight') || keys.has('d')) - Number(keys.has('ArrowLeft') || keys.has('a'));
  if (direction) game.target = game.x + direction * width;
  game.target = clamp(game.target, edge(), width - edge());
  const diff = game.target - game.x;
  const maximum = clamp(width * 1.65, 510, 1120) * (game.zoom ? 1.7 : 1);
  game.x += clamp(diff * (1 - Math.exp(-(game.zoom ? 22 : 13) * delta)), -maximum * delta, maximum * delta);
  game.lean += (clamp(diff / 60, -1, 1) - game.lean) * (1 - Math.exp(-11 * delta));
  stepEffects(delta);
  game.trailIn -= delta;
  if (game.zoom && game.trailIn <= 0 && !reducedMotion.matches) {
    game.trail.push({ x: game.x + random(-21, 21), y: ground() + random(-43, -8), size: random(3, 8), age: 0, life: .4, color: choose(['#f1c96b', '#fff6c1', '#81a471']) });
    game.trailIn = .052;
  }

  const ramp = 1 - Math.exp(-Math.max(0, game.elapsed - 10) / 44);
  game.spawnIn -= delta;
  if (game.spawnIn <= 0) {
    spawn();
    game.spawnIn = (1.04 - .59 * ramp) * random(.90, 1.1);
  }
  const speed = height * (.34 + ramp * .58);
  for (let index = 0; index < game.falling.length;) {
    const item = game.falling[index];
    item.y += speed * delta;
    const dx = Math.abs(item.x - game.x);
    const line = catchLine();
    if (item.y >= line && item.y < line + 39 * dogScale() && dx < (items[item.kind].hazard ? 38 : 50) * dogScale() + itemSize() * .33) {
      game.falling.splice(index, 1);
      handleCatch(item);
      if (screen !== 'playing') break;
    } else if (item.y > height + 24) {
      if (!items[item.kind].hazard) game.streak = 0;
      game.falling.splice(index, 1);
    } else index++;
  }
  if (screen === 'playing') updateHud();
}

function titlePortrait() {
  const scale = clamp(Math.min(width / 390, height / 467), .57, 1.12);
  const foot = height - (height < 500 ? 75 : 88);
  const motion = reducedMotion.matches ? 0 : clock;
  drawBruno(context, width * .5, foot, scale, { time: motion, outfit: currentOutfit().id });
  const drift = Math.sin(motion * 2.35) * 3;
  drawHeart(context, width * .5 - 84 * scale, foot - 96 * scale + drift, 14 * scale, '#d78d7e', -.34);
  drawHeart(context, width * .5 + 83 * scale, foot - 105 * scale - drift, 17 * scale, '#db9c88', .27);
  drawSpark(context, width * .5 + 95 * scale, foot - 82 * scale + drift * .5, 6 * scale, '#dab472');
  drawSpark(context, width * .5 - 101 * scale, foot - 70 * scale - drift, 5 * scale, '#d6aa76');
}

function drawGame() {
  const time = game.elapsed;
  if (game.fever > 0) {
    const aura = context.createRadialGradient(width * .5, height * .45, 0, width * .5, height * .45, Math.max(width, height) * .68);
    aura.addColorStop(0, '#ffd97874');
    aura.addColorStop(1, '#efbb5361');
    context.save();
    context.globalAlpha = Math.min(1, game.fever * 1.85);
    context.fillStyle = aura;
    context.fillRect(0, 0, width, height);
    for (let index = 0; index < 10; index++) {
      const sparkleTime = reducedMotion.matches ? 0 : time;
      drawSpark(context, width * (.08 + (index * .193) % .84), height * (.17 + (index * .137) % .7), 4 + Math.sin(sparkleTime * 5 + index) * 2.5, '#fff2b7');
    }
    context.restore();
  }
  for (const item of game.falling) {
    const spin = reducedMotion.matches ? item.rotation : item.rotation + Math.sin(time * 3.7 + item.wobble) * .13;
    drawItem(context, item.kind, item.x, item.y, itemSize() * (item.kind === 'bone' ? 1.18 : 1), spin);
  }
  for (const spark of game.trail) {
    context.globalAlpha = Math.max(0, 1 - spark.age / spark.life);
    drawSpark(context, spark.x, spark.y, spark.size, spark.color);
  }
  context.globalAlpha = 1;
  if (game.shield) drawShieldAura(context, game.x, ground(), dogScale());
  const alpha = screen === 'playing' && !reducedMotion.matches && game.invincible && Math.floor(game.invincible * 11) % 2 ? .5 : 1;
  drawBruno(context, game.x, ground(), dogScale(), {
    time: reducedMotion.matches ? 0 : time,
    lean: reducedMotion.matches ? 0 : game.lean,
    squash: reducedMotion.matches ? 0 : game.squash,
    sad: game.recoil > 0 || !game.hearts, alpha,
    outfit: currentOutfit().id,
  });
  for (const effect of game.effects) {
    context.globalAlpha = Math.min(1, Math.max(0, (1 - effect.age / effect.life) * 1.6));
    if (effect.label) {
      context.font = `bold ${clamp(width / 22, 17, 23)}px Georgia, serif`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.lineJoin = 'round';
      context.strokeStyle = '#fff5e7';
      context.lineWidth = 4;
      const labelMargin = context.measureText(effect.label).width / 2 + 5;
      const labelX = clamp(effect.x, labelMargin, width - labelMargin);
      context.strokeText(effect.label, labelX, effect.y);
      context.fillStyle = effect.color;
      context.fillText(effect.label, labelX, effect.y);
    } else if (effect.heart) drawHeart(context, effect.x, effect.y, effect.size * 1.6, effect.color, effect.vx * .009);
    else drawSpark(context, effect.x, effect.y, effect.size, effect.color, effect.vx * .009);
  }
  context.globalAlpha = 1;
}

function frame(now) {
  const delta = previousFrame ? clamp((now - previousFrame) / 1000, 0, .035) : 0;
  previousFrame = now;
  clock += delta;
  if (width && height) {
    if (screen === 'playing') step(delta);
    else if (screen === 'ending') {
      stepEffects(delta);
      game.ending -= delta;
      if (game.ending <= 0) showDialog('over');
    }
    context.clearRect(0, 0, width, height);
    if (screen === 'title') titlePortrait();
    else drawGame();
    animateConfetti(delta);
  }
  requestAnimationFrame(frame);
}

function aim(event) {
  if (screen !== 'playing' || !event.isPrimary) return;
  const rect = stage.getBoundingClientRect();
  game.target = clamp(event.clientX - rect.left - stage.clientLeft, edge(), width - edge());
  keys.clear();
}

field.addEventListener('pointerdown', (event) => {
  if (screen !== 'playing' || !event.isPrimary) return;
  if (event.pointerType !== 'mouse') field.setPointerCapture(event.pointerId);
  aim(event);
});
field.addEventListener('pointermove', aim);
field.addEventListener('contextmenu', (event) => event.preventDefault());
window.addEventListener('keydown', (event) => {
  if (screen === 'milestone' || screen === 'over') {
    if (event.key !== 'Tab') return;
    event.preventDefault();
    (home.hidden || document.activeElement !== action ? action : home).focus();
    return;
  }
  if (screen !== 'playing') return;
  const key = event.key.toLowerCase();
  const control = key === 'arrowleft' ? 'ArrowLeft' : key === 'arrowright' ? 'ArrowRight' : key;
  if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(control)) {
    event.preventDefault();
    keys.add(control);
  }
});
window.addEventListener('keyup', (event) => {
  const wasMoving = keys.delete(event.key) || keys.delete(event.key.toLowerCase());
  if (game && wasMoving && !keys.size) game.target = game.x;
});
window.addEventListener('blur', () => {
  if (game && keys.size) game.target = game.x;
  keys.clear();
});
document.addEventListener('visibilitychange', () => { previousFrame = 0; });
window.addEventListener('pagehide', () => { void syncBest(); });
play.addEventListener('click', start);
outfitPrev.addEventListener('click', () => stepOutfit(-1));
outfitNext.addEventListener('click', () => stepOutfit(1));
outfitCurrent.addEventListener('click', () => stepOutfit(1));
action.addEventListener('click', () => {
  if (screen !== 'milestone') {
    start();
    return;
  }
  confettiPieces = [];
  confetti.hidden = true;
  setScreen('playing', field);
  updateHud();
});
home.addEventListener('click', () => setScreen('title', play));
sound.addEventListener('click', () => {
  audioOn = !audioOn;
  setAudio(audioOn);
  sound.setAttribute('aria-pressed', String(audioOn));
  sound.querySelector('use').setAttribute('href', audioOn ? '#sound-mark' : '#mute-mark');
  sound.querySelector('span').textContent = audioOn ? 'Sound on' : 'Sound off';
});

for (const icon of document.querySelectorAll('canvas[data-item]')) {
  drawItem(icon.getContext('2d'), icon.dataset.item, 48, 48, 54, -.06);
}
renderOutfitPicker();
new ResizeObserver(resize).observe(stage);
resize();
void paintSyncedBest(syncBest({ initial: true }));
requestAnimationFrame(frame);
