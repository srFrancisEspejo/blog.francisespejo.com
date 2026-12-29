const select = selector => document.querySelector(selector);
const finder = select('#finder');
const input = select('#query');
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

select('#search').onclick = () => finder.showModal();
input.oninput = () => {
  const words = normalize(input.value).trim().split(/\s+/);
  let matches = 0;
  for (const link of finder.querySelectorAll('a')) {
    const index = normalize(link.textContent + ' ' + link.dataset.index);
    link.hidden = !words.every(word => index.includes(word));
    if (!link.hidden) matches++;
  }
  select('#results p').hidden = matches > 0;
};

for (const link of document.querySelectorAll('header nav a')) {
  if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
}

const toc = select('#toc');
for (const heading of document.querySelectorAll('#body h2, #body h3')) {
  const link = document.createElement('a');
  heading.id ||= 'section-' + toc.children.length;
  link.href = '#' + heading.id;
  link.textContent = heading.textContent;
  toc.append(link);
  toc.hidden = false;
}

for (const element of document.querySelectorAll('pre, code, kbd, samp, [translate=no]')) {
  element.translate = false;
  element.classList.add('notranslate');
}
for (const pre of document.querySelectorAll('pre')) {
  const button = document.createElement('button');
  button.textContent = 'Copiar';
  button.className = 'copy';
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent);
      button.textContent = 'Copiado';
    } catch {
      window.getSelection().selectAllChildren(pre);
      button.textContent = 'Seleccionado';
    }
    setTimeout(() => { button.textContent = 'Copiar'; }, 1800);
  };
  pre.before(button);
}

const notice = select('#notice');
const activate = select('#activate');
const container = select('#languages');
activate.onclick = select('#privacy').onclick = () => notice.showModal();

function loadTranslator() {
  if (select('#translator')) return;
  window.gtranslateSettings = {
    default_language: 'es',
    languages: ['es', 'en', 'fr', 'de', 'pt', 'it'],
    native_language_names: true,
    wrapper_selector: '#languages'
  };
  const script = document.createElement('script');
  script.id = 'translator';
  script.src = 'https://cdn.gtranslate.net/widgets/latest/dropdown.js';
  const observer = new MutationObserver(() => {
    const menu = container.querySelector('select');
    if (!menu) return;
    menu.setAttribute('aria-label', 'Idioma');
    activate.hidden = true;
    observer.disconnect();
  });
  observer.observe(container, {childList: true, subtree: true});
  script.onerror = () => {
    observer.disconnect();
    script.remove();
    activate.textContent = 'Reintentar';
  };
  document.head.append(script);
}

select('#on').onclick = () => {
  try { localStorage.setItem('translator', 'yes'); } catch {}
  loadTranslator();
};
select('#off').onclick = () => {
  try { localStorage.removeItem('translator'); } catch {}
  for (const domain of ['', '; Domain=' + location.hostname, '; Domain=francisespejo.com']) {
    document.cookie = 'googtrans=; Max-Age=0; Path=/' + domain;
  }
  location.reload();
};
try {
  if (localStorage.getItem('translator') === 'yes') loadTranslator();
} catch {}
