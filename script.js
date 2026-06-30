const DEFAULTS = {
  champion: 'OLA NORDMANN',
  loser: 'PER HANSEN',
  since: new Date().toISOString().slice(0, 10),
  sound: 'on'
};
const KEY = 'verdensViktigstePokalData';
const $ = (id) => document.getElementById(id);
function readData() { return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(KEY) || '{}')) }; }
function writeData(data) { localStorage.setItem(KEY, JSON.stringify(data)); }
function daysSince(dateString) {
  const start = new Date(dateString + 'T00:00:00');
  const now = new Date();
  return Math.max(0, Math.floor((now - start) / 86400000));
}
function updatePage() {
  const data = readData();
  $('championName').textContent = data.champion;
  $('loserName').textContent = data.loser;
  const days = daysSince(data.since);
  $('daysCount').textContent = `${days} ${days === 1 ? 'dag' : 'dager'}`;
  $('soundToggle').textContent = data.sound === 'on' ? '🔊 Lyd på' : '🔇 Lyd av';
}
function beep(freq = 440, duration = 120, type = 'sine') {
  const data = readData();
  if (data.sound !== 'on') return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type; osc.frequency.value = freq; gain.gain.value = 0.045;
    osc.connect(gain); gain.connect(ctx.destination); osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration / 1000);
    osc.stop(ctx.currentTime + duration / 1000);
  } catch {}
}
function fanfare() { [523, 659, 784, 1046].forEach((n, i) => setTimeout(() => beep(n, 150, 'triangle'), i * 115)); }
function sadTrombone() { [330, 277, 220, 165].forEach((n, i) => setTimeout(() => beep(n, 230, 'sawtooth'), i * 170)); }
const canvas = $('fxCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener('resize', resize); resize();
function burst(x = innerWidth / 2, y = innerHeight / 2, count = 120, power = 7) {
  for (let i = 0; i < count; i++) {
    particles.push({ x, y, vx: (Math.random() - .5) * power * 2, vy: (Math.random() - .75) * power * 2, life: 80 + Math.random() * 50, age: 0, size: 2 + Math.random() * 5, hue: 38 + Math.random() * 30 });
  }
}
function rain(count = 180) {
  for (let i = 0; i < count; i++) particles.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight, vx: (Math.random() - .5) * 2, vy: 2 + Math.random() * 5, life: 160, age: 0, size: 2 + Math.random() * 5, hue: 42 + Math.random() * 20 });
}
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.age < p.life);
  for (const p of particles) {
    p.age++; p.x += p.vx; p.y += p.vy; p.vy += .045;
    const a = 1 - p.age / p.life;
    ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${a})`;
    ctx.fillRect(p.x, p.y, p.size, p.size);
  }
  requestAnimationFrame(loop);
}
loop();
let clicks = 0;
function toast(text) { const t = $('toast'); t.textContent = text; t.classList.remove('hidden'); setTimeout(() => t.classList.add('hidden'), 2400); }
document.addEventListener('DOMContentLoaded', () => {
  updatePage();
  setTimeout(() => { rain(140); fanfare(); }, 450);
  $('soundToggle').addEventListener('click', () => { const d = readData(); d.sound = d.sound === 'on' ? 'off' : 'on'; writeData(d); updatePage(); toast(d.sound === 'on' ? 'Lyd er på' : 'Lyd er av'); });
  $('bigTrophy').addEventListener('click', () => {
    clicks++; beep(880 + clicks * 8, 80, 'triangle');
    if (clicks === 10) { burst(innerWidth/2, innerHeight*.38, 220, 9); toast('10 klikk: Hall of Fame!'); }
    if (clicks === 25) { burst(innerWidth*.25, innerHeight*.3, 180, 11); burst(innerWidth*.75, innerHeight*.3, 180, 11); toast('25 klikk: Fyrverkeri!'); }
    if (clicks === 50) { document.body.style.filter = 'sepia(1) saturate(2) brightness(1.35)'; rain(400); setTimeout(() => document.body.style.filter = '', 3000); }
    if (clicks === 100) { $('legendaryMessage').classList.remove('hidden'); burst(innerWidth/2, innerHeight/2, 420, 14); }
  });
  $('championCard').addEventListener('mousemove', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width/2) / 18;
    const y = (e.clientY - r.top - r.height/2) / 18;
    e.currentTarget.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) scale(1.03)`;
  });
  $('championCard').addEventListener('mouseleave', (e) => e.currentTarget.style.transform = '');
  $('loserTrophy').addEventListener('mouseenter', sadTrombone);
});
