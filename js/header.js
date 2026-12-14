const LOGO = new URL('img/marca.svg', import.meta.url).href;
const LOGO_DARK = new URL('img/marca-clara.svg', import.meta.url).href;

class KBHeader extends HTMLElement {
  static observedAttributes = ['site', 'tag', 'href'];

  connectedCallback() {
    this.setAttribute('role', 'banner');
    if (!this.brand) this.render();
    if (this.firstChild !== this.brand) this.prepend(this.brand);
    if (this.lastChild !== this.toggle) this.append(this.toggle);
    this.update();
    document.addEventListener('kb-theme', this.paintToggle);
    darkQuery.addEventListener('change', this.paintToggle);
  }

  disconnectedCallback() {
    document.removeEventListener('kb-theme', this.paintToggle);
    darkQuery.removeEventListener('change', this.paintToggle);
  }

  attributeChangedCallback() {
    if (this.brand) this.update();
  }

  render() {
    this.brand = document.createElement('a');
    this.brand.className = 'kb-header__brand';
    this.brand.innerHTML = `
      <span class="kb-header__logo">
        <img class="kb-light" src="${LOGO}" alt="" width="34" height="34">
        <img class="kb-dark" src="${LOGO_DARK}" alt="" width="34" height="34">
      </span>
      <span>
        <span class="kb-header__title"></span>
        <span class="kb-header__tag"></span>
      </span>`;

    this.toggle = document.createElement('button');
    this.toggle.type = 'button';
    this.toggle.className = 'kb-theme-toggle';
    this.toggle.innerHTML = '<span class="kb-theme-toggle__led" aria-hidden="true"></span><span class="kb-theme-toggle__label"></span>';
    this.toggle.addEventListener('click', () => setTheme(getTheme() === 'dark' ? 'light' : 'dark'));
    this.paintToggle = () => {
      const dark = getTheme() === 'dark';
      this.toggle.querySelector('.kb-theme-toggle__label').textContent = dark ? 'pcb' : 'papel';
      this.toggle.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      this.toggle.title = dark ? 'Tema claro' : 'Tema oscuro';
    };
    this.paintToggle();
  }

  update() {
    const site = this.getAttribute('site');
    const dot = '<span class="kb-header__dot">.</span>';
    this.brand.href = this.getAttribute('href') ?? '/';
    this.brand.querySelector('.kb-header__title').innerHTML = site
      ? `<b>${site.replace(/[^a-z0-9-]/gi, '')}</b>${dot}killobyte${dot}es`
      : `<b>killobyte</b>${dot}es`;
    this.brand.querySelector('.kb-header__tag').textContent = this.getAttribute('tag') ?? '';
  }
}

if (!customElements.get('kb-header')) customElements.define('kb-header', KBHeader);
