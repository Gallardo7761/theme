const LINKS = [
  ['Email', 'mailto:jose@killobyte.es', 'noopener noreferrer'],
  ['Mastodon', 'https://social.killobyte.es/@gallardo7761', 'me noopener noreferrer'],
  ['Fragua', 'https://git.killobyte.es/Gallardo7761', 'noopener noreferrer'],
];

class KBFooter extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) this.render();
  }

  render() {
    const cell = (label, html) => `<div class="kb-footer__cell"><span class="kb-footer__label">${label}</span><span>${html}</span></div>`;
    const footer = document.createElement('footer');
    footer.className = 'kb-footer';
    footer.innerHTML = [
      cell('dibujado por', `<a href="https://jose.killobyte.es">Gallardo7761</a>`),
      cell('hecho con', `<span class="kb-footer__heart">&hearts;</span> en killobyte.es`),
      cell('rev.', `${new Date().getFullYear()} &middot; hoja 1/1`),
      cell('contacto', `<span class="kb-footer__links">${LINKS.map(([name, href, rel]) => `<a href="${href}" target="_blank" rel="${rel}">${name}</a>`).join('')}</span>`),
    ].join('');
    this.append(footer);
  }
}

if (!customElements.get('kb-footer')) customElements.define('kb-footer', KBFooter);
