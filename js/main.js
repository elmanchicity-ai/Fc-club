class MainApp {
  constructor() {
    this.settings = null;
    this.init();
  }
  async init() {
    await this.loadSettings();
    this.updateUI();
    this.initMobileMenu();
  }
  async loadSettings() {
    try {
      const response = await fetch('data/settings.yml');
      const text = await response.text();
      this.settings = this.parseSimpleYAML(text);
    } catch (error) {
      this.settings = {
        clubName: 'FC Club', city: 'بسكرة', founded: 2026,
        primaryColor: '#7B2035', secondaryColor: '#1A1A1A', accentColor: '#C9A961',
        phone: '+213 XXX XXX XXX', email: 'contact@fcclub.dz', whatsapp: '213XXXXXXXXX'
      };
    }
  }
  parseSimpleYAML(text) {
    const result = {};
    text.split('\n').forEach(line => {
      const match = line.match(/^(\w+):\s*(.+)$/);
      if (match) result[match[1]] = match[2].replace(/['"]/g, '');
    });
    return result;
  }
  updateUI() {
    document.querySelectorAll('[data-i18n="clubName"]').forEach(el => {
      el.textContent = this.settings.clubName || 'FC Club';
    });
    if (this.settings.primaryColor) document.documentElement.style.setProperty('--primary', this.settings.primaryColor);
    if (this.settings.secondaryColor) document.documentElement.style.setProperty('--secondary', this.settings.secondaryColor);
    if (this.settings.accentColor) document.documentElement.style.setProperty('--accent', this.settings.accentColor);
    const footerPhone = document.getElementById('footer-phone');
    const footerEmail = document.getElementById('footer-email');
    if (footerPhone) footerPhone.textContent = this.settings.phone || '';
    if (footerEmail) footerEmail.textContent = this.settings.email || '';
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn && this.settings.whatsapp) {
      whatsappBtn.href = `https://wa.me/${this.settings.whatsapp}`;
    }
  }
  initMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    if (mobileBtn && nav) {
      mobileBtn.addEventListener('click', () => nav.classList.toggle('active'));
    }
  }
}

document.addEventListener('DOMContentLoaded', () => new MainApp());
