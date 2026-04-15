// DOM Elements
const districtSelector = document.querySelector('.district-selector');
const districtSelect = document.querySelector('.district-select');
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-button');
const menuToggle = document.querySelector('.menu-toggle');
const searchKeywords = document.querySelectorAll('.keyword-pill');
const categoryCards = document.querySelectorAll('.category-card');
const authLinks = document.querySelector('.auth-links');

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  playHeroAnimation();
  setupEventListeners();
});

// Initialize app
function initializeApp() {
  const currentPage = document.body.id;
  updateDistrictDisplay();
  updateAuthDisplay();

  if (currentPage === 'home') {
    initHomePage();
  } else if (currentPage === 'results') {
    initResultsPage();
  } else if (currentPage === 'product') {
    initProductPage();
  } else if (currentPage === 'login') {
    initLoginPage();
  } else if (currentPage === 'register') {
    initRegisterPage();
  }
}

// Setup event listeners
function setupEventListeners() {
  if (districtSelector) {
    districtSelector.addEventListener('click', openDistrictMenu);
  }

  if (districtSelect) {
    districtSelect.addEventListener('change', (e) => {
      setCurrentDistrict(e.target.value);
      updateDistrictDisplay();
      window.location.href = 'results.html?q=' + (searchInput?.value || 'all');
    });
  }

  if (searchButton) {
    searchButton.addEventListener('click', performSearch);
    if (searchInput) {
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
      });
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMobileMenu);
  }

  searchKeywords.forEach(pill => {
    pill.addEventListener('click', () => {
      const keyword = pill.textContent.trim();
      if (searchInput) {
        searchInput.value = keyword;
      }
      performSearch();
    });
  });

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const category = card.getAttribute('data-category');
      window.location.href = 'results.html?category=' + encodeURIComponent(category);
    });
  });

  // Reveal on scroll animation
  observeElements();
}

// Update district display
function updateDistrictDisplay() {
  const district = getCurrentDistrict();
  if (districtSelector) {
    districtSelector.textContent = '📍 ' + district;
  }
  if (districtSelect) {
    districtSelect.value = district;
  }
}

// Update auth display
function updateAuthDisplay() {
  const user = getAuthUser();
  if (user && authLinks) {
    authLinks.innerHTML = `
      <span>${user.name}</span>
      <a href="#" onclick="logoutUser(); location.href='index.html'; return false;">Chiqish</a>
    `;
  }
}

// Open district menu
function openDistrictMenu() {
  const menu = document.createElement('div');
  menu.className = 'district-menu';
  menu.style.cssText = `
    position: absolute;
    top: 100%;
    left: 0;
    background: white;
    border: 1px solid var(--border-light);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    min-width: 200px;
    margin-top: 8px;
  `;

  DISTRICTS.forEach(district => {
    const item = document.createElement('div');
    item.textContent = district;
    item.style.cssText = `
      padding: 12px 16px;
      cursor: pointer;
      transition: background-color 0.2s;
    `;
    item.onmouseover = () => item.style.backgroundColor = 'var(--primary-light)';
    item.onmouseout = () => item.style.backgroundColor = 'transparent';
    item.onclick = () => {
      setCurrentDistrict(district);
      updateDistrictDisplay();
      document.body.removeChild(menu);
    };
    menu.appendChild(item);
  });

  districtSelector.parentElement.style.position = 'relative';
  districtSelector.parentElement.appendChild(menu);

  document.addEventListener('click', function closeMenu(e) {
    if (!districtSelector.parentElement.contains(e.target)) {
      if (menu.parentElement) {
        menu.parentElement.removeChild(menu);
      }
      document.removeEventListener('click', closeMenu);
    }
  });
}

// Perform search
function performSearch() {
  const query = searchInput?.value.trim() || '';
  if (query) {
    window.location.href = 'results.html?q=' + encodeURIComponent(query);
  }
}

