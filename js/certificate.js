class CertificateGenerator {
  constructor() { this.fanData = null; }
  generateCertificate(name, wilayaCode) {
    const fanNumber = `FC-${new Date().getFullYear()}-${Math.floor(Math.random() * 9000) + 1000}`;
    this.fanData = {
      name,
      wilaya: getWilayaName(wilayaCode, 'ar'),
      fanNumber,
      registrationDate: new Date().toLocaleDateString('ar-DZ')
    };
    return this.fanData;
  }
  renderCertificate() {
    if (!this.fanData) return null;
    const clubName = document.querySelector('[data-i18n="clubName"]')?.textContent || 'FC Club';
    return `
      <div style="width:800px;height:600px;background:white;padding:40px;font-family:'Tajawal',sans-serif;">
        <div style="border:8px solid #7B2035;height:100%;padding:30px;position:relative;">
          <div style="position:absolute;top:10px;left:10px;right:10px;bottom:10px;border:3px solid #C9A961;"></div>
          <div style="height:100%;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">
            <div>
              <h1 style="font-size:3rem;font-weight:900;color:#7B2035;">شهادة مناصر</h1>
              <p style="font-size:1.5rem;color:#C9A961;font-weight:700;">نادي ${clubName}</p>
            </div>
            <div>
              <p style="font-size:1.3rem;">تشهد إدارة نادي ${clubName} بأن</p>
              <h2 style="font-size:2.5rem;font-weight:900;color:#7B2035;margin:20px 0;">${this.fanData.name}</h2>
              <p style="font-size:1.3rem;">من ولاية ${this.fanData.wilaya}</p>
              <p style="font-size:1.3rem;">قد سجل رسمياً كمناصر رسمي للنادي</p>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:flex-end;">
              <div style="text-align:right;">
                <p><strong>رقم المناصر:</strong> ${this.fanData.fanNumber}</p>
                <p><strong>تاريخ التسجيل:</strong> ${this.fanData.registrationDate}</p>
              </div>
              <div>
                <p style="color:#7B2035;font-weight:700;">مع تحيات نادي ${clubName}</p>
                <div style="width:150px;height:2px;background:#C9A961;margin:10px auto;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }
  printCertificate() {
    const html = this.renderCertificate();
    if (!html) return;
    const w = window.open('', '_blank');
    w.document.write(`<!DOCTYPE html><html><head><title>شهادة مناصر</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet"><style>@media print{body{margin:0;}}</style></head><body style="display:flex;justify-content:center;align-items:center;min-height:100vh;background:#f5f5f5;">${html}<script>window.onload=()=>window.print();<\/script></body></html>`);
    w.document.close();
  }
}

const certificateGenerator = new CertificateGenerator();
