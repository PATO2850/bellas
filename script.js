// Global variables
let cart = [];
let currentQuestion = 0;
let quizAnswers = {};

// Sample products data
const products = [
  {
    id: 1,
    name: "Serum Vitamina C",
    category: "Cuidado Facial",
    price: 189900,
    image: "img/serum.webp",
    skinType: ["seca", "mixta"],
    skinNeed: ["antiedad", "manchas"],
    ingredients: ["vitamina-c"],
    description:
      "Serum antioxidante que ilumina y protege la piel del daño solar.",
  },
  {
    id: 2,
    name: "Crema Hidratante Natural",
    category: "Cuidado Facial",
    price: 134900,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop&crop=center",
    skinType: ["seca", "sensible"],
    skinNeed: ["hidratacion"],
    ingredients: ["acido-hialuronico"],
    description:
      "Hidratación profunda con ingredientes naturales para pieles sensibles.",
  },
  {
    id: 3,
    name: "Aceite Facial Regenerador",
    category: "Cuidado Facial",
    price: 159900,
    image: "img/aceite regenerador.jpg",
    skinType: ["seca", "mixta"],
    skinNeed: ["antiedad", "hidratacion"],
    ingredients: ["retinol"],
    description:
      "Aceite nutritivo que regenera y suaviza la piel durante la noche.",
  },
  {
    id: 4,
    name: "Gel Limpiador Suave",
    category: "Cuidado Facial",
    price: 103900,
    image: "img/gel limpiador.jpg",
    skinType: ["grasa", "mixta", "sensible"],
    skinNeed: ["acne"],
    ingredients: ["niacinamida"],
    description: "Limpieza suave que elimina impurezas sin resecar la piel.",
  },
  {
    id: 5,
    name: "Base Natural Líquida",
    category: "Maquillaje",
    price: 173900,
    image: "img/base natural.jpg",
    skinType: ["seca", "mixta", "grasa"],
    skinNeed: ["hidratacion"],
    ingredients: ["acido-hialuronico"],
    description:
      "Base de larga duración con cobertura natural y acabado satinado.",
  },
  {
    id: 6,
    name: "Labial Rosa Natural",
    category: "Maquillaje",
    price: 76900,
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop&crop=center",
    skinType: ["seca", "mixta", "grasa", "sensible"],
    skinNeed: ["hidratacion"],
    ingredients: ["vitamina-c"],
    description: "Labial hidratante con pigmentos naturales y aroma suave.",
  },
  {
    id: 7,
    name: "Rubor en Polvo",
    category: "Maquillaje",
    price: 94900,
    image: "img/rubor en polvo.jpg",
    skinType: ["seca", "mixta", "grasa"],
    skinNeed: ["hidratacion"],
    ingredients: ["niacinamida"],
    description: "Rubor suave que da un toque natural de color a las mejillas.",
  },
  {
    id: 8,
    name: "Mascarilla Purificante",
    category: "Cuidado Facial",
    price: 119900,
    image: "img/mascarilla purificante.jpg",
    skinType: ["grasa", "mixta"],
    skinNeed: ["acne"],
    ingredients: ["niacinamida"],
    description:
      "Mascarilla de arcilla que purifica y equilibra la piel grasa.",
  },
];

