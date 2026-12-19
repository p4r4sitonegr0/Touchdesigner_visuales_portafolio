(async function () {
  const grid = document.getElementById('grid');
  const filtersEl = document.getElementById('filters');
  const lb = document.getElementById('lightbox');
  const lbContent = document.getElementById('lb-content');

  const visuals = await (await fetch('visuals.json')).json();
  let active = 'todos';

  function el(tag, props = {}, children = []) {
    const n = document.createElement(tag);
    Object.assign(n, props);
    children.forEach(c => n.append(c));
    return n;
  }

  function videoOrPlaceholder(v, { autoplay }) {
    const holder = el('div', { className: 'thumb' });
    const video = el('video', { muted: true, loop: true, playsInline: true, preload: 'metadata' });
    video.muted = true;
    if (autoplay) video.autoplay = true;
    video.src = v.media;
    video.addEventListener('error', () => { holder.replaceChildren('Video próximamente'); });
    holder.append(video);
    return { holder, video };
  }

  function render() {
    grid.replaceChildren();
    visuals
      .filter(v => active === 'todos' || v.tags.includes(active))
      .forEach(v => {
        const { holder, video } = videoOrPlaceholder(v, { autoplay: false });
        const card = el('article', { className: 'card', tabIndex: 0 }, [
          holder,
          el('div', { className: 'info' }, [
            el('h2', { textContent: v.title }),
            el('p', { textContent: v.description }),
            el('div', { className: 'tags' }, v.tags.map(t => el('span', { textContent: t })))
          ])
        ]);
        card.addEventListener('mouseenter', () => video.play().catch(() => {}));
        card.addEventListener('mouseleave', () => video.pause());
        card.addEventListener('click', () => openLightbox(v));
        card.addEventListener('keydown', e => { if (e.key === 'Enter') openLightbox(v); });
        grid.append(card);
      });
  }

  function openLightbox(v) {
    const { holder } = videoOrPlaceholder(v, { autoplay: true });
    const video = holder.querySelector('video');
    if (video) video.controls = true;
    lbContent.replaceChildren(holder, el('h2', { textContent: v.title }), el('p', { textContent: v.description }));
    if (v.tox) lbContent.append(el('a', { className: 'dl', href: v.tox, download: '', textContent: 'Descargar .tox' }));
    lb.hidden = false;
  }
  function closeLightbox() { lb.hidden = true; lbContent.replaceChildren(); }
  document.getElementById('close').addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  const tags = ['todos', ...new Set(visuals.flatMap(v => v.tags))];
  tags.forEach(t => {
    const b = el('button', { textContent: t, className: t === active ? 'on' : '' });
    b.addEventListener('click', () => {
      active = t;
      [...filtersEl.children].forEach(c => c.classList.toggle('on', c.textContent === t));
      render();
    });
    filtersEl.append(b);
  });
  render();
})();
