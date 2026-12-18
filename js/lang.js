const translations = {
  ar: {
    clubName: "FC Club", home: "الرئيسية", about: "من نحن", team: "الفريق",
    news: "الأخبار", matches: "المباريات", shop: "المتجر", booking: "حجز الملعب",
    fan: "كن مناصراً", contact: "تواصل", heroTitle: "مرحباً بكم في نادي FC Club",
    heroSubtitle: "نادي كرة قدم احترافي من بسكرة - تأسس 2026",
    ourTeam: "فريقنا", nextMatch: "المباراة القادمة", latestNews: "آخر الأخبار",
    footerAbout: "نادي كرة قدم احترافي من بسكرة", quickLinks: "روابط سريعة",
    rights: "جميع الحقوق محفوظة", all: "الكل", goalkeepers: "حراس المرمى",
    defenders: "المدافعون", midfielders: "الوسط", forwards: "المهاجمون",
    addToCart: "أضف للسلة", cart: "السلة", order: "طلب", name: "الاسم",
    phone: "الهاتف", address: "العنوان", city: "المدينة", wilaya: "الولاية",
    shippingCompany: "شركة التوصيل", deliveryType: "نوع التوصيل",
    home_delivery: "توصيل للمنزل", office_delivery: "توصيل للمكتب",
    total: "المجموع", submit: "إرسال", bookField: "احجز الملعب",
    playerName: "اسم اللاعب", numberOfPlayers: "عدد اللاعبين", date: "التاريخ",
    time: "الوقت", becomeFan: "كن مناصراً", getCertificate: "احصل على شهادتك",
    download: "تحميل", withRegards: "مع تحيات", fanNumber: "رقم المناصر",
    registrationDate: "تاريخ التسجيل", reviews: "التقييمات", location: "الموقع",
    socialMedia: "وسائل التواصل", aboutUs: "من نحن", ourStory: "قصتنا",
    ourVision: "رؤيتنا", ourMission: "مهمتنا"
  },
  fr: {
    clubName: "FC Club", home: "Accueil", about: "À propos", team: "Équipe",
    news: "Actualités", matches: "Matchs", shop: "Boutique", booking: "Réservation",
    fan: "Supporter", contact: "Contact", heroTitle: "Bienvenue au FC Club",
    heroSubtitle: "Club de football professionnel de Biskra - Fondé en 2026",
    ourTeam: "Notre Équipe", nextMatch: "Prochain Match", latestNews: "Dernières Nouvelles",
    footerAbout: "Club de football professionnel de Biskra", quickLinks: "Liens Rapides",
    rights: "Tous droits réservés", all: "Tous", goalkeepers: "Gardiens",
    defenders: "Défenseurs", midfielders: "Milieux", forwards: "Attaquants",
    addToCart: "Ajouter", cart: "Panier", order: "Commander", name: "Nom",
    phone: "Téléphone", address: "Adresse", city: "Ville", wilaya: "Wilaya",
    shippingCompany: "Livreur", deliveryType: "Type de livraison",
    home_delivery: "À domicile", office_delivery: "Au bureau",
    total: "Total", submit: "Envoyer", bookField: "Réserver",
    playerName: "Nom", numberOfPlayers: "Joueurs", date: "Date", time: "Heure",
    becomeFan: "Supporter", getCertificate: "Certificat", download: "Télécharger",
    withRegards: "Salutations de", fanNumber: "N° Supporter",
    registrationDate: "Date", reviews: "Avis", location: "Emplacement",
    socialMedia: "Réseaux", aboutUs: "À propos", ourStory: "Histoire",
    ourVision: "Vision", ourMission: "Mission"
  },
  en: {
    clubName: "FC Club", home: "Home", about: "About", team: "Team",
    news: "News", matches: "Matches", shop: "Shop", booking: "Booking",
    fan: "Fan", contact: "Contact", heroTitle: "Welcome to FC Club",
    heroSubtitle: "Professional football club from Biskra - Founded 2026",
    ourTeam: "Our Team", nextMatch: "Next Match", latestNews: "Latest News",
    footerAbout: "Professional football club from Biskra", quickLinks: "Quick Links",
    rights: "All rights reserved", all: "All", goalkeepers: "Goalkeepers",
    defenders: "Defenders", midfielders: "Midfielders", forwards: "Forwards",
    addToCart: "Add to Cart", cart: "Cart", order: "Order", name: "Name",
    phone: "Phone", address: "Address", city: "City", wilaya: "Wilaya",
    shippingCompany: "Shipping", deliveryType: "Delivery Type",
    home_delivery: "Home", office_delivery: "Office",
    total: "Total", submit: "Submit", bookField: "Book Field",
    playerName: "Player Name", numberOfPlayers: "Players", date: "Date", time: "Time",
    becomeFan: "Become Fan", getCertificate: "Get Certificate", download: "Download",
    withRegards: "Regards from", fanNumber: "Fan Number",
    registrationDate: "Date", reviews: "Reviews", location: "Location",
    socialMedia: "Social", aboutUs: "About Us", ourStory: "Our Story",
    ourVision: "Our Vision", ourMission: "Our Mission"
  }
};

class LangSwitcher {
  constructor() {
    this.currentLang = localStorage.getItem('lang') || 'ar';
    this.init();
  }
  init() {
    this.setDirection();
    this.translate();
    this.bindEvents();
  }
  setDirection() {
    const html = document.documentElement;
    if (this.currentLang === 'ar') {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', this.currentLang);
    }
  }
  translate() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[this.currentLang][key]) {
        el.textContent = translations[this.currentLang][key];
      }
    });
    const langSwitcher = document.getElementById('lang-switcher');
    if (langSwitcher) langSwitcher.value = this.currentLang;
  }
  bindEvents() {
    const langSwitcher = document.getElementById('lang-switcher');
    if (langSwitcher) {
      langSwitcher.addEventListener('change', (e) => {
        this.currentLang = e.target.value;
        localStorage.setItem('lang', this.currentLang);
        this.setDirection();
        this.translate();
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => new LangSwitcher());
