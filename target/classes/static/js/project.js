const state = {
  products: [],
  cart: JSON.parse(localStorage.getItem('rm_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('rm_wishlist')) || [],
  user: JSON.parse(localStorage.getItem('rm_user')) || null,
  orders: JSON.parse(localStorage.getItem('rm_orders')) || [],
  activePromo: localStorage.getItem('rm_promo') || null,
  currentPromoDiscount: parseFloat(localStorage.getItem('rm_promo_val')) || 0
};
const CATEGORIES = [
  { id: 'all', name: 'All Products', icon: '🛍️' },
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'fashion', name: 'Fashion', icon: '👗' },
  { id: 'furniture', name: 'Furniture', icon: '🛋️' },
  { id: 'appliances', name: 'Appliances', icon: '🍳' },
  { id: 'grocery', name: 'Grocery', icon: '🛒' },
  { id: 'beauty', name: 'Beauty', icon: '💄' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'toys', name: 'Toys', icon: '🧸' },
  { id: 'travel', name: 'Travel', icon: '✈️' }
];
// Product specifications mapping (for detail views)
const PRODUCT_SPECS = {
  electronics: { "Warranty": "1 Year Manufacturer", "Origin": "India", "Model Year": "2025", "Connectivity": "Bluetooth, Wi-Fi" },
  fashion: { "Material": "Premium Breathable Blend", "Fit": "Regular / Fit to Size", "Wash": "Machine Washable", "Gender": "Unisex" },
  furniture: { "Material": "Teak Wood & Fabric", "Assembly": "Carpenter Provided", "Warranty": "3 Year Warranty", "Finish": "Natural Wood" },
  appliances: { "Power": "750W / 220V AC", "Warranty": "2 Year Product", "Star Rating": "5-Star Energy Saved", "Control": "Smart Digital Touch" },
  grocery: { "Type": "Organic / FSSAI Approved", "Expiry": "6 Months from Packing", "Storage": "Cool and Dry Place", "Pack Type": "Bio-degradable" },
  beauty: { "Type": "Dermatologically Tested", "Paraben Free": "Yes", "Cruelty Free": "Yes", "Skin Type": "All Skin Types" },
  sports: { "Material": "Heavy-duty Grade", "Waterproof": "Water-resistant", "Warranty": "6 Months replacement", "Ideal for": "Ages 10 & Above" },
  toys: { "Safety Standard": "EN71 Certified", "Battery Required": "No / Manual Play", "Material": "Non-toxic ABS Plastic", "Age Limit": "3+ Years" },
  travel: { "Waterproof": "Yes", "Lock Type": "TSA Approved", "Material": "Polycarbonate Shell", "Wheels": "360-degree Spinner" }
};
// Mock descriptions base
const MOCK_DESC = {
  electronics: "Top tier performance meeting stunning design. Experience premium engineering, smart connectivity, and lasting battery life.",
  fashion: "Tailored to perfection with soft, durable fabrics. Elevate your everyday style with this versatile piece designed for optimal comfort.",
  furniture: "Handcrafted comfort that compliments your home style. Features heavy-duty framing, sleek profiles, and premium fabric texture.",
  appliances: "Engineered for efficient daily chores. Features smart energy-saving modes, elegant layouts, and quick-action digital controls.",
  grocery: "100% organic, handpicked directly from the fields. Processed under strict sanitary measures to ensure maximum health and purity.",
  beauty: "Nourishing formula that revitalizes and glows. Crafted with natural botanicals, free of harmful synthetic chemicals and parabens.",
  sports: "High-end athletic equipment designed to boost performance. Resists severe impacts, fits comfortably, and assists in workout tracking.",
  toys: "Fosters creativity, visual tracking, and cognitive learning in young minds. Crafted with child-safe, rounded-edge materials.",
  travel: "Lightweight, ultra-durable luggage designed for the global traveler. Secure locking systems, glide-wheels, and scratch-resistant panels."
};
// ═══════════════════════════════════════════════
// DATABASE GENERATOR (35+ Products per Category)
// ═══════════════════════════════════════════════
function generateDatabase() {
  const products = [];
  let globalId = 1;
  // Handcrafted premium hero products
  const heroProducts = [
    // Electronics
    { name: 'iPhone 15 Pro Max 256GB', price: 139999, old: 159999, rating: 4.8, count: '3.4K', cat: 'electronics', icon: '📱', new: true },
    { name: 'Samsung Galaxy S24 Ultra', price: 124999, old: 144999, rating: 4.7, count: '2.1K', cat: 'electronics', icon: '📱', new: true },
    { name: 'MacBook Pro M3 Max 16"', price: 249900, old: 279900, rating: 4.9, count: '912', cat: 'electronics', icon: '💻', new: true },
    { name: 'Sony WH-1000XM5 ANC Headset', price: 26990, old: 34990, rating: 4.6, count: '5.1K', cat: 'electronics', icon: '🎧', new: false },

    // Fashion
    { name: 'Nike Air Max 270 Sneakers', price: 9995, old: 14995, rating: 4.5, count: '8.4K', cat: 'fashion', icon: '👟', new: true },
    { name: 'Zara Denim Overcoat Blue', price: 3999, old: 5999, rating: 4.3, count: '1.2K', cat: 'fashion', icon: '🧥', new: false },
    { name: 'Casio G-Shock Sport Watch', price: 7999, old: 9999, rating: 4.7, count: '4.8K', cat: 'fashion', icon: '⌚', new: false },

    // Furniture
    { name: 'Urban Ladder 3-Seater Sofa', price: 34999, old: 49999, rating: 4.5, count: '1.1K', cat: 'furniture', icon: '🛋️', new: false },
    { name: 'Ergonomic Office Chair Mesh', price: 8999, old: 14999, rating: 4.4, count: '3.7K', cat: 'furniture', icon: '🪑', new: true },

    // Appliances
    { name: 'LG Front Load Smart Washer 8kg', price: 32990, old: 42990, rating: 4.6, count: '2.8K', cat: 'appliances', icon: '🫧', new: false },
    { name: 'Dyson V11 Absolute Vacuum Cleaner', price: 49900, old: 59900, rating: 4.7, count: '674', cat: 'appliances', icon: '🧹', new: true },

    // Grocery
    { name: 'Organic Cold Pressed Mustard Oil 1L', price: 240, old: 299, rating: 4.4, count: '12K', cat: 'grocery', icon: '🧴', new: false },
    { name: 'Premium Basmati Rice Aromatic 5kg', price: 699, old: 850, rating: 4.6, count: '9.4K', cat: 'grocery', icon: '🌾', new: false },

    // Beauty
    { name: 'L\'Oreal Paris Revitalift Serum', price: 899, old: 1299, rating: 4.3, count: '16K', cat: 'beauty', icon: '🧴', new: false },
    { name: 'Matte Liquid Lipstick Velvet Red', price: 499, old: 799, rating: 4.2, count: '5.2K', cat: 'beauty', icon: '💄', new: true },

    // Sports
    { name: 'Decathlon Gym Kettlebell 16kg', price: 2199, old: 2999, rating: 4.6, count: '1.9K', cat: 'sports', icon: '🏋️', new: false },
    { name: 'Spalding Official NBA Basketball', price: 1899, old: 2499, rating: 4.5, count: '3.1K', cat: 'sports', icon: '🏀', new: false },

    // Toys
    { name: 'LEGO Creator 3-in-1 Space Shuttle', price: 2499, old: 3499, rating: 4.8, count: '875', cat: 'toys', icon: '🧸', new: true },
    { name: 'Hot Wheels Premium Racing Set', price: 1299, old: 1999, rating: 4.5, count: '6.4K', cat: 'toys', icon: '🏎️', new: false },

    // Travel
    { name: 'Safari Hard Shell Trolley Suitcase Lg', price: 4999, old: 9999, rating: 4.4, count: '7.8K', cat: 'travel', icon: '🧳', new: false },
    { name: 'Quechua Camping Tent 3-Person', price: 3499, old: 4999, rating: 4.5, count: '2.1K', cat: 'travel', icon: '🏕️', new: true }
  ];
  // Insert hero products
  heroProducts.forEach(item => {
    products.push({
      id: globalId++,
      ...item
    });
  });
  // Procedurally generate remaining items to hit 36 per category (total 324 products)
  const categoryGenerators = {
    electronics: {
      icons: ['📱', '📺', '🎧', '💻', '📷', '🔊', '⌚', '🎮', '🔋', '🔌'],
      brand: ['Dell', 'HP', 'Lenovo', 'Asus', 'Xiaomi', 'Realme', 'Sony', 'Boat', 'JBL', 'OnePlus', 'Logitech', 'Anker'],
      nouns: ['Gaming Monitor', 'Wireless Mouse', 'Mechanical Keyboard', 'Power Bank 20000mAh', 'Bluetooth Speaker', 'HD Webcam', '4K Smart TV', 'Dual Band Router', 'USB-C Fast Charger', 'SSD External 1TB', 'Action Camera', 'Earbuds TWS Pro', 'Smart Fitness Watch']
    },
    fashion: {
      icons: ['👕', '👖', '👗', '🧥', '👚', '👔', '👟', '👞', '👠', '👜', '🎒', '🕶️', '🧳'],
      brand: ['Puma', 'Adidas', 'Reebok', 'Levis', 'Wrangler', 'Allen Solly', 'Biba', 'Bata', 'Fossil', 'Ray-Ban', 'Tommy Hilfiger'],
      nouns: ['Slim Fit Chinos', 'Cotton Crewneck Tee', 'Running Joggers', 'Sports Track Jacket', 'Premium Leather Belt', 'Polarized Sunglasses', 'Aviator Specs', 'Crossbody Tote Bag', 'Canvas Casual Shoes', 'Formal Leather Oxfords', 'Printed Summer Saree', 'Traditional Kurta Set']
    },
    furniture: {
      icons: ['🛋️', '🛏️', '🪑', '🗄️', '📚', '💡', '🖼️'],
      brand: ['Godrej Interio', 'Sleepwell', 'Wakefit', 'Home Centre', 'IKEA', 'Durian', 'Pepperfry'],
      nouns: ['Orthopedic Queen Bed', 'Accent Armchair', '5-Tier Bookshelf', 'Coffee Table Glass Top', 'Dining Set 4-Seater', 'Wall Hanging Mirror', 'LED Desk Study Lamp', 'Bamboo Laundry Basket', 'Metal Shoe Storage Rack', 'Wooden Bedside Drawer', 'Corner L-Shape Sofa Set']
    },
    appliances: {
      icons: ['🍳', '🫧', '🧊', '❄️', '🧹', '🔌'],
      brand: ['Philips', 'Bajaj', 'Prestige', 'Usha', 'Samsung', 'LG', 'Whirlpool', 'Morphy Richards', 'Havells'],
      nouns: ['Convection Microwave 23L', 'Steam Iron 2000W', 'Digital Induction Cooktop', 'Food Processor & Mixer', 'Electric Kettle 1.8L', 'Air Purifier HEPA Filter', '1.5 Ton Split Inverter AC', 'Double Door Refrigerator', 'Juicer Blender Extractor']
    },
    grocery: {
      icons: ['🌾', '🧴', '🥫', '🍫', '🍵', '🍎', '🥕', '🧂'],
      brand: ['Tata', 'Catch', 'Fortune', 'Aashirvaad', 'Nestle', 'Dabur', 'Saffola', 'Britannia', 'Cadbury'],
      nouns: ['Whole Wheat Atta 10kg', 'Pure Cow Ghee 1L', 'Refined Sunflower Oil 5L', 'Organic Green Tea Pack', 'Premium Almonds Dry Fruit', 'Rich Cocoa Milk Chocolate', 'Natural Forest Honey 500g', 'Iodized Table Salt 1kg', 'Mixed Fruit Jam Jar']
    },
    beauty: {
      icons: ['💄', '🧴', '💅', '🧼', '💈'],
      brand: ['Nivea', 'Dove', 'Neutrogena', 'Mamaearth', 'Maybelline', 'The Body Shop', 'Lakme', 'Biotique'],
      nouns: ['Sunscreen SPF 50 Gel', 'Hydrating Face Wash', 'Vitamin C Daily Serum', 'Moisturizing Body Lotion', 'Matte Nail Polish Pack', 'Exfoliating Scrub Apricot', 'Tea Tree Acne Gel', 'Conditioning Hair Mask', 'Waterproof Eye Mascara']
    },
    sports: {
      icons: ['⚽', '🏀', '🏏', '🏋️', '🚴', '🛹', '🏸'],
      brand: ['Yonex', 'Nivia', 'Cosco', 'Quechua', 'MuscleBlaze', 'Speedo', 'USI', 'Fitkit'],
      nouns: ['Carbon Fiber Badminton Racket', 'Premium Latex Yoga Mat', 'Dumbbells Set 10kg', 'Pro Swimming Goggles', 'Heavy Gym Resistance Bands', 'Whey Protein Isolate 1kg', 'Graphite Tennis Racket', 'Adjustable Speed Jump Rope', 'Hydration Flask Insulated']
    },
    toys: {
      icons: ['🧸', '🏎️', '🎮', '🎨', '🧩', '🛹'],
      brand: ['Funskool', 'Fisher-Price', 'Barbie', 'Monopoly', 'NERF', 'LEGO', 'Claymation'],
      nouns: ['DIY Chemistry Lab Kit', 'Magnetic Building Blocks', 'Interactive Plush Puppy', 'Classic Monopoly Board Game', 'Dual Blaster Dart Gun', 'Educational Wooden Abacus', 'Remote Control Racing Car', 'Watercolor Paint Set', 'Multi-shape Jigsaw Puzzle']
    },
    travel: {
      icons: ['✈️', '🧳', '🏕️', '🎒', '🗺️'],
      brand: ['American Tourister', 'Skybags', 'VIP', 'Wildcraft', 'Safari', 'Quechua'],
      nouns: ['Waterproof Trekking Backpack', 'Canvas Waist Pouch', 'Compact Memory Foam Pillow', 'Universal Travel Adapter', 'Anti-theft Daypack', 'Foldable Hanging Toiletry Bag', 'Underseat Cabin Duffle Bag', 'Premium Eye Sleep Mask', 'Hard Case Toiletries Kit']
    }
  };
  // Generate for each category
  CATEGORIES.forEach(cat => {
    if (cat.id === 'all') return;

    // Find how many handcrafted products exist for this category
    const existingCount = products.filter(p => p.cat === cat.id).length;
    const target = 36; // 36 products per category
    const generator = categoryGenerators[cat.id];
    for (let i = existingCount; i < target; i++) {
      // Pick random parameters
      const brand = generator.brand[Math.floor(Math.random() * generator.brand.length)];
      const noun = generator.nouns[Math.floor(Math.random() * generator.nouns.length)];
      const icon = generator.icons[Math.floor(Math.random() * generator.icons.length)];

      const name = `${brand} ${noun} ${i + 10}`;

      // Pricing rules based on category
      let price = 0;
      if (cat.id === 'electronics') price = Math.floor(Math.random() * 80 + 3) * 1000 + 499;
      else if (cat.id === 'fashion') price = Math.floor(Math.random() * 30 + 3) * 150 + 99;
      else if (cat.id === 'furniture') price = Math.floor(Math.random() * 25 + 3) * 800 + 299;
      else if (cat.id === 'appliances') price = Math.floor(Math.random() * 40 + 5) * 400 + 199;
      else if (cat.id === 'grocery') price = Math.floor(Math.random() * 25 + 2) * 20 + 9;
      else if (cat.id === 'beauty') price = Math.floor(Math.random() * 30 + 3) * 40 + 29;
      else if (cat.id === 'sports') price = Math.floor(Math.random() * 30 + 2) * 80 + 49;
      else if (cat.id === 'toys') price = Math.floor(Math.random() * 20 + 2) * 70 + 49;
      else if (cat.id === 'travel') price = Math.floor(Math.random() * 40 + 3) * 120 + 99;
      const discountRate = [0.15, 0.20, 0.30, 0.40, 0.50, 0.60][Math.floor(Math.random() * 6)];
      const oldPrice = Math.floor(price / (1 - discountRate));
      const rating = (Math.random() * 1.5 + 3.5).toFixed(1); // 3.5 to 5.0 rating
      const countNum = Math.floor(Math.random() * 12 + 1);
      const ratingCount = countNum > 5 ? `${countNum}K` : `${countNum * 120}`;
      products.push({
        id: globalId++,
        name: name,
        price: price,
        old: oldPrice,
        rating: parseFloat(rating),
        count: ratingCount,
        cat: cat.id,
        icon: icon,
        new: Math.random() > 0.75
      });
    }
  });
  state.products = products;
}
// ══════════════════════════════════════════════
// ROUTER (LIGHTWEIGHT MULTI-PAGE CONTROLLER)
// ══════════════════════════════════════════════
const router = {
  routes: {
    'home': () => renderHomeView(),
    'category': (catId) => renderCategoryView(catId),
    'orders': () => renderOrdersView()
  },

  init() {
    window.addEventListener('hashchange', () => this.handleHashChange());
    // Trigger on first load
    this.handleHashChange();
  },
  go(hash) {
    window.location.hash = hash;
  },
  handleHashChange() {
    const rawHash = window.location.hash || '#home';
    const cleanHash = rawHash.replace('#', '');
    const segments = cleanHash.split('/');
    const pageRoute = segments[0];
    const param = segments[1];
    // Reset modals or drawer states
    document.querySelectorAll('.modal-backdrop').forEach(el => el.classList.remove('open'));

    // Hide all pages
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    // Highlight nav link category items
    document.querySelectorAll('.cat-item').forEach(item => item.classList.remove('active'));
    // Route runner
    if (this.routes[pageRoute]) {
      this.routes[pageRoute](param);
    } else {
      // Fallback
      renderHomeView();
    }

    // Scroll window back to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Refresh icons
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }
};
// ═══════════════════════════════════════════════
// VIEW CONTROLLERS
// ═══════════════════════════════════════════════
function renderHomeView() {
  const homePage = document.getElementById('homePage');
  homePage.classList.add('active');

  // Mark Home in category bar
  const activeItem = document.getElementById('cat-all');
  if (activeItem) activeItem.classList.add('active');
  // Render Top Picks (12 products)
  const homeGrid = document.getElementById('homeProductGrid');
  homeGrid.innerHTML = '';

  // Pick random products
  const topPicks = state.products.filter(p => p.rating >= 4.4).slice(0, 12);
  topPicks.forEach(prod => {
    homeGrid.appendChild(createProductCard(prod));
  });
  // Render Deals section (10 products)
  const dealsContainer = document.getElementById('dealsContainer');
  dealsContainer.innerHTML = '';
  const dealProducts = state.products.filter(p => (1 - (p.price/p.old)) >= 0.35).slice(0, 12);

  dealProducts.forEach(prod => {
    const discountPercent = Math.round((1 - (prod.price / prod.old)) * 100);
    const dealCard = document.createElement('div');
    dealCard.className = 'deal-card';
    dealCard.onclick = () => productDetails.openModal(prod.id);
    dealCard.innerHTML = `
      <div class="deal-img-circle">${prod.icon}</div>
      <div class="deal-name">${prod.name.split(' ').slice(0, 2).join(' ')}</div>
      <div class="deal-off">Up to ${discountPercent}% off</div>
    `;
    dealsContainer.appendChild(dealCard);
  });
}
function renderCategoryView(catId = 'all') {
  const categoryPage = document.getElementById('categoryPage');
  categoryPage.classList.add('active');

  // Set category bar highlight
  const activeItem = document.getElementById(`cat-${catId}`);
  if (activeItem) activeItem.classList.add('active');
  // Set breadcrumb and titles
  const catData = CATEGORIES.find(c => c.id === catId) || CATEGORIES[0];
  document.getElementById('catPageBreadcrumb').textContent = catData.name;
  document.getElementById('catPageTitle').textContent = catData.name;
  document.getElementById('catPageSubtitle').textContent = `Explore our collection of ${catData.name.toLowerCase()} at unbeatable prices.`;
  // Init page filters state
  categoryController.currentCategory = catId;
  categoryController.applyFilters(true); // reset fields
}
function renderOrdersView() {
  const ordersPage = document.getElementById('ordersPage');
  ordersPage.classList.add('active');

  const container = document.getElementById('ordersListContainer');
  container.innerHTML = '';
  if (state.orders.length === 0) {
    container.innerHTML = `
      <div class="empty-orders-state">
        <i data-lucide="package-open"></i>
        <h2>No orders found</h2>
        <p>You haven't placed any orders yet. Explore our top categories and start shopping!</p>
        <button onclick="router.go('#home')">Shop Daily Deals</button>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }
  // Render orders (reversed to show latest first)
  [...state.orders].reverse().forEach(order => {
    const orderCard = document.createElement('div');
    orderCard.className = 'order-group-card';

    // Status formatting
    let statusClass = 'status-placed';
    let statusLabel = 'Order Placed';
    if (order.status === 'shipped') {
      statusClass = 'status-shipped';
      statusLabel = 'Shipped (In Transit)';
    } else if (order.status === 'delivered') {
      statusClass = 'status-delivered';
      statusLabel = 'Delivered';
    }
    const itemRows = order.items.map(item => `
      <div class="order-item-row">
        <div class="oi-img-box">${item.product.icon}</div>
        <div class="oi-details">
          <div class="oi-name">${item.product.name}</div>
          <div class="oi-qty">Qty: ${item.quantity} | Price: ₹${item.product.price.toLocaleString('en-IN')}</div>
        </div>
        <div class="oi-status-box ${statusClass}">
          <div class="oi-status-dot"></div>
          <span>${statusLabel}</span>
        </div>
        <button class="oi-action-btn" onclick="app.showToast('💬 Support ticket generated for Order ${order.id}. Representative will reach out.', 'info')">Get Help</button>
      </div>
    `).join('');
    orderCard.innerHTML = `
      <div class="order-group-header">
        <div class="og-meta-box">
          <div class="og-meta-item">
            <span>Order Placed</span>
            <span>${order.date}</span>
          </div>
          <div class="og-meta-item">
            <span>Total Value</span>
            <span>₹${order.total.toLocaleString('en-IN')}</span>
          </div>
          <div class="og-meta-item">
            <span>Ship To</span>
            <span>${order.shipping.name}</span>
          </div>
        </div>
        <div class="og-id-box">
          <span>Order ID: RM-${order.id}</span>
        </div>
      </div>
      <div class="order-items-list">
        ${itemRows}
      </div>
    `;
    container.appendChild(orderCard);
  });

  if (typeof lucide !== 'undefined') lucide.createIcons();
}
// ═══════════════════════════════════════════════
// COMPONENT RENDERERS
// ═══════════════════════════════════════════════
// Render top scrolling category bar
function renderCategoryBar() {
  const container = document.getElementById('categoryBarContainer');
  container.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const item = document.createElement('div');
    item.className = 'cat-item';
    item.id = `cat-${cat.id}`;
    item.onclick = () => {
      if (cat.id === 'all' || cat.id === 'home') {
        router.go('#home');
      } else {
        router.go(`#category/${cat.id}`);
      }
    };
    item.innerHTML = `
      <span class="cat-icon-wrap">${cat.icon}</span>
      <span>${cat.name === 'All Products' ? 'Home' : cat.name}</span>
    `;
    container.appendChild(item);
  });
}
// Helper to create product card element
function createProductCard(prod) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.onclick = () => productDetails.openModal(prod.id);

  const discountPercent = Math.round((1 - (prod.price / prod.old)) * 100);
  const isWish = wishlist.has(prod.id);
  const badgeHTML = prod.new ? `<span class="badge-new">New</span>` : '';

  card.innerHTML = `
    ${badgeHTML}
    <button class="wish-btn ${isWish ? 'active' : ''}" onclick="wishlist.toggle(event, ${prod.id})" aria-label="Toggle Wishlist">
      <i data-lucide="heart"></i>
    </button>
    <div class="prod-img-placeholder">
      <span>${prod.icon}</span>
    </div>
    <h3 class="prod-name">${prod.name}</h3>
    <div class="prod-rating">
      <div class="rating-badge">
        <span>${prod.rating}</span>
        <i data-lucide="star"></i>
      </div>
      <span class="rating-count">(${prod.count})</span>
    </div>
    <div class="prod-price">
      <span class="price-now">₹${prod.price.toLocaleString('en-IN')}</span>
      <span class="price-old">₹${prod.old.toLocaleString('en-IN')}</span>
      <span class="price-off">${discountPercent}% off</span>
    </div>
    <button class="add-btn" onclick="cart.add(event, ${prod.id})">
      <i data-lucide="shopping-cart"></i> Add to Cart
    </button>
  `;

  return card;
}
// ═══════════════════════════════════════════════
// HOME BANNER CONTROLLER (AUTO SLIDER)
// ═══════════════════════════════════════════════
const homeController = {
  currentSlide: 0,
  totalSlides: 4,
  timer: null,
  init() {
    this.startAutoPlay();
  },
  startAutoPlay() {
    this.stopAutoPlay();
    this.timer = setInterval(() => this.slideNext(), 6000);
  },
  stopAutoPlay() {
    if (this.timer) clearInterval(this.timer);
  },
  slideNext() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateSliderUI();
    this.startAutoPlay();
  },
  slidePrev() {
    this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.updateSliderUI();
    this.startAutoPlay();
  },
  goToSlide(idx) {
    this.currentSlide = idx;
    this.updateSliderUI();
    this.startAutoPlay();
  },
  updateSliderUI() {
    const slides = document.getElementById('bannerSlides');
    if (slides) {
      slides.style.transform = `translateX(-${this.currentSlide * 25}%)`;
    }

    // Update dots
    const dots = document.querySelectorAll('#bannerDots .dot');
    dots.forEach((dot, idx) => {
      if (idx === this.currentSlide) dot.classList.add('active');
      else dot.classList.remove('active');
    });
  }
};
// Countdown deals timer system
function startCountdownTimer() {
  const timerLabel = document.getElementById('countdownTimer');

  // Set initial 5 hrs 42 mins 18 secs countdown
  let totalSecs = 5 * 3600 + 42 * 60 + 18;

  setInterval(() => {
    if (totalSecs <= 0) {
      totalSecs = 6 * 3600; // Reset to 6 hours
    }
    totalSecs--;

    const h = Math.floor(totalSecs / 3600).toString().padStart(2, '0');
    const m = Math.floor((totalSecs % 3600) / 60).toString().padStart(2, '0');
    const s = (totalSecs % 60).toString().padStart(2, '0');

    if (timerLabel) {
      timerLabel.textContent = `${h}:${m}:${s}`;
    }
  }, 1000);
}
// ═══════════════════════════════════════════════
// CATEGORY FILTER CONTROLLER
// ═══════════════════════════════════════════════
const categoryController = {
  currentCategory: 'all',
  clearFilters(forceReload = false) {
    document.getElementById('priceFilter').value = 150000;
    this.updatePriceLabel(150000);

    document.getElementById('rate4Star').checked = false;
    document.getElementById('rate3Star').checked = false;
    document.getElementById('disc30').checked = false;
    document.getElementById('disc50').checked = false;
    document.getElementById('filterNewOnly').checked = false;

    document.getElementById('sortSelect').value = 'relevance';

    if (forceReload) {
      this.applyFilters();
    }
  },
  updatePriceLabel(val) {
    document.getElementById('priceMaxLabel').textContent = `₹${parseInt(val).toLocaleString('en-IN')}`;
    this.applyFilters();
  },
  applyFilters() {
    const priceMax = parseInt(document.getElementById('priceFilter').value);
    const rate4 = document.getElementById('rate4Star').checked;
    const rate3 = document.getElementById('rate3Star').checked;
    const disc30 = document.getElementById('disc30').checked;
    const disc50 = document.getElementById('disc50').checked;
    const newOnly = document.getElementById('filterNewOnly').checked;
    const sort = document.getElementById('sortSelect').value;
    let filtered = state.products;
    // 1. Filter by category
    if (this.currentCategory !== 'all') {
      filtered = filtered.filter(p => p.cat === this.currentCategory);
    }
    // 2. Filter by search input (if route parameter exists, handled generally)
    const searchVal = document.getElementById('searchInput').value.trim().toLowerCase();
    if (searchVal) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(searchVal) || p.cat.toLowerCase().includes(searchVal));
    }
    // 3. Filter by price
    filtered = filtered.filter(p => p.price <= priceMax);
    // 4. Filter by Rating
    if (rate4) {
      filtered = filtered.filter(p => p.rating >= 4.0);
    } else if (rate3) {
      filtered = filtered.filter(p => p.rating >= 3.0);
    }
    // 5. Filter by Discount
    if (disc50) {
      filtered = filtered.filter(p => (1 - (p.price / p.old)) >= 0.50);
    } else if (disc30) {
      filtered = filtered.filter(p => (1 - (p.price / p.old)) >= 0.30);
    }
    // 6. Filter by tags
    if (newOnly) {
      filtered = filtered.filter(p => p.new === true);
    }
    // 7. Sort products
    if (sort === 'low-to-high') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'high-to-low') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'discount') {
      filtered.sort((a, b) => (1 - (b.price / b.old)) - (1 - (a.price / a.old)));
    }
    // Render elements
    const catGrid = document.getElementById('catGrid');
    const emptyState = document.getElementById('emptyProductsState');
    const countLabel = document.getElementById('resultCount');

    catGrid.innerHTML = '';
    countLabel.textContent = `Showing ${filtered.length} products`;
    if (filtered.length === 0) {
      emptyState.style.display = 'block';
      catGrid.style.display = 'none';
    } else {
      emptyState.style.display = 'none';
      catGrid.style.display = 'grid';
      filtered.forEach(prod => {
        catGrid.appendChild(createProductCard(prod));
      });
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
};
// ═══════════════════════════════════════════════
// CART SYSTEM
// ═══════════════════════════════════════════════
const cart = {
  toggleSidebar() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.toggle('open');
    overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
    this.updateUI();
  },
  add(e, id) {
    if (e) e.stopPropagation();
    const product = state.products.find(p => p.id === id);
    if (!product) return;
    const existing = state.cart.find(item => item.product.id === id);
    if (existing) {
      existing.quantity++;
    } else {
      state.cart.push({ product, quantity: 1 });
    }
    this.saveState();
    this.updateUI();
    app.showToast(`🛍️ ${product.name.substring(0, 18)}... added to cart!`, 'success');
  },
  remove(id) {
    state.cart = state.cart.filter(item => item.product.id !== id);
    this.saveState();
    this.updateUI();
    app.showToast('🗑️ Item removed from cart.', 'warning');
  },
  updateQty(id, delta) {
    const item = state.cart.find(item => item.product.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      this.remove(id);
    } else {
      this.saveState();
      this.updateUI();
    }
  },
  applyPromoCode() {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    const alertBox = document.getElementById('promoDiscountAlert');

    if (code === 'WELCOME10') {
      state.activePromo = 'WELCOME10';
      state.currentPromoDiscount = 0.10; // 10% Off
      alertBox.textContent = '🎉 Coupon WELCOME10 applied! 10% discount off subtotal.';
      alertBox.style.display = 'block';

      localStorage.setItem('rm_promo', 'WELCOME10');
      localStorage.setItem('rm_promo_val', '0.10');
      app.showToast('🎫 Promo code applied successfully!', 'success');
    } else {
      app.showToast('❌ Invalid coupon code.', 'error');
    }

    this.updateUI();
  },
  saveState() {
    localStorage.setItem('rm_cart', JSON.stringify(state.cart));
  },
  updateUI() {
    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');
    const countBadge = document.getElementById('cartCount');
    const itemCountLabel = document.getElementById('cartItemCount');
    container.innerHTML = '';

    let totalItems = 0;
    let subtotal = 0;
    state.cart.forEach(item => {
      totalItems += item.quantity;
      subtotal += item.product.price * item.quantity;
    });
    countBadge.textContent = totalItems;
    itemCountLabel.textContent = totalItems;
    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="shopping-cart"></i>
          <h4>Your cart is empty</h4>
          <p>Explore deals and add items to begin!</p>
        </div>
      `;
      footer.style.display = 'none';
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }
    footer.style.display = 'block';
    // Renders list
    state.cart.forEach(item => {
      const card = document.createElement('div');
      card.className = 'cart-item-card';
      card.innerHTML = `
        <div class="ci-img-placeholder">${item.product.icon}</div>
        <div class="ci-details">
          <div class="ci-name">${item.product.name}</div>
          <div class="ci-price">₹${(item.product.price * item.quantity).toLocaleString('en-IN')}</div>
          <div class="ci-qty-bar">
            <button class="qty-btn" onclick="cart.updateQty(${item.product.id}, -1)">-</button>
            <span class="ci-qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="cart.updateQty(${item.product.id}, 1)">+</button>
          </div>
        </div>
        <button class="ci-remove-btn" onclick="cart.remove(${item.product.id})">
          <i data-lucide="trash-2"></i>
        </button>
      `;
      container.appendChild(card);
    });
    // Summary calculations
    let discountAmount = 0;
    if (state.activePromo) {
      discountAmount = Math.round(subtotal * state.currentPromoDiscount);
      document.getElementById('cartDiscountRow').style.display = 'flex';
      document.getElementById('cartDiscount').textContent = `-₹${discountAmount.toLocaleString('en-IN')}`;

      const alertBox = document.getElementById('promoDiscountAlert');
      alertBox.textContent = `🎉 Coupon ${state.activePromo} applied! 10% discount off subtotal.`;
      alertBox.style.display = 'block';
      document.getElementById('promoInput').value = state.activePromo;
    } else {
      document.getElementById('cartDiscountRow').style.display = 'none';
    }
    // Shipping rules: Free shipping > 499, else 40
    const shipping = (subtotal - discountAmount > 499) ? 0 : 40;
    const finalTotal = subtotal - discountAmount + shipping;
    document.getElementById('cartSubtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    document.getElementById('cartTotal').textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
};
// ═══════════════════════════════════════════════
// WISHLIST SYSTEM
// ═══════════════════════════════════════════════
const wishlist = {
  togglePanel() {
    const sidebar = document.getElementById('wishlistSidebar');
    const overlay = document.getElementById('wishlistOverlay');
    sidebar.classList.toggle('open');
    overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
    this.updateUI();
  },
  has(id) {
    return state.wishlist.includes(id);
  },
  toggle(e, id) {
    if (e) e.stopPropagation();

    const idx = state.wishlist.indexOf(id);
    const prod = state.products.find(p => p.id === id);

    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      app.showToast('💔 Removed from Wishlist.', 'warning');
    } else {
      state.wishlist.push(id);
      app.showToast(`💖 Added ${prod.name.substring(0, 15)}... to Wishlist!`, 'success');
    }
    this.saveState();
    this.updateUI();

    // Toggle active state in card button if rendering
    const cardBtns = document.querySelectorAll(`.product-card[onclick*="openModal(${id})"] .wish-btn, .cat-product-card[onclick*="openModal(${id})"] .wish-btn`);
    cardBtns.forEach(btn => btn.classList.toggle('active'));
  },
  saveState() {
    localStorage.setItem('rm_wishlist', JSON.stringify(state.wishlist));
  },
  updateUI() {
    const container = document.getElementById('wishlistItemsContainer');
    const countBadges = [document.getElementById('wishlistCount'), document.getElementById('wishlistCountLabel')];

    countBadges.forEach(badge => {
      if (badge) badge.textContent = state.wishlist.length;
    });
    container.innerHTML = '';
    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="wishlist-empty">
          <i data-lucide="heart"></i>
          <h4>Your wishlist is empty</h4>
          <p>Tap heart on products to save them here.</p>
        </div>
      `;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }
    state.wishlist.forEach(id => {
      const prod = state.products.find(p => p.id === id);
      if (!prod) return;
      const card = document.createElement('div');
      card.className = 'wishlist-item-card';
      card.innerHTML = `
        <div class="wi-img-placeholder">${prod.icon}</div>
        <div class="wi-details">
          <div class="wi-name">${prod.name}</div>
          <div class="wi-price">₹${prod.price.toLocaleString('en-IN')}</div>
          <button class="wi-add-to-cart" onclick="cart.add(null, ${prod.id})">Move to Cart</button>
        </div>
        <button class="wi-remove-btn" onclick="wishlist.toggle(null, ${prod.id})">
          <i data-lucide="heart-off"></i>
        </button>
      `;
      container.appendChild(card);
    });
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
};
// ═══════════════════════════════════════════════
// PRODUCT QUICK VIEW MODAL
// ═══════════════════════════════════════════════
const productDetails = {
  currentProductId: null,
  openModal(id) {
    const prod = state.products.find(p => p.id === id);
    if (!prod) return;
    this.currentProductId = id;

    document.getElementById('pmName').textContent = prod.name;
    document.getElementById('pmCategory').textContent = prod.cat;
    document.getElementById('pmImageIcon').textContent = prod.icon;
    document.getElementById('pmThumb1').textContent = prod.icon;
    document.getElementById('pmRating').textContent = prod.rating;
    document.getElementById('pmRatingCount').textContent = `(${prod.count} Ratings & Reviews)`;
    document.getElementById('pmPriceNow').textContent = `₹${prod.price.toLocaleString('en-IN')}`;
    document.getElementById('pmPriceOld').textContent = `₹${prod.old.toLocaleString('en-IN')}`;

    const disc = Math.round((1 - (prod.price / prod.old)) * 100);
    document.getElementById('pmPriceOff').textContent = `${disc}% off`;

    document.getElementById('pmNewBadge').style.display = prod.new ? 'inline-block' : 'none';

    // Description text set
    const desc = MOCK_DESC[prod.cat] || MOCK_DESC.electronics;
    document.getElementById('pmDescription').textContent = `${prod.name} is built to deliver. ${desc} Engineered premium components guarantee top performance.`;
    // Render Specs
    const specsTable = document.getElementById('pmSpecsTable');
    specsTable.innerHTML = '';
    const specs = PRODUCT_SPECS[prod.cat] || PRODUCT_SPECS.electronics;
    for (let key in specs) {
      specsTable.innerHTML += `<tr><td>${key}</td><td>${specs[key]}</td></tr>`;
    }
    // Render Reviews
    const reviewsList = document.getElementById('pmReviewsList');
    reviewsList.innerHTML = `
      <div class="review-item">
        <div class="rev-header">
          <span class="rev-user">Aarav K.</span>
          <span class="rev-stars">★★★★★</span>
        </div>
        <p class="rev-comment">Absolutely brilliant! Totally worth the price. The delivery was fast too.</p>
      </div>
      <div class="review-item">
        <div class="rev-header">
          <span class="rev-user">Priya S.</span>
          <span class="rev-stars">★★★★☆</span>
        </div>
        <p class="rev-comment">Good build quality. Exactly as described. Highly recommended product.</p>
      </div>
    `;
    // Action button checks
    const wishBtn = document.getElementById('pmWishBtn');
    if (wishlist.has(id)) {
      wishBtn.innerHTML = '<i data-lucide="heart"></i> Wishlisted';
      wishBtn.style.color = 'var(--danger)';
    } else {
      wishBtn.innerHTML = '<i data-lucide="heart"></i> Wishlist';
      wishBtn.style.color = '';
    }
    // Reset tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.tab-btn[onclick*="descTab"]').classList.add('active');
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.getElementById('descTab').classList.add('active');
    document.getElementById('productModal').classList.add('open');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  },
  closeModal(e) {
    if (!e || e.target.id === 'productModal') {
      document.getElementById('productModal').classList.remove('open');
    }
  },
  setThumbActive(thumb) {
    document.querySelectorAll('.gallery-thumbs .thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');

    // Change main display to thumbnail icon
    document.getElementById('pmImageIcon').textContent = thumb.textContent;
  },
  switchTab(btn, tabId) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
  },
  addToCartFromModal() {
    cart.add(null, this.currentProductId);
  },
  toggleWishlistFromModal() {
    wishlist.toggle(null, this.currentProductId);
    const wishBtn = document.getElementById('pmWishBtn');
    if (wishlist.has(this.currentProductId)) {
      wishBtn.innerHTML = '<i data-lucide="heart"></i> Wishlisted';
      wishBtn.style.color = 'var(--danger)';
    } else {
      wishBtn.innerHTML = '<i data-lucide="heart"></i> Wishlist';
      wishBtn.style.color = '';
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
};
// ═══════════════════════════════════════════════
// AUTHENTICATION MODAL SYSTEM
// ═══════════════════════════════════════════════
const auth = {
  checkoutRedirect: false,
  showModal(checkoutTrigger = false) {
    this.checkoutRedirect = checkoutTrigger;
    document.getElementById('authModal').classList.add('open');

    const guestBox = document.getElementById('guestCheckoutBox');
    guestBox.style.display = checkoutTrigger ? 'block' : 'none';

    this.switchMode('login');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  },
  hideModal() {
    document.getElementById('authModal').classList.remove('open');
  },
  closeModal(e) {
    if (e.target.id === 'authModal') {
      this.hideModal();
    }
  },
  switchMode(mode) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginBtn = document.getElementById('loginTabBtn');
    const signupBtn = document.getElementById('signupTabBtn');
    if (mode === 'login') {
      loginForm.style.display = 'flex';
      signupForm.style.display = 'none';
      loginBtn.classList.add('active');
      signupBtn.classList.remove('active');
    } else {
      loginForm.style.display = 'none';
      signupForm.style.display = 'flex';
      loginBtn.classList.remove('active');
      signupBtn.classList.add('active');
    }
  },
  handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;
    if (!email || !pass) return;
    // Simulation success check
    const name = email.split('@')[0];
    const user = { name: name.charAt(0).toUpperCase() + name.slice(1), email };

    state.user = user;
    localStorage.setItem('rm_user', JSON.stringify(user));

    this.updateUI();
    this.hideModal();
    app.showToast(`👋 Welcome back, ${user.name}!`, 'success');
    if (this.checkoutRedirect) {
      this.checkoutRedirect = false;
      checkout.startFlow();
    }
  },
  handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const pass = document.getElementById('signupPass').value;
    const confirmPass = document.getElementById('signupConfirmPass').value;
    if (pass !== confirmPass) {
      app.showToast('❌ Passwords do not match!', 'error');
      return;
    }
    const user = { name, email };
    state.user = user;
    localStorage.setItem('rm_user', JSON.stringify(user));

    this.updateUI();
    this.hideModal();
    app.showToast(`🎉 Account registered. Welcome, ${user.name}!`, 'success');
    if (this.checkoutRedirect) {
      this.checkoutRedirect = false;
      checkout.startFlow();
    }
  },
  logout() {
    state.user = null;
    localStorage.removeItem('rm_user');
    this.updateUI();
    router.go('#home');
    app.showToast('🔒 Logged out successfully.', 'info');
  },
  updateUI() {
    const container = document.getElementById('authBtnContainer');
    if (!container) return;
    if (state.user) {
      const initial = state.user.name.charAt(0).toUpperCase();
      container.innerHTML = `
        <div class="user-profile-menu">
          <button class="user-profile-btn" onclick="auth.toggleDropdown(event)">
            <div class="user-avatar">${initial}</div>
            <span>${state.user.name}</span>
            <i data-lucide="chevron-down" style="width:14px;height:14px;"></i>
          </button>
          <div class="user-dropdown" id="userDropdown">
            <div class="dropdown-item" onclick="router.go('#orders')"><i data-lucide="package"></i> My Orders</div>
            <div class="dropdown-item" onclick="wishlist.togglePanel()"><i data-lucide="heart"></i> My Wishlist</div>
            <div class="dropdown-item" style="border-top:1px solid #e2e8f0;" onclick="auth.logout()"><i data-lucide="log-out"></i> Sign Out</div>
          </div>
        </div>
      `;

      // Close dropdown click listener
      window.addEventListener('click', (e) => {
        const dd = document.getElementById('userDropdown');
        if (dd && !e.target.closest('.user-profile-menu')) {
          dd.style.display = 'none';
        }
      });
    } else {
      container.innerHTML = `<button class="nav-btn login-btn" onclick="auth.showModal()">Login</button>`;
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  },
  toggleDropdown(e) {
    e.stopPropagation();
    const dd = document.getElementById('userDropdown');
    dd.style.display = dd.style.display === 'block' ? 'none' : 'block';
  }
};
// ═══════════════════════════════════════════════
// CHECKOUT FLOW WIZARD
// ═══════════════════════════════════════════════
const checkout = {
  currentStep: 1,
  shippingAddress: null,
  startFlow() {
    // Check if user is logged in
    if (!state.user) {
      cart.toggleSidebar(); // close cart
      auth.showModal(true); // show login with checkout mode
      return;
    }
    if (state.cart.length === 0) {
      app.showToast('🛒 Cannot checkout with an empty cart!', 'error');
      return;
    }
    // Auto-fill shipping if available in localStorage
    const savedAddress = JSON.parse(localStorage.getItem('rm_saved_address'));
    if (savedAddress) {
      document.getElementById('shipName').value = savedAddress.name;
      document.getElementById('shipPhone').value = savedAddress.phone;
      document.getElementById('shipAddress').value = savedAddress.address;
      document.getElementById('shipCity').value = savedAddress.city;
      document.getElementById('shipState').value = savedAddress.state;
      document.getElementById('shipPincode').value = savedAddress.pincode;
    }
    // Show modal and reset to Step 1
    cart.toggleSidebar(); // Close cart drawer
    document.getElementById('checkoutModal').classList.add('open');
    this.goToStep(1);
  },
  hideFlow() {
    document.getElementById('checkoutModal').classList.remove('open');
  },
  closeModal(e) {
    if (e.target.id === 'checkoutModal') {
      this.hideFlow();
    }
  },
  goToStep(step) {
    this.currentStep = step;

    // UI steps bar adjustment
    const stepIndicators = [
      document.getElementById('step1Indicator'),
      document.getElementById('step2Indicator'),
      document.getElementById('step3Indicator')
    ];

    const lines = [
      document.getElementById('stepLine1'),
      document.getElementById('stepLine2')
    ];
    stepIndicators.forEach((ind, idx) => {
      ind.className = 'step-indicator';
      if (idx + 1 < step) ind.classList.add('completed');
      else if (idx + 1 === step) ind.classList.add('active');
    });
    lines.forEach((line, idx) => {
      line.className = 'step-line';
      if (idx + 1 < step) line.classList.add('active');
    });
    // Toggle panes
    document.getElementById('checkoutStep1').style.display = step === 1 ? 'block' : 'none';
    document.getElementById('checkoutStep2').style.display = step === 2 ? 'block' : 'none';
    document.getElementById('checkoutStep3').style.display = step === 3 ? 'block' : 'none';
    if (step === 2) {
      // Update checkout value label
      let subtotal = state.cart.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      let disc = Math.round(subtotal * state.currentPromoDiscount);
      let shipping = (subtotal - disc > 499) ? 0 : 40;
      let finalTotal = subtotal - disc + shipping;

      document.getElementById('placeOrderBtn').innerHTML = `Place Order (₹${finalTotal.toLocaleString('en-IN')}) <i data-lucide="check"></i>`;
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  },
  handleShippingSubmit(e) {
    e.preventDefault();

    this.shippingAddress = {
      name: document.getElementById('shipName').value.trim(),
      phone: document.getElementById('shipPhone').value.trim(),
      address: document.getElementById('shipAddress').value.trim(),
      city: document.getElementById('shipCity').value.trim(),
      state: document.getElementById('shipState').value.trim(),
      pincode: document.getElementById('shipPincode').value.trim()
    };
    // Save address locally
    localStorage.setItem('rm_saved_address', JSON.stringify(this.shippingAddress));
    this.goToStep(2);
  },
  togglePaymentFields(method) {
    document.getElementById('cardSubform').style.display = method === 'card' ? 'flex' : 'none';
    document.getElementById('upiSubform').style.display = method === 'upi' ? 'flex' : 'none';
    document.getElementById('codSubform').style.display = method === 'cod' ? 'block' : 'none';
  },
  handlePaymentSubmit(e) {
    e.preventDefault();
    const method = document.querySelector('input[name="payMethod"]:checked').value;

    // Simulate payment validation
    if (method === 'card') {
      const num = document.getElementById('cardNum').value.trim();
      const exp = document.getElementById('cardExpiry').value.trim();
      const cvv = document.getElementById('cardCvv').value.trim();
      if (num.length !== 16 || !exp || cvv.length !== 3) {
        app.showToast('❌ Invalid Card Details.', 'error');
        return;
      }
    } else if (method === 'upi') {
      const upi = document.getElementById('upiId').value.trim();
      if (!upi.includes('@')) {
        app.showToast('❌ Invalid UPI ID structure.', 'error');
        return;
      }
    }
    // Process order success
    this.finalizeOrder();
  },
  goBackToStep1() {
    this.goToStep(1);
  },
  proceedAsGuest() {
    // Simulation guest login
    const guestUser = { name: "Guest User", email: "guest@retzmart.com" };
    state.user = guestUser;
    localStorage.setItem('rm_user', JSON.stringify(guestUser));
    auth.updateUI();
    auth.hideModal();
    this.startFlow();
  },
  finalizeOrder() {
    let subtotal = state.cart.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
    let disc = Math.round(subtotal * state.currentPromoDiscount);
    let shipping = (subtotal - disc > 499) ? 0 : 40;
    let finalTotal = subtotal - disc + shipping;

    const orderId = Math.floor(100000 + Math.random() * 900000);
    const dateObj = new Date();
    const formattedDate = dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const newOrder = {
      id: orderId,
      date: formattedDate,
      items: [...state.cart],
      total: finalTotal,
      shipping: this.shippingAddress,
      status: 'placed'
    };
    state.orders.push(newOrder);
    localStorage.setItem('rm_orders', JSON.stringify(state.orders));
    // Clear cart
    state.cart = [];
    cart.saveState();
    cart.updateUI();
    // Trigger Success Step UI
    document.getElementById('confirmedOrderId').textContent = `RM-${orderId}`;
    this.goToStep(3);

    // Trigger Confetti
    triggerConfetti();

    // Simulate delivery path triggers
    setTimeout(() => {
      newOrder.status = 'shipped';
      localStorage.setItem('rm_orders', JSON.stringify(state.orders));
    }, 15000); // Ships in 15 seconds for simulation
  },
  viewOrdersFromSuccess() {
    this.hideFlow();
    router.go('#orders');
  },
  closeSuccessAndHome() {
    this.hideFlow();
    router.go('#home');
  }
};
// Confetti particle system
function triggerConfetti() {
  const container = document.getElementById('confettiHolder');
  container.innerHTML = '';

  const colors = ['#f5a623', '#2563b0', '#10b981', '#ef4444', '#a855f7', '#ec4899'];
  const count = 80;
  for (let i = 0; i < count; i++) {
    const part = document.createElement('div');
    part.className = 'confetti-particle';
    part.style.left = `${Math.random() * 100}%`;
    part.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    part.style.width = `${Math.random() * 8 + 6}px`;
    part.style.height = `${Math.random() * 8 + 6}px`;
    part.style.animationDelay = `${Math.random() * 0.5}s`;
    part.style.animationDuration = `${Math.random() * 1.5 + 1.5}s`;
    container.appendChild(part);
  }
}
// ═══════════════════════════════════════════════
// GLOBAL APPLICATION CONTROLLER
// ═══════════════════════════════════════════════
const app = {
  init() {
    generateDatabase();
    renderCategoryBar();
    router.init();
    auth.updateUI();
    cart.updateUI();
    wishlist.updateUI();
    homeController.init();
    startCountdownTimer();

    // Setup general event handlers
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => this.handleSearchInput());
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.executeSearch();
    });
    // Close suggestions box click outside
    document.addEventListener('click', (e) => {
      const suggestBox = document.getElementById('searchSuggestions');
      if (suggestBox && !e.target.closest('.search-container')) {
        suggestBox.style.display = 'none';
      }
    });
    // Quick clear search btn
    const clearBtn = document.getElementById('searchClearBtn');
    clearBtn.onclick = () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      this.handleSearchInput();
    };
  },
  handleSearchInput() {
    const input = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClearBtn');
    const suggestBox = document.getElementById('searchSuggestions');
    const val = input.value.trim().toLowerCase();
    clearBtn.style.display = val.length > 0 ? 'block' : 'none';
    if (val.length < 2) {
      suggestBox.style.display = 'none';
      return;
    }
    // Filter matched products
    const matched = state.products
      .filter(p => p.name.toLowerCase().includes(val) || p.cat.toLowerCase().includes(val))
      .slice(0, 5);
    if (matched.length === 0) {
      suggestBox.innerHTML = '<div style="padding: 12px 16px; font-size:12px; color:var(--text-muted);">No products match your keyword</div>';
    } else {
      suggestBox.innerHTML = matched.map(prod => `
        <div class="suggestion-item" onclick="app.clickSuggestion(${prod.id})">
          <span class="suggest-icon">${prod.icon}</span>
          <div class="suggest-details">
            <div class="suggest-name">${prod.name}</div>
            <div class="suggest-cat">${prod.cat.toUpperCase()}</div>
          </div>
          <div class="suggest-price">₹${prod.price.toLocaleString('en-IN')}</div>
        </div>
      `).join('');
    }

    suggestBox.style.display = 'block';
  },
  clickSuggestion(id) {
    document.getElementById('searchSuggestions').style.display = 'none';
    productDetails.openModal(id);
  },
  executeSearch() {
    const input = document.getElementById('searchInput');
    const val = input.value.trim();
    if (!val) return;
    document.getElementById('searchSuggestions').style.display = 'none';

    // Redirect to category all view which supports filters
    router.go(`#category/all`);

    // Apply search filters
    setTimeout(() => {
      categoryController.applyFilters();
    }, 50);
  },
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = 'info';
    if (type === 'success') icon = 'check-circle';
    else if (type === 'error') icon = 'alert-triangle';
    else if (type === 'warning') icon = 'alert-octagon';
    toast.innerHTML = `
      <i data-lucide="${icon}"></i>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    if (typeof lucide !== 'undefined') lucide.createIcons();
    // Cleanup after 4 seconds (slide out handles itself)
    setTimeout(() => {
      toast.remove();
    }, 4000);
  },
  showPromoToast(title, body) {
    this.showToast(`🎫 ${title}: ${body}`, 'info');
  }
};
// Run initialize on load
window.addEventListener('DOMContentLoaded', () => app.init());