// Quiz questions
const quizQuestions = [
  {
    question: "¿Cuál es tu tipo de piel?",
    options: [
      {
        value: "seca",
        label: "Seca",
        description: "Mi piel se siente tirante y a veces se descama",
      },
      {
        value: "grasa",
        label: "Grasa",
        description: "Mi piel se ve brillante y tiende a tener poros dilatados",
      },
      {
        value: "mixta",
        label: "Mixta",
        description: "Zona T grasa, mejillas normales o secas",
      },
      {
        value: "sensible",
        label: "Sensible",
        description: "Mi piel se irrita fácilmente con nuevos productos",
      },
    ],
  },
  {
    question: "¿Cuál es tu principal preocupación?",
    options: [
      {
        value: "hidratacion",
        label: "Hidratación",
        description: "Mi piel se siente seca y necesita más humedad",
      },
      {
        value: "antiedad",
        label: "Anti-edad",
        description: "Quiero prevenir y reducir signos de envejecimiento",
      },
      {
        value: "acne",
        label: "Control de acné",
        description: "Tengo brotes ocasionales o piel propensa al acné",
      },
      {
        value: "manchas",
        label: "Manchas",
        description: "Quiero unificar el tono y reducir manchas",
      },
    ],
  },
  {
    question: "¿Qué ingrediente te interesa más?",
    options: [
      {
        value: "vitamina-c",
        label: "Vitamina C",
        description: "Para iluminar y proteger la piel",
      },
      {
        value: "acido-hialuronico",
        label: "Ácido Hialurónico",
        description: "Para hidratación profunda",
      },
      {
        value: "retinol",
        label: "Retinol",
        description: "Para renovación celular y anti-edad",
      },
      {
        value: "niacinamida",
        label: "Niacinamida",
        description: "Para equilibrar y purificar",
      },
    ],
  },
  {
    question: "¿Cuál es tu rutina actual?",
    options: [
      {
        value: "basica",
        label: "Básica",
        description: "Solo limpieza e hidratación",
      },
      {
        value: "intermedia",
        label: "Intermedia",
        description: "Limpieza, hidratación y protección solar",
      },
      {
        value: "avanzada",
        label: "Avanzada",
        description: "Rutina completa con serums y tratamientos",
      },
      {
        value: "minimalista",
        label: "Minimalista",
        description: "Prefiero pocos productos pero efectivos",
      },
    ],
  },
  {
    question: "¿Cuál es tu presupuesto mensual?",
    options: [
      {
        value: "economico",
        label: "Económico",
        description: "Hasta $50 por mes",
      },
      { value: "moderado", label: "Moderado", description: "$50-100 por mes" },
      { value: "premium", label: "Premium", description: "$100-200 por mes" },
      { value: "luxury", label: "Lujo", description: "Más de $200 por mes" },
    ],
  },
];

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
});

function initializeApp() {
  loadProducts();
  setupEventListeners();
  setupSmoothScrolling();
  setupAnimations();
}

// Product loading and filtering
function loadProducts() {
  const productsGrid = document.getElementById("productsGrid");
  productsGrid.innerHTML = "";

  products.forEach((product) => {
    const productCard = createProductCard(product);
    productsGrid.appendChild(productCard);
  });
}

function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card fade-in-up";
  card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${
    product.name
  }" loading="lazy" class="product-img-zoom">
            <div class="product-badge">Nuevo</div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toLocaleString(
              "es-CO"
            )}</div>
            <div class="product-actions">
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-bag"></i> Agregar
                </button>
                <button class="wishlist-btn" onclick="toggleWishlist(${
                  product.id
                })">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;
  return card;
}

// Filter functionality
function setupEventListeners() {
  // Product filters
  document
    .getElementById("skinType")
    .addEventListener("change", filterProducts);
  document
    .getElementById("skinNeed")
    .addEventListener("change", filterProducts);
  document
    .getElementById("ingredients")
    .addEventListener("change", filterProducts);

  // Cart functionality
  document.getElementById("cartBtn").addEventListener("click", toggleCart);
  document.getElementById("closeCart").addEventListener("click", toggleCart);

  // Virtual try-on
  setupVirtualTryOn();

  // Quiz functionality
  setupQuiz();

  // Contact form
  setupContactForm();

  // Image zoom functionality
  setupImageZoom();

  // Mobile menu
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
}

function filterProducts() {
  const skinType = document.getElementById("skinType").value;
  const skinNeed = document.getElementById("skinNeed").value;
  const ingredients = document.getElementById("ingredients").value;

  const filteredProducts = products.filter((product) => {
    const matchesSkinType = !skinType || product.skinType.includes(skinType);
    const matchesSkinNeed = !skinNeed || product.skinNeed.includes(skinNeed);
    const matchesIngredients =
      !ingredients || product.ingredients.includes(ingredients);

    return matchesSkinType && matchesSkinNeed && matchesIngredients;
  });

  displayFilteredProducts(filteredProducts);
}

