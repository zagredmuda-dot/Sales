/**
 * E-Commerce Shopping Cart Application
 * Professional-grade implementation with accessibility and data persistence
 */

// Product Database
const PRODUCTS = [
  {
    id: 1,
    name: 'Waffle with Berries',
    category: 'Waffle',
    price: 6.50,
    image: {
      mobile: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800&h=800&fit=crop'
    },
    alt: 'Belgian waffle topped with fresh mixed berries and whipped cream'
  },
  {
    id: 2,
    name: 'Vanilla Bean Crème Brûlée',
    category: 'Crème Brûlée',
    price: 7.00,
    image: {
      mobile: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&h=800&fit=crop'
    },
    alt: 'Classic French crème brûlée with caramelized sugar top'
  },
  {
    id: 3,
    name: 'Macaron Mix of Five',
    category: 'Macaron',
    price: 8.00,
    image: {
      mobile: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&h=800&fit=crop'
    },
    alt: 'Assorted French macarons in five delicate flavors'
  },
  {
    id: 4,
    name: 'Classic Tiramisu',
    category: 'Tiramisu',
    price: 5.50,
    image: {
      mobile: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=800&fit=crop'
    },
    alt: 'Traditional Italian tiramisu with espresso-soaked ladyfingers'
  },
  {
    id: 5,
    name: 'Pistachio Baklava',
    category: 'Baklava',
    price: 4.00,
    image: {
      mobile: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=800&h=800&fit=crop'
    },
    alt: 'Flaky phyllo pastry layered with crushed pistachios and honey'
  },
  {
    id: 6,
    name: 'Lemon Meringue Pie',
    category: 'Pie',
    price: 5.00,
    image: {
      mobile: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=800&h=800&fit=crop'
    },
    alt: 'Tangy lemon pie topped with fluffy toasted meringue'
  },
  {
    id: 7,
    name: 'Salted Caramel Brownie',
    category: 'Brownie',
    price: 5.50,
    image: {
      mobile: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=800&h=800&fit=crop'
    },
    alt: 'Rich chocolate brownie with salted caramel swirl'
  },
  {
    id: 8,
    name: 'Red Velvet Cake',
    category: 'Cake',
    price: 4.50,
    image: {
      mobile: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&h=800&fit=crop'
    },
    alt: 'Classic red velvet cake with cream cheese frosting'
  },
  {
    id: 9,
    name: 'Vanilla Panna Cotta',
    category: 'Panna Cotta',
    price: 6.50,
    image: {
      mobile: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop',
      tablet: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop',
      desktop: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=800&fit=crop'
    },
    alt: 'Silky Italian panna cotta with vanilla bean'
  }
];

// Application State
class ShoppingCart {
  constructor() {
    this.items = this.loadCartFromStorage();
    this.listeners = [];
  }

  loadCartFromStorage() {
    try {
      const saved = localStorage.getItem('dessertCart');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      return [];
    }
  }

  saveCartToStorage() {
    try {
      localStorage.setItem('dessertCart', JSON.stringify(this.items));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notify() {
    this.listeners.forEach(listener => listener(this.items));
  }

  addItem(productId, quantity = 1) {
    const existingItem = this.items.find(item => item.productId === productId);
    
    if (existingItem) {
      existingItem.quantity = quantity;
    } else {
      const product = PRODUCTS.find(p => p.id === productId);
      this.items.push({
        productId,
        name: product.name,
        price: product.price,
        quantity
      });
    }
    
    this.saveCartToStorage();
    this.notify();
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.productId !== productId);
    this.saveCartToStorage();
    this.notify();
  }

  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    
    const item = this.items.find(item => item.productId === productId);
    if (item) {
      item.quantity = quantity;
      this.saveCartToStorage();
      this.notify();
    }
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  clear() {
    this.items = [];
    this.saveCartToStorage();
    this.notify();
  }
}

// UI Components
class ProductCard {
  constructor(product, cart) {
    this.product = product;
    this.cart = cart;
    this.quantity = 1;
  }

