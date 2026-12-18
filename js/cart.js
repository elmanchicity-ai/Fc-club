class ShoppingCart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
    this.updateCartCount();
  }
  addItem(product) {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) existing.quantity++;
    else this.items.push({ ...product, quantity: 1 });
    this.save();
    this.updateCartCount();
    this.showNotification('تمت إضافة المنتج للسلة');
  }
  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.updateCartCount();
  }
  getTotal() { return this.items.reduce((total, item) => total + (item.price * item.quantity), 0); }
  save() { localStorage.setItem('cart', JSON.stringify(this.items)); }
  updateCartCount() {
    const count = this.items.reduce((total, item) => total + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = count;
  }
  clear() { this.items = []; this.save(); this.updateCartCount(); }
  showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = 'position:fixed;top:20px;right:20px;background:var(--primary);color:white;padding:15px 25px;border-radius:10px;box-shadow:0 5px 20px rgba(0,0,0,0.2);z-index:10000;';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  }
}

const cart = new ShoppingCart();