function displayFilteredProducts(filteredProducts) {
  const productsGrid = document.getElementById("productsGrid");
  productsGrid.innerHTML = "";

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
            <div class="no-products">
                <h3>No se encontraron productos</h3>
                <p>Intenta ajustar los filtros para ver más opciones</p>
            </div>
        `;
    return;
  }

  filteredProducts.forEach((product) => {
    const productCard = createProductCard(product);
    productsGrid.appendChild(productCard);
  });
}

// Cart functionality
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  updateCartUI();
  showNotification(`${product.name} agregado al carrito`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartUI();
}

function updateCartQuantity(productId, newQuantity) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = newQuantity;
      updateCartUI();
    }
  }
}

function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Update cart items
  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; color: var(--text-light); padding: 2rem;">Tu carrito está vacío</p>';
  } else {
    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString(
                      "es-CO"
                    )}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" onclick="updateCartQuantity(${
                      item.id
                    }, ${item.quantity - 1})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity(${
                      item.id
                    }, ${item.quantity + 1})">+</button>
                    <button class="remove-item" onclick="removeFromCart(${
                      item.id
                    })">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
      cartItems.appendChild(cartItem);
    });
  }

  // Update total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = total.toLocaleString("es-CO");
}

function toggleCart() {
  const cartModal = document.getElementById("cartModal");
  cartModal.classList.toggle("active");
}

// Virtual Try-On functionality
function setupVirtualTryOn() {
  const tryProducts = document.querySelectorAll(".try-product");
  const tryProductBtn = document.getElementById("tryProductBtn");
  const productOverlay = document.getElementById("productOverlay");

  let selectedProduct = null;

  tryProducts.forEach((product) => {
    product.addEventListener("click", () => {
      tryProducts.forEach((p) => p.classList.remove("active"));
      product.classList.add("active");
      selectedProduct = product.dataset.product;
    });
  });

  tryProductBtn.addEventListener("click", () => {
    if (selectedProduct) {
      simulateVirtualTryOn(selectedProduct);
    } else {
      showNotification("Por favor selecciona un producto primero");
    }
  });
}

function simulateVirtualTryOn(productType) {
  const productOverlay = document.getElementById("productOverlay");
  const tryProductBtn = document.getElementById("tryProductBtn");

  // Show loading state
  tryProductBtn.innerHTML =
    '<i class="fas fa-spinner fa-spin"></i> Procesando...';
  tryProductBtn.disabled = true;

  // Simulate AI processing
  setTimeout(() => {
    productOverlay.style.background = getProductOverlayStyle(productType);
    productOverlay.classList.add("active");

    tryProductBtn.innerHTML = "Probar Producto";
    tryProductBtn.disabled = false;

    showNotification("¡Producto aplicado! ¿Te gusta el resultado?");
  }, 2000);
}

function getProductOverlayStyle(productType) {
  const styles = {
    foundation:
      "linear-gradient(45deg, rgba(255, 220, 177, 0.3) 0%, rgba(255, 200, 150, 0.2) 100%)",
    lipstick:
      "radial-gradient(circle at 50% 70%, rgba(255, 105, 180, 0.4) 0%, transparent 70%)",
    blush:
      "radial-gradient(circle at 30% 40%, rgba(255, 182, 193, 0.3) 0%, transparent 60%)",
  };
  return styles[productType] || "transparent";
}

// Quiz functionality
function setupQuiz() {
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  nextBtn.addEventListener("click", nextQuestion);
  prevBtn.addEventListener("click", prevQuestion);

  loadQuestion(0);
}

function loadQuestion(questionIndex) {
  const question = quizQuestions[questionIndex];
  const questionElement = document.getElementById("currentQuestion");
  const progressFill = document.getElementById("quizProgress");
  const progressText = document.getElementById("progressText");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  // Update progress
  const progress = ((questionIndex + 1) / quizQuestions.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressText.textContent = `Pregunta ${questionIndex + 1} de ${
    quizQuestions.length
  }`;

  // Update question content
  questionElement.innerHTML = `
        <h3>${question.question}</h3>
        <div class="options">
            ${question.options
              .map(
                (option) => `
                <label class="option">
                    <input type="radio" name="question${questionIndex}" value="${option.value}">
                    <span class="option-content">
                        <strong>${option.label}</strong>
                        <small>${option.description}</small>
                    </span>
                </label>
            `
              )
              .join("")}
        </div>
    `;

  // Update buttons
  prevBtn.style.display = questionIndex === 0 ? "none" : "inline-block";
  nextBtn.textContent =
    questionIndex === quizQuestions.length - 1 ? "Ver Mi Rutina" : "Siguiente";

  // Check if current question is answered
  const currentAnswer = quizAnswers[`question${questionIndex}`];
  if (currentAnswer) {
    const radio = questionElement.querySelector(
      `input[value="${currentAnswer}"]`
    );
    if (radio) radio.checked = true;
  }
}

function nextQuestion() {
  const currentAnswer = getCurrentAnswer();
  if (!currentAnswer) {
    showNotification("Por favor selecciona una opción");
    return;
  }

  quizAnswers[`question${currentQuestion}`] = currentAnswer;

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    loadQuestion(currentQuestion);
  } else {
    showRoutineResults();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion(currentQuestion);
  }
}

function getCurrentAnswer() {
  const checkedRadio = document.querySelector(
    `input[name="question${currentQuestion}"]:checked`
  );
  return checkedRadio ? checkedRadio.value : null;
}

function showRoutineResults() {
  const routineSection = document.querySelector(".routine-section");
  routineSection.innerHTML = `
        <div class="container">
            <div class="section-header">
                <h2>Tu Rutina Personalizada</h2>
                <p>Basada en tus respuestas, aquí tienes tu rutina ideal</p>
            </div>
            <div class="routine-results">
                <div class="routine-card">
                    <h3>Rutina Matutina</h3>
                    <div class="routine-steps">
                        <div class="step">
                            <span class="step-number">1</span>
                            <div class="step-content">
                                <h4>Limpieza</h4>
                                <p>Gel Limpiador Suave - Elimina impurezas sin resecar</p>
                            </div>
                        </div>
                        <div class="step">
                            <span class="step-number">2</span>
                            <div class="step-content">
                                <h4>Serum</h4>
                                <p>Serum Vitamina C - Protege e ilumina tu piel</p>
                            </div>
                        </div>
                        <div class="step">
                            <span class="step-number">3</span>
                            <div class="step-content">
                                <h4>Hidratación</h4>
                                <p>Crema Hidratante Natural - Hidratación profunda</p>
                            </div>
                        </div>
                        <div class="step">
                            <span class="step-number">4</span>
                            <div class="step-content">
                                <h4>Protección</h4>
                                <p>Protector Solar SPF 50 - Protección diaria esencial</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="routine-card">
                    <h3>Rutina Nocturna</h3>
                    <div class="routine-steps">
                        <div class="step">
                            <span class="step-number">1</span>
                            <div class="step-content">
                                <h4>Desmaquillado</h4>
                                <p>Aceite Desmaquillante - Elimina todo el maquillaje</p>
                            </div>
                        </div>
                        <div class="step">
                            <span class="step-number">2</span>
                            <div class="step-content">
                                <h4>Limpieza</h4>
                                <p>Gel Limpiador Suave - Limpieza profunda nocturna</p>
                            </div>
                        </div>
                        <div class="step">
                            <span class="step-number">3</span>
                            <div class="step-content">
                                <h4>Tratamiento</h4>
                                <p>Aceite Facial Regenerador - Regeneración nocturna</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="routine-actions">
                <button class="btn-primary" onclick="addRoutineToCart()">Agregar Rutina al Carrito</button>
                <button class="btn-secondary" onclick="restartQuiz()">Hacer Quiz Nuevamente</button>
            </div>
        </div>
    `;

  // Add routine-specific styles
  const style = document.createElement("style");
  style.textContent = `
        .routine-results {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .routine-card {
            background: white;
            border-radius: var(--border-radius-large);
            padding: 2rem;
            box-shadow: 0 10px 30px var(--shadow);
        }
        
        .routine-card h3 {
            font-family: var(--font-primary);
            font-size: 1.5rem;
            font-weight: 400;
            color: var(--text-dark);
            margin-bottom: 1.5rem;
            text-align: center;
        }
        
        .routine-steps {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .step {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            background: var(--soft-gray);
            border-radius: var(--border-radius);
        }
        
        .step-number {
            width: 30px;
            height: 30px;
            background: var(--accent-pink);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            flex-shrink: 0;
        }
        
        .step-content h4 {
            font-weight: 500;
            color: var(--text-dark);
            margin-bottom: 0.3rem;
        }
        
        .step-content p {
            color: var(--text-light);
            font-size: 0.9rem;
        }
        
        .routine-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }
    `;
  document.head.appendChild(style);
}

function addRoutineToCart() {
  // Add recommended products to cart
  const recommendedProducts = [1, 2, 3, 4]; // Product IDs
  recommendedProducts.forEach((productId) => {
    addToCart(productId);
  });
  showNotification("¡Rutina personalizada agregada al carrito!");
}

function restartQuiz() {
  currentQuestion = 0;
  quizAnswers = {};
  location.reload();
}

// Utility functions
function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--accent-pink);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: 0 5px 20px var(--shadow);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

function setupSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

function setupAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up");
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const elementsToAnimate = document.querySelectorAll(
    ".product-card, .blog-card, .review-card, .routine-card"
  );
  elementsToAnimate.forEach((el) => observer.observe(el));
}

// Add CSS animations
const animationStyles = document.createElement("style");
animationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification {
        animation: slideInRight 0.3s ease;
    }
`;
document.head.appendChild(animationStyles);

// Mobile responsiveness
function handleResize() {
  const navMenu = document.querySelector(".nav-menu");
  const menuToggle = document.querySelector(".menu-toggle");

  if (window.innerWidth > 768) {
    navMenu.classList.remove("active");
  }
}

window.addEventListener("resize", handleResize);

// Search functionality
function setupSearch() {
  const searchBtn = document.querySelector(".search-btn");
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Buscar productos...";
  searchInput.className = "search-input";
  searchInput.style.cssText = `
        position: absolute;
        top: 100%;
        right: 0;
        width: 300px;
        padding: 1rem;
        border: 2px solid var(--primary-pink);
        border-radius: var(--border-radius);
        background: white;
        box-shadow: 0 5px 20px var(--shadow);
        z-index: 1000;
        display: none;
    `;

  searchBtn.parentNode.appendChild(searchInput);

  searchBtn.addEventListener("click", () => {
    searchInput.style.display =
      searchInput.style.display === "none" ? "block" : "none";
    if (searchInput.style.display === "block") {
      searchInput.focus();
    }
  });

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    displayFilteredProducts(filteredProducts);
  });

  // Close search when clicking outside
  document.addEventListener("click", (e) => {
    if (!searchBtn.contains(e.target) && !searchInput.contains(e.target)) {
      searchInput.style.display = "none";
    }
  });
}

