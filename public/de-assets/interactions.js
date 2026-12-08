document.querySelectorAll('video').forEach((v,i)=>{
 if(i===1 && !v.getAttribute('src'))v.src='/videos/jamooz-process-overview-web.m4v';
 const control=v.closest('section')?.querySelector('button[aria-label*="video" i]');
 if(control){control.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();const update=()=>{const s=control.querySelector('span:last-child');if(s)s.textContent=v.paused?'Video abspielen':'Video anhalten'};v.onplay=update;v.onpause=update}
});

async function enableBodySelector() {
  const map = document.querySelector('#solutions');
  if (!map) return;
  const panel = map.querySelector('[aria-live]');
  const template = panel.querySelector('a').cloneNode(true);
  const grid = panel.querySelector('div.grid');
  const buttons = [...map.querySelectorAll('button[aria-pressed]')];
  const groups = {
    head: ['Kopf und Augen', ['908', '901']],
    back: ['Rücken und Taille', ['723', '727']],
    legs: ['Waden', ['818']],
    knees: ['Beine und Knie', ['818']],
    hands: ['Hand, Handgelenk und Ellenbogen', ['802', '722']],
    neck: ['Nacken und Schultern', ['R006', '729S', '807P', '706H']]
  };
  const zones = [
    ['head', null], ['back', 'back-waist'], ['legs', 'legs'], ['legs', 'legs'],
    ['knees', 'arms'], ['knees', 'arms'], ['hands', 'hands'], ['hands', 'hands'], ['neck', 'neck']
  ];
  const images = [...map.querySelectorAll('img')].filter(img => !panel.contains(img));
  const initial = images[0].src;
  const catalog = await fetch('/de-assets/body-products.json').then(response => response.json());
  function select(index) {
    const [zone, image] = zones[index];
    const [title, ids] = groups[zone];
    images.forEach(img => img.src = image ? '/home-assets/body-' + image + '.webp' : initial);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    panel.style.left = zone === 'neck' ? '48%' : '53.65%';
    panel.style.width = zone === 'neck' ? '51.5%' : '41.15%';
    panel.querySelector('p').textContent = title;
    panel.setAttribute('aria-label',title);
    grid.replaceChildren(...ids.map(id => {
      const model = 'JMZ-' + id;
      const p = catalog[model];
      const card = template.cloneNode(true);
      card.href = p.url;
      card.setAttribute('aria-label',model + ' – ' + p.name);
      const photo = card.querySelector('img');
      photo.src = p.image; photo.alt = p.name;
      photo.parentElement.style.aspectRatio = zone === 'neck' ? '3 / 1' : '4 / 3';
      const [label,name,price] = card.lastElementChild.children;
      label.textContent = model + ' · ' + p.category;
      name.textContent = p.name;
      price.textContent = p.price;
      return card;
    }));
  }
  buttons.forEach((button,i) => {
    const title = groups[zones[i][0]][0];
    button.setAttribute('aria-label','Produkte ansehen: ' + title);
    for (const event of ['click','focus','mouseenter']) button.addEventListener(event,()=>select(i));
  });
  select(0);
}
enableBodySelector();

const mobileToggle = document.querySelector('header button[aria-expanded]');
if (mobileToggle) {
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Mobile Navigation');
  nav.className = 'border-t bg-white px-5 py-3 xl:hidden';
  nav.hidden = true;
  for (const [href, label] of [['/de/products','Produkte'],['/de/about','Unternehmen'],['/de/oem-odm','OEM / ODM'],['/de/certifications','Nachweise'],['/de/contact','Angebot anfordern']]) {
    const link = document.createElement('a');
    link.href = href; link.textContent = label; link.className = 'block py-2 font-semibold'; nav.append(link);
  }
  mobileToggle.closest('header').append(nav);
  mobileToggle.setAttribute('aria-label','Navigationsmenü');
  mobileToggle.onclick = () => { nav.hidden = !nav.hidden; mobileToggle.setAttribute('aria-expanded',String(!nav.hidden)); };
}
document.querySelectorAll('[data-product-gallery], [aria-label$="product image gallery"]').forEach(gallery => {
  const main = gallery.querySelector('img');
  const thumbs = [...gallery.querySelectorAll('button[aria-pressed]')];
  const arrows = gallery.querySelectorAll('button:not([aria-pressed])');
  let active = 0;
  function show(index) {
    active = (index + thumbs.length) % thumbs.length;
    const image = thumbs[active].querySelector('img');
    main.src = image.src; main.alt = image.alt;
    thumbs.forEach((b,i)=>{ b.setAttribute('aria-pressed',String(i===active));b.style.opacity=i===active?'1':'.72';b.style.borderColor=i===active?'#315b8d':'transparent'; });
    const count = gallery.querySelector('[aria-live]'); if(count)count.textContent='Bild '+(active+1)+' von '+thumbs.length;
  }
  thumbs.forEach((b,i)=>{b.onclick=()=>show(i); b.setAttribute('aria-label','Produktbild '+(i+1)+' ansehen');});
  if(arrows[0])arrows[0].onclick=()=>show(active-1);
  if(arrows[1])arrows[1].onclick=()=>show(active+1);
});
