document.querySelectorAll('video').forEach((v,i)=>{
 if(i===1 && !v.getAttribute('src'))v.src='/videos/jamooz-process-overview-web.m4v';
 const control=v.closest('section')?.querySelector('button[aria-label*="video" i]');
 if(control){control.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();const update=()=>{const s=control.querySelector('span:last-child');if(s)s.textContent=v.paused?'Riproduci il video':'Metti in pausa il video'};v.onplay=update;v.onpause=update}
});

async function enableBodySelector() {
  const map = document.querySelector('#solutions');
  if (!map) return;
  const panel = map.querySelector('[aria-live]');
  const template = panel.querySelector('a').cloneNode(true);
  const grid = panel.querySelector('div.grid');
  const buttons = [...map.querySelectorAll('button[aria-pressed]')];
  const groups = {
    head: ['Testa e occhi', ['908', '901']],
    back: ['Schiena e zona lombare', ['723', '727']],
    legs: ['Polpacci', ['818']],
    knees: ['Gambe e ginocchia', ['818']],
    hands: ['Mano, polso e gomito', ['802', '722']],
    neck: ['Collo e spalle', ['R006', '729S', '807P', '706H']]
  };
  const zones = [
    ['head', null], ['back', 'back-waist'], ['legs', 'legs'], ['legs', 'legs'],
    ['knees', 'arms'], ['knees', 'arms'], ['hands', 'hands'], ['hands', 'hands'], ['neck', 'neck']
  ];
  const images = [...map.querySelectorAll('img')].filter(img => !panel.contains(img));
  const initial = images[0].src;
  const catalog = await fetch('/it-assets/body-products.json').then(response => response.json());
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
    button.setAttribute('aria-label','Visualizza prodotti: ' + title);
    for (const event of ['click','focus','mouseenter']) button.addEventListener(event,()=>select(i));
  });
  select(0);
}
enableBodySelector();

const mobileToggle = document.querySelector('header button[aria-expanded]');
if (mobileToggle) {
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Navigazione mobile');
  nav.className = 'border-t bg-white px-5 py-3 xl:hidden';
  nav.hidden = true;
  for (const [href, label] of [['/it/products','Prodotti'],['/it/about','Azienda'],['/it/oem-odm','OEM / ODM'],['/it/certifications','Documentazione'],['/it/contact','Richiedi un preventivo']]) {
    const link = document.createElement('a');
    link.href = href; link.textContent = label; link.className = 'block py-2 font-semibold'; nav.append(link);
  }
  mobileToggle.closest('header').append(nav);
  mobileToggle.setAttribute('aria-label','Menu di navigazione');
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
    const count = gallery.querySelector('[aria-live]'); if(count)count.textContent='Immagine '+(active+1)+' di '+thumbs.length;
  }
  thumbs.forEach((b,i)=>{b.onclick=()=>show(i); b.setAttribute('aria-label','Immagine prodotto '+(i+1)+'');});
  if(arrows[0])arrows[0].onclick=()=>show(active-1);
  if(arrows[1])arrows[1].onclick=()=>show(active+1);
});