// Initialize search
setupSearch();

// Wishlist functionality
function toggleWishlist(productId) {
  const wishlistBtn = event.target.closest(".wishlist-btn");
  const icon = wishlistBtn.querySelector("i");

  if (icon.classList.contains("far")) {
    icon.classList.remove("far");
    icon.classList.add("fas");
    wishlistBtn.style.background = "var(--accent-pink)";
    wishlistBtn.style.color = "white";
    showNotification("Agregado a favoritos");
  } else {
    icon.classList.remove("fas");
    icon.classList.add("far");
    wishlistBtn.style.background = "transparent";
    wishlistBtn.style.color = "var(--accent-pink)";
    showNotification("Eliminado de favoritos");
  }
}

// Performance optimization
function lazyLoadImages() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// Error handling
window.addEventListener("error", (e) => {
  console.error("Error:", e.error);
  showNotification("Ha ocurrido un error. Por favor, recarga la página.");
});

// Contact form functionality
function setupContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm);
  }
}

function handleContactForm(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const formObject = {};

  // Convert FormData to object
  for (let [key, value] of formData.entries()) {
    formObject[key] = value;
  }

  // Validate form
  if (!validateContactForm(formObject)) {
    return;
  }

  // Show loading state
  const submitBtn = e.target.querySelector(".submit-btn");
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
  submitBtn.disabled = true;

  // Simulate form submission
  setTimeout(() => {
    // Reset form
    e.target.reset();

    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;

    // Show success message
    showNotification("¡Mensaje enviado exitosamente! Te contactaremos pronto.");

    // Log form data (in real app, this would be sent to server)
    console.log("Form submitted:", formObject);
  }, 2000);
}

function validateContactForm(data) {
  const requiredFields = ["name", "email", "subject", "message", "privacy"];

  for (let field of requiredFields) {
    if (!data[field]) {
      showNotification(`Por favor completa el campo requerido: ${field}`);
      return false;
    }
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showNotification("Por favor ingresa un email válido");
    return false;
  }

  return true;
}

// Image zoom functionality
function setupImageZoom() {
  // Add zoom effect to product images
  document.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("product-img-zoom")) {
      e.target.style.transform = "scale(1.1)";
      e.target.style.transition = "transform 0.3s ease";
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.classList.contains("product-img-zoom")) {
      e.target.style.transform = "scale(1)";
    }
  });
}

// Scroll to section functionality
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const offsetTop = element.offsetTop - 80; // Account for fixed header
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  }
}

// Service Worker registration (for PWA capabilities)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered: ", registration);
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError);
      });
  });
}