  render() {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-product-id', this.product.id);
    
    const cartItem = this.cart.items.find(item => item.productId === this.product.id);
    const isInCart = !!cartItem;
    if (isInCart) {
      this.quantity = cartItem.quantity;
    }

    card.innerHTML = `
      <div class="product-image-wrapper">
        <picture>
          <source media="(max-width: 640px)" srcset="${this.product.image.mobile}">
          <source media="(max-width: 1024px)" srcset="${this.product.image.tablet}">
          <img src="${this.product.image.desktop}" 
               alt="${this.product.alt}" 
               class="product-image"
               loading="lazy">
        </picture>
        
        <div class="product-actions">
          <button class="add-to-cart-btn ${isInCart ? 'hidden' : ''}" 
                  data-product-id="${this.product.id}"
                  aria-label="Add ${this.product.name} to cart">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M6 16C6 17.1 6.9 18 8 18C9.1 18 10 17.1 10 16C10 14.9 9.1 14 8 14C6.9 14 6 14.9 6 16ZM14 16C14 17.1 14.9 18 16 18C17.1 18 18 17.1 18 16C18 14.9 17.1 14 16 14C14.9 14 14 14.9 14 16ZM6.8 12H17.1C17.5 12 17.9 11.7 18 11.3L19.9 4.3C20 3.9 19.7 3.5 19.3 3.5H5.2L4.3 1H1V3H3L6.6 10.6L5.2 13.1C4.5 14.3 5.4 16 6.8 16H18V14H6.8L8 12Z" fill="currentColor"/>
            </svg>
            <span>Add to Cart</span>
          </button>

          <div class="quantity-control ${isInCart ? 'visible' : ''}" 
               data-product-id="${this.product.id}">
            <button class="quantity-btn decrease" 
                    aria-label="Decrease quantity of ${this.product.name}">
              <svg width="10" height="2" viewBox="0 0 10 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 1H10" stroke="currentColor" stroke-width="2"/>
              </svg>
            </button>
            <span class="quantity-value" aria-live="polite" aria-atomic="true">${this.quantity}</span>
            <button class="quantity-btn increase" 
                    aria-label="Increase quantity of ${this.product.name}">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 0V10M0 5H10" stroke="currentColor" stroke-width="2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="product-info">
        <p class="product-category">${this.product.category}</p>
        <h3 class="product-name">${this.product.name}</h3>
        <p class="product-price">$${this.product.price.toFixed(2)}</p>
      </div>
    `;

    this.attachEventListeners(card);
    return card;
  }

  attachEventListeners(card) {
    const addBtn = card.querySelector('.add-to-cart-btn');
    const quantityControl = card.querySelector('.quantity-control');
    const decreaseBtn = card.querySelector('.quantity-btn.decrease');
    const increaseBtn = card.querySelector('.quantity-btn.increase');
    const quantityValue = card.querySelector('.quantity-value');

    addBtn.addEventListener('click', () => {
      this.cart.addItem(this.product.id, this.quantity);
      addBtn.classList.add('hidden');
      quantityControl.classList.add('visible');
      
      // Announce to screen readers
      this.announceToScreenReader(`${this.product.name} added to cart`);
    });

    decreaseBtn.addEventListener('click', () => {
      if (this.quantity > 1) {
        this.quantity--;
        quantityValue.textContent = this.quantity;
        this.cart.updateQuantity(this.product.id, this.quantity);
      } else {
        this.cart.removeItem(this.product.id);
        addBtn.classList.remove('hidden');
        quantityControl.classList.remove('visible');
        this.quantity = 1;
        quantityValue.textContent = this.quantity;
        this.announceToScreenReader(`${this.product.name} removed from cart`);
      }
    });

    increaseBtn.addEventListener('click', () => {
      this.quantity++;
      quantityValue.textContent = this.quantity;
      this.cart.updateQuantity(this.product.id, this.quantity);
    });
  }

  announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
  }
}

class CartUI {
  constructor(cart) {
    this.cart = cart;
    this.elements = {
      cartCount: document.getElementById('cartCount'),
      cartEmpty: document.getElementById('cartEmpty'),
      cartItems: document.getElementById('cartItems'),
      cartFooter: document.getElementById('cartFooter'),
      totalAmount: document.getElementById('totalAmount'),
      checkoutBtn: document.getElementById('checkoutBtn'),
      modalOverlay: document.getElementById('modalOverlay'),
      modalItems: document.getElementById('modalItems'),
      newOrderBtn: document.getElementById('newOrderBtn')
    };

    this.setupEventListeners();
  }