// Toggle mobile menu
function toggleMobileMenu() {
  const menu = document.querySelector('.mobile-menu') || createMobileMenu();
  menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

function createMobileMenu() {
  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.style.cssText = `
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    border-bottom: 1px solid var(--border-light);
    padding: 16px;
    display: none;
    z-index: 999;
  `;
  menu.innerHTML = `
    <div style="margin-bottom: 12px;">
      <label style="display: block; font-size: 0.875rem; font-weight: 600; margin-bottom: 8px;">Tuman</label>
      <select id="mobile-district" style="width: 100%; padding: 8px; border: 1px solid var(--border-light); border-radius: var(--radius-md);">
        ${DISTRICTS.map(d => `<option value="${d}">${d}</option>`).join('')}
      </select>
    </div>
  `;
  document.body.appendChild(menu);
  return menu;
}

// Home page initialization
function initHomePage() {
  // Animation for cards on scroll
  const cards = document.querySelectorAll('.price-card');
  cards.forEach((card, index) => {
    card.style.animation = `slideInLeft 0.8s ease-out ${1.2 + index * 0.1}s forwards`;
    card.style.opacity = '0';
  });
}

// Play hero animation
function playHeroAnimation() {
  const heroContent = document.querySelector('.hero-content');
  const priceCards = document.querySelectorAll('.price-card');

  if (heroContent) {
    heroContent.style.animation = 'slideInLeft 1s ease-out forwards';
  }

  priceCards.forEach((card, index) => {
    card.style.animation = `slideInRight 0.8s ease-out ${0.8 + index * 0.1}s forwards`;
    card.style.opacity = '0';
  });
}

// Results page initialization
function initResultsPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const query = urlParams.get('q');
  const category = urlParams.get('category');

  let results = [];

  if (query) {
    results = searchProducts(query);
  } else if (category) {
    results = PRODUCTS.filter(p => p.category === category);
  } else {
    results = PRODUCTS;
  }

  renderResults(results);
}

// Render results
function renderResults(products) {
  const resultsList = document.querySelector('.results-list');
  if (!resultsList) return;

  resultsList.innerHTML = '';

  if (products.length === 0) {
    resultsList.innerHTML = '<div class="no-results">Hech qanday mahsulot topilmadi</div>';
    return;
  }

  products.forEach(product => {
    const cheapestOffer = product.offers.reduce((min, offer) =>
      offer.price < min.price ? offer : min
    );

    const item = document.createElement('div');
    item.className = 'result-item';
    item.innerHTML = `
      <div class="result-image">${product.image}</div>
      <div class="result-info">
        <h4>${product.name}</h4>
        <div class="result-meta">Kategoriya: ${product.category}</div>
        <div class="result-stores">${product.offers.length} do'konda topildi</div>
        <div style="font-size: 1rem; font-weight: 700; color: var(--primary); margin-top: 8px;">
          Eng arzon: ${formatPrice(cheapestOffer.price)} so'm
        </div>
      </div>
      <div class="result-actions">
        <button class="result-button" onclick="window.location.href='product.html?id=${product.id}'">Solishtirish</button>
        <button class="result-button secondary" onclick="addToCart('${product.name}'); return false;">Savatchaga qo'sh</button>
      </div>
    `;
    resultsList.appendChild(item);
  });
}

// Product page initialization
function initProductPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  if (productId) {
    const product = getProductById(productId);
    if (product) {
      renderProductDetail(product);
    }
  }
}

