const playersData = [
  { id: 1, name: "Achraf", number: 9, position: "forward", positionAr: "مهاجم", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=500&fit=crop", featured: false },
  { id: 2, name: "Zino", number: 10, position: "midfielder", positionAr: "وسط", image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&h=500&fit=crop", featured: false },
  { id: 3, name: "Sohaib", number: 18, position: "defender", positionAr: "مدافع", image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=400&h=500&fit=crop", featured: true },
  { id: 4, name: "Aymen", number: 24, position: "defender", positionAr: "مدافع", image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=500&fit=crop", featured: false },
  { id: 5, name: "Amir", number: 21, position: "forward", positionAr: "مهاجم", image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=400&h=500&fit=crop", featured: false }
];

class PlayersSlider {
  constructor() {
    this.slider = document.getElementById('players-slider');
    if (!this.slider) return;
    this.prevBtn = document.getElementById('prev-btn');
    this.nextBtn = document.getElementById('next-btn');
    this.dotsContainer = document.getElementById('slider-dots');
    this.filterBtns = document.querySelectorAll('.filter-btn');
    this.currentIndex = 0;
    this.filteredPlayers = [...playersData];
    this.isDragging = false;
    this.startX = 0;
    this.scrollLeft = 0;
    this.init();
  }
  init() {
    this.renderPlayers();
    this.renderDots();
    this.attachEvents();
    this.updateSlider();
  }
  renderPlayers() {
    this.slider.innerHTML = '';
    this.filteredPlayers.forEach(player => {
      const card = document.createElement('div');
      card.className = `player-card ${player.featured ? 'featured' : ''}`;
      card.innerHTML = `
        <div class="player-card-inner">
          <img src="${player.image}" alt="${player.name}" class="player-image" loading="lazy">
          <div class="player-number">${player.number}</div>
          <div class="player-info">
            <h3 class="player-name">${player.name}</h3>
            <p class="player-position">${player.positionAr}</p>
          </div>
        </div>`;
      this.slider.appendChild(card);
    });
  }
  renderDots() {
    this.dotsContainer.innerHTML = '';
    const totalDots = Math.ceil(this.filteredPlayers.length / 3);
    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement('div');
      dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
  }
  attachEvents() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.filterPlayers(e.target.dataset.filter);
      });
    });
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prev());
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.next());
    this.slider.addEventListener('mousedown', (e) => this.startDrag(e));
    this.slider.addEventListener('mousemove', (e) => this.drag(e));
    this.slider.addEventListener('mouseup', () => this.endDrag());
    this.slider.addEventListener('mouseleave', () => this.endDrag());
    this.slider.addEventListener('touchstart', (e) => this.startDrag(e.touches[0]));
    this.slider.addEventListener('touchmove', (e) => this.drag(e.touches[0]));
    this.slider.addEventListener('touchend', () => this.endDrag());
  }
  filterPlayers(position) {
    this.filteredPlayers = position === 'all' ? [...playersData] : playersData.filter(p => p.position === position);
    this.currentIndex = 0;
    this.renderPlayers();
    this.renderDots();
    this.updateSlider();
  }
  startDrag(e) {
    this.isDragging = true;
    this.startX = e.pageX - this.slider.offsetLeft;
    this.slider.style.cursor = 'grabbing';
  }
  drag(e) {
    if (!this.isDragging) return;
    e.preventDefault();
    const x = e.pageX - this.slider.offsetLeft;
    const walk = (x - this.startX) * 2;
    this.slider.style.transform = `translateX(${walk}px)`;
  }
  endDrag() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.slider.style.cursor = 'grab';
    this.updateSlider();
  }
  updateSlider() {
    const cardWidth = 310;
    const offset = this.currentIndex * cardWidth;
    this.slider.style.transform = `translateX(-${offset}px)`;
    const dots = this.dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => dot.classList.toggle('active', index === this.currentIndex));
  }
  next() {
    const maxIndex = Math.ceil(this.filteredPlayers.length / 3) - 1;
    this.currentIndex = this.currentIndex < maxIndex ? this.currentIndex + 1 : 0;
    this.updateSlider();
  }
  prev() {
    const maxIndex = Math.ceil(this.filteredPlayers.length / 3) - 1;
    this.currentIndex = this.currentIndex > 0 ? this.currentIndex - 1 : maxIndex;
    this.updateSlider();
  }
  goToSlide(index) { this.currentIndex = index; this.updateSlider(); }
}

document.addEventListener('DOMContentLoaded', () => new PlayersSlider());