  setupEventListeners() {
    this.elements.checkoutBtn.addEventListener('click', () => this.showOrderConfirmation());
    this.elements.newOrderBtn.addEventListener('click', () => this.startNewOrder());
    this.elements.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.elements.modalOverlay) {
        this.closeModal();
      }
    });

    // Keyboard accessibility for modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.elements.modalOverlay.hasAttribute('aria-hidden')) {
        this.closeModal();
      }
    });
  }

  update(items) {
    const totalItems = this.cart.getTotalItems();
    const total = this.cart.getTotal();

    // Update cart count
    this.elements.cartCount.textContent = `(${totalItems})`;

    // Toggle empty state
    if (items.length === 0) {
      this.elements.cartEmpty.classList.remove('hidden');
      this.elements.cartFooter.classList.remove('visible');
      this.elements.cartItems.innerHTML = '';
      return;
    }

    this.elements.cartEmpty.classList.add('hidden');
    this.elements.cartFooter.classList.add('visible');

    // Render cart items
    this.elements.cartItems.innerHTML = items.map(item => `
      <div class="cart-item" data-product-id="${item.productId}">
        <div class="cart-item-details">
          <h3 class="cart-item-name">${item.name}</h3>
          <div class="cart-item-pricing">
            <span class="cart-item-quantity">${item.quantity}x</span>
            <span class="cart-item-price">@ $${item.price.toFixed(2)}</span>
            <span class="cart-item-total">$${(item.quantity * item.price).toFixed(2)}</span>
          </div>
        </div>
        <button class="remove-item-btn" 
                data-product-id="${item.productId}"
                aria-label="Remove ${item.name} from cart">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    `).join('');

    // Update total
    this.elements.totalAmount.textContent = `$${total.toFixed(2)}`;

    // Attach remove button listeners
    this.elements.cartItems.querySelectorAll('.remove-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const productId = parseInt(btn.dataset.productId);
        this.cart.removeItem(productId);
      });
    });
  }

  showOrderConfirmation() {
    const items = this.cart.items;
    const total = this.cart.getTotal();

    this.elements.modalItems.innerHTML = `
      <div class="modal-summary">
        ${items.map(item => {
          const product = PRODUCTS.find(p => p.id === item.productId);
          return `
            <div class="modal-item">
              <img src="${product.image.thumbnail || product.image.mobile}" 
                   alt="${product.alt}" 
                   class="modal-item-image">
              <div class="modal-item-details">
                <h3 class="modal-item-name">${item.name}</h3>
                <div class="modal-item-pricing">
                  <span class="modal-item-quantity">${item.quantity}x</span>
                  <span class="modal-item-price">@ $${item.price.toFixed(2)}</span>
                </div>
              </div>
              <span class="modal-item-total">$${(item.quantity * item.price).toFixed(2)}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="modal-total">
        <span class="modal-total-label">Order Total</span>
        <span class="modal-total-amount">$${total.toFixed(2)}</span>
      </div>
    `;

    this.elements.modalOverlay.removeAttribute('aria-hidden');
    this.elements.modalOverlay.classList.add('visible');
    
    // Focus trap
    const focusableElements = this.elements.modalOverlay.querySelectorAll('button');
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.elements.modalOverlay.setAttribute('aria-hidden', 'true');
    this.elements.modalOverlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  startNewOrder() {
    this.cart.clear();
    this.closeModal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Application Initialization
document.addEventListener('DOMContentLoaded', () => {
  const cart = new ShoppingCart();
  const cartUI = new CartUI(cart);
  const productsGrid = document.getElementById('productsGrid');

  // Subscribe to cart updates
  cart.subscribe((items) => cartUI.update(items));

  // Render products
  PRODUCTS.forEach(product => {
    const productCard = new ProductCard(product, cart);
    productsGrid.appendChild(productCard.render());
  });

  // Initial cart render
  cartUI.update(cart.items);

  // Performance: Lazy load images
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  console.log('🛒 E-Commerce application initialized successfully');
});
