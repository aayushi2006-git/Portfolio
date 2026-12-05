// mobile menu
var mob = document.getElementById('mobile');
document.getElementById('menu').onclick = function () { mob.classList.toggle('hidden'); mob.classList.toggle('flex') };
mob.querySelectorAll('a').forEach(function (a) { a.onclick = function () { mob.classList.add('hidden'); mob.classList.remove('flex') } });

// theme toggle
function toggleTheme() {
  var r = document.documentElement;
  var dark = r.getAttribute('data-theme') === 'dark' || (!r.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
  r.setAttribute('data-theme', dark ? 'light' : 'dark');
}
document.getElementById('theme').onclick = toggleTheme;
document.getElementById('theme2').onclick = toggleTheme;

// fade-in on scroll
var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('show'); io.unobserve(x.target) } }) }, { threshold: .1 });
document.querySelectorAll('.fade').forEach(function (el) { io.observe(el) });

// active nav link
var links = document.querySelectorAll('nav a.link[href^="#"]');
var so = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + x.target.id) }) } }) }, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(function (s) { so.observe(s) });

// contact form (opens the visitor's email app; no backend needed)
document.getElementById('form').addEventListener('submit', function (ev) {
  ev.preventDefault();
  var n = document.getElementById('n').value.trim(), e = document.getElementById('e').value.trim(), m = document.getElementById('m').value.trim(), note = document.getElementById('note');
  if (!n || !/^\S+@\S+\.\S+$/.test(e) || !m) { note.textContent = 'Please fill in all fields with a valid email.'; return }
  location.href = 'mailto:youremail@example.com?subject=' + encodeURIComponent('Portfolio message from ' + n) + '&body=' + encodeURIComponent(m + '\n\n' + n + ' (' + e + ')');
  note.textContent = 'Opening your email app…';
});