// Render product detail
function renderProductDetail(product) {
  const breadcrumbs = document.querySelector('.breadcrumbs');
  const productVisual = document.querySelector('.product-visual');
  const productInfo = document.querySelector('.product-info');
  const offersSection = document.querySelector('.offers-section');

  if (breadcrumbs) {
    breadcrumbs.innerHTML = `
      <a href="index.html">Bosh sahifa</a>
      <span> / </span>
      <a href="results.html?category=${encodeURIComponent(product.category)}">${product.category}</a>
      <span> / </span>
      <span>${product.name}</span>
    `;
  }

  if (productVisual) {
    productVisual.textContent = product.image;
  }

  if (productInfo) {
    productInfo.innerHTML = `
      <h1>${product.name}</h1>
      <p>Toshkent bo'yicha turli do'konlardagi narxlarni solishtiring</p>
      <div class="product-meta-info">
        <div class="meta-item">
          <span class="meta-label">Kategoriya</span>
          <span class="meta-value">${product.category}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Do'konlar soni</span>
          <span class="meta-value">${product.offers.length}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Oxirgi yangilanish</span>
          <span class="meta-value">Bugun</span>
        </div>
      </div>
    `;
  }

  if (offersSection) {
    const sortedOffers = [...product.offers].sort((a, b) => a.price - b.price);
    const cheapestPrice = sortedOffers[0].price;
    const mostExpensivePrice = sortedOffers[sortedOffers.length - 1].price;
    const difference = mostExpensivePrice - cheapestPrice;
    const percentageDifference = Math.round((difference / cheapestPrice) * 100);

    let offersHTML = '<div class="offers-section-list">';

    sortedOffers.forEach((offer, index) => {
      const isCheapest = index === 0;
      const discount = offer.oldPrice
        ? Math.round(((offer.oldPrice - offer.price) / offer.oldPrice) * 100)
        : 0;

      offersHTML += `
        <div class="offer-row ${isCheapest ? 'cheapest' : ''}">
          ${isCheapest ? '<div class="cheapest-label">Eng arzon</div>' : ''}
          <div class="offer-store">${offer.store}</div>
          <div>
            <div class="offer-prices">
              <span class="offer-price">${formatPrice(offer.price)} so'm</span>
              ${offer.oldPrice ? `<span class="offer-old-price">${formatPrice(offer.oldPrice)} so'm</span>` : ''}
              ${discount > 0 ? `<span class="offer-discount">-${discount}%</span>` : ''}
            </div>
            <div class="offer-district">${offer.district}</div>
          </div>
          <button class="offer-button" onclick="goToStore('${offer.store}'); return false;">Do'konga o'tish</button>
        </div>
      `;
    });

    offersHTML += '</div>';
    offersHTML += `
      <div style="margin-top: 24px; font-size: 0.9rem; color: var(--text-muted); margin-bottom: 24px;">
        Narxlar turli filial va tuman bo'yicha farq qilishi mumkin
      </div>
      <div class="price-summary">
        <div class="summary-item">
          <div class="summary-label">Eng arzon do'kon</div>
          <div class="summary-value">${sortedOffers[0].store}</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">Farq</div>
          <div class="summary-value">${formatPrice(difference)} so'm</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">Foiz farqi</div>
          <div class="summary-value">${percentageDifference}%</div>
        </div>
      </div>
    `;

    offersSection.innerHTML = offersHTML;
  }
}

// Login page initialization
function initLoginPage() {
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = form.querySelector('input[type="email"]')?.value;
      const password = form.querySelector('input[type="password"]')?.value;

      if (email && password) {
        const user = { name: email.split('@')[0], email: email };
        setAuthUser(user);
        showToast('Muvaffaqiyatli kirish');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      }
    });
  }
}

// Register page initialization
function initRegisterPage() {
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = form.querySelector('input[type="text"]')?.value;
      const email = form.querySelector('input[type="email"]')?.value;
      const password = form.querySelector('input[type="password"]')?.value;
      const confirmPassword = form.querySelectorAll('input[type="password"]')[1]?.value;

      if (!fullName || !email || !password) {
        showToast('Barcha maydonlarni to\'ldiring', 'error');
        return;
      }

      if (password !== confirmPassword) {
        showToast('Parol mos kelmadi', 'error');
        return;
      }

      const user = { name: fullName, email: email };
      setAuthUser(user);
      showToast('Ro\'yxatdan muvaffaqiyatli o\'ttingiz');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }
}

// Add to cart (demo)
function addToCart(productName) {
  showToast(`"${productName}" savatchaga qo'shildi`);
}

// Go to store (demo)
function goToStore(storeName) {
  showToast(`${storeName} do\'koriga yo\'naltirilmoqdasiz...`);
}

// Show toast notification
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  if (type === 'error') {
    toast.style.backgroundColor = 'var(--error)';
  }
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 3000);
}

// Observe elements for scroll animation
function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
  });
}

// Logout handler (override from data.js)
const originalLogoutUser = window.logoutUser;
window.logoutUser = function() {
  originalLogoutUser();
  updateAuthDisplay();
};
