const ADMIN_PASSWORD = 'pokal';
const KEY = 'verdensViktigstePokalData';
const DEFAULTS = { champion: 'OLA NORDMANN', loser: 'PER HANSEN', since: new Date().toISOString().slice(0, 10), sound: 'on' };
const $ = (id) => document.getElementById(id);
function readData() { return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(KEY) || '{}')) }; }
function writeData(data) { localStorage.setItem(KEY, JSON.stringify(data)); }
function showEditor() {
  const d = readData();
  $('loginPanel').classList.add('hidden');
  $('editPanel').classList.remove('hidden');
  $('championInput').value = d.champion;
  $('loserInput').value = d.loser;
  $('sinceInput').value = d.since;
}
$('loginButton').addEventListener('click', () => {
  if ($('password').value === ADMIN_PASSWORD) showEditor();
  else $('loginError').classList.remove('hidden');
});
$('password').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginButton').click(); });
$('saveButton').addEventListener('click', () => {
  const old = readData();
  writeData({ ...old, champion: $('championInput').value.trim() || DEFAULTS.champion, loser: $('loserInput').value.trim() || DEFAULTS.loser, since: $('sinceInput').value || DEFAULTS.since });
  alert('Lagret i denne nettleseren.');
});
$('resetButton').addEventListener('click', () => {
  if (confirm('Nullstille alt?')) { localStorage.removeItem(KEY); showEditor(); }
});
