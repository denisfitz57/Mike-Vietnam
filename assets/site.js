/* global marked, DOMPurify */
const contentUrl = 'content/mike-in-vietnam.md';

const gallery = [
  {
    key: 'michael_fitzpatrick_marine_clippings.png',
    src: 'images/michael_fitzpatrick_marine_clippings.png',
    caption: `Michael Fitzpatrick, U.S. Marine Corps (1961): Local Weeping Water newspapers trace Pvt. Michael Fitzpatrick’s Marine Corps training at Camp Pendleton, his subsequent promotion to Lance Corporal, and his return home on leave—documenting the arc from intensive combat preparation to advancement and hometown recognition.`,
    afterHeading: 'MIKE FITZPATRICK — VIETNAM REMEMBRANCES'
  },
  {
    key: 'mike_fitzpatrick_vietnam_clippings.png',
    src: 'images/mike_fitzpatrick_vietnam_clippings.png',
    caption: `Mike Fitzpatrick, Vietnam War service (1966–1967): Reports document L/Cpl. Michael Fitzpatrick’s combat wounding, his recovery and rehabilitation, updates sent to his family, and a later rest-and-recuperation period abroad—including a call home from Australia.`,
    afterHeading: 'THE NIGHT I WAS SHOT'
  },
  {
    key: 'mike_fitzpatrick_return_from_vietnam_clippings.png',
    src: 'images/mike_fitzpatrick_return_from_vietnam_clippings.png',
    caption: `“Small World” and Homecoming from Vietnam: Items recount a chance encounter with someone from home while serving in Vietnam, followed by reports of his return to the United States after a year overseas—marking the transition back to family and everyday life.`,
    afterHeading: 'CAMP CARROLL, LOST GLASSES, AND OLD FRIENDS'
  },
  {
    key: 'mike_fitzpatrick_decorated_and_discharge.png',
    src: 'images/mike_fitzpatrick_decorated_and_discharge.png',
    caption: `Decorated for Vietnam Service and Return to Civilian Life: Clippings record Cpl. Mike Fitzpatrick’s formal decoration for Vietnam service and a later notice of his honorable discharge from the U.S. Marine Corps.`,
    afterHeading: 'COMING HOME'
  }
];

function slugify(text){
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g,'')
    .trim()
    .replace(/\s+/g,'-');
}

function buildTOC(articleEl){
  const toc = document.getElementById('toc');
  toc.innerHTML = '';
  const headings = [...articleEl.querySelectorAll('h1,h2,h3')];
  headings.forEach(h => {
    if(!h.id) h.id = slugify(h.textContent);
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    const depth = Number(h.tagName.slice(1));
    a.className = `depth-${depth}`;
    a.textContent = h.textContent;
    toc.appendChild(a);
  });
}

function addPermalinks(articleEl){
  const paras = [...articleEl.querySelectorAll('p')];
  paras.forEach((p, idx) => {
    if(!p.id) p.id = `p-${idx+1}`;
    const a = document.createElement('a');
    a.href = `#${p.id}`;
    a.className = 'paralink';
    a.title = 'Link to this paragraph';
    a.textContent = '¶';
    p.appendChild(a);
  });
}

function injectCallouts(articleEl){
  const headings = [...articleEl.querySelectorAll('h1,h2,h3')];
  const byText = new Map(headings.map(h => [h.textContent.trim(), h]));
  gallery.forEach(item => {
    const h = byText.get(item.afterHeading);
    if(!h) return;
    const fig = document.createElement('figure');
    fig.className = 'callout';
    fig.innerHTML = `
      <img src="${item.src}" alt="${item.key}">
      <figcaption>${item.caption}</figcaption>
    `;
    h.insertAdjacentElement('afterend', fig);
  });
}

async function main(){
  const res = await fetch(contentUrl, { cache: 'no-cache' });
  if(!res.ok){
    document.getElementById('article').innerHTML =
      `<p>Could not load <code>${contentUrl}</code>. If you're viewing this on GitHub Pages, confirm the file exists.</p>`;
    return;
  }
  const md = await res.text();

  marked.setOptions({
    gfm: true,
    breaks: false,
    headerIds: true,
    mangle: false
  });

  const rawHtml = marked.parse(md);
  const safeHtml = DOMPurify.sanitize(rawHtml, { USE_PROFILES: { html: true } });

  const article = document.getElementById('article');
  article.innerHTML = safeHtml;

  addPermalinks(article);
  injectCallouts(article);
  buildTOC(article);

  const hint = document.getElementById('commentHint');
  hint.innerHTML = `
    <div class="badge">Inline comments: highlight text → click <strong>Annotate</strong> (Hypothes.is sidebar)</div>
    <div class="badge">Permalinks: click <strong>¶</strong> at end of a paragraph</div>
  `;
}

main();
