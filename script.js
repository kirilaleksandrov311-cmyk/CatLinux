const nav = document.getElementById('nav');
const toggle = document.getElementById('menuToggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();
function updateClock() {
  document.getElementById('clock').textContent = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
}
updateClock(); setInterval(updateClock, 30000);

const popup = document.getElementById('startPopup');
const win = document.getElementById('appWindow');
const title = document.getElementById('appTitle');
const content = document.getElementById('appContent');
function openApp(name) {
  popup.hidden = true;
  title.textContent = name;
  const descriptions = {
    'Welcome': '<h2>Welcome to CAT LINUX</h2><p>This is a visual website demo. The real operating system is still in development.</p>',
    'Computer': '<h2>Computer</h2><p>In a real CAT LINUX installation, this would show your drives and devices.</p>',
    'Home': '<h2>Home folder</h2><p>Your documents, downloads, pictures and other personal files would appear here.</p>',
    'Trash': '<h2>Trash</h2><p>Your deleted files would appear here.</p>',
    'Files': '<h2>File manager</h2><p>This is a simulated file manager window in the CAT LINUX preview.</p>',
    'About CAT LINUX': '<h2>About CAT LINUX</h2><p>Independent Linux Mint-based project · Orange and black · Cinnamon desktop planned.</p>'
  };
  content.innerHTML = descriptions[name] || '<h2>'+name+'</h2><p>Preview window.</p>';
  win.hidden = false;
}
document.querySelectorAll('[data-app]').forEach(button => button.addEventListener('click', () => openApp(button.dataset.app)));
document.getElementById('startMenu').addEventListener('click', () => { popup.hidden = !popup.hidden; });
document.getElementById('welcomeButton').addEventListener('click', () => openApp('Welcome'));
document.getElementById('closeApp').addEventListener('click', () => { win.hidden = true; });
document.getElementById('resetDemo').addEventListener('click', () => { win.hidden = true; popup.hidden = true; });
