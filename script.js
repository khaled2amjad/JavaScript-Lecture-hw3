        // Cart Management System
        let cart = [];

        // Load cart from localStorage on page load
        function loadCart() {
            const savedCart = localStorage.getItem('laptopCart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
                updateCartBadge();
            }
        }

        // Save cart to localStorage
        function saveCart() {
            localStorage.setItem('laptopCart', JSON.stringify(cart));
        }

        // Add item to cart
        function addToCart(productName, price, imageSrc) {
            const existingItem = cart.find(item => item.name === productName);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: productName,
                    price: price,
                    image: imageSrc,
                    quantity: 1,
                    id: Date.now() // Simple ID generation
                });
            }

            saveCart();
            updateCartBadge();
        }

        // Update cart badge display
        function updateCartBadge() {
            const badge = document.querySelector('.cart-badge');
            if (badge) {
                const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
                badge.textContent = totalItems;
            }
        }

        // Get product info from button's parent container
        function getProductInfo(button) {
            const productCard = button.closest('.product-main') || button.closest('.laptop-card');
            if (!productCard) return null;

            const productName = productCard.querySelector('h1')?.textContent ||
                              productCard.querySelector('h2')?.textContent;
            const productPrice = productCard.querySelector('.price')?.textContent;
            const productImage = productCard.querySelector('img')?.src;

            return {
                name: productName,
                price: productPrice,
                image: productImage
            };
        }

        (function () {
            const track = document.querySelector('.carousel-track');
            const slides = Array.from(document.querySelectorAll('.carousel-slide'));
            const indicators = Array.from(document.querySelectorAll('.carousel-indicator'));
            const prevButton = document.getElementById('prevSlide');
            const nextButton = document.getElementById('nextSlide');

            let currentIndex = 0;

            function updateCarousel(index) {
                const clampedIndex = (index + slides.length) % slides.length;
                const offset = -clampedIndex * 100;
                track.style.transform = 'translateX(' + offset + '%)';
                indicators.forEach((dot, i) => {
                    dot.classList.toggle('active', i === clampedIndex);
                });
                currentIndex = clampedIndex;
            }

            prevButton.addEventListener('click', function () {
                updateCarousel(currentIndex - 1);
            });

            nextButton.addEventListener('click', function () {
                updateCarousel(currentIndex + 1);
            });

            indicators.forEach(dot => {
                dot.addEventListener('click', function () {
                    const index = parseInt(this.getAttribute('data-index'), 10);
                    updateCarousel(index);
                });
            });

            setInterval(function () {
                updateCarousel(currentIndex + 1);
            }, 12000);
        }());

        // Back to Top Button
        (function() {
            const backToTopBtn = document.createElement('button');
            backToTopBtn.className = 'back-to-top';
            backToTopBtn.innerHTML = '↑';
            backToTopBtn.setAttribute('aria-label', 'Back to top');
            document.body.appendChild(backToTopBtn);

            window.addEventListener('scroll', function() {
                if (window.pageYOffset > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });

            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }());

        // Add to Cart Button Functionality
        (function() {
            const addToCartButtons = document.querySelectorAll('.primary-button');

            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Get product information
                    const productInfo = getProductInfo(this);

                    if (productInfo && productInfo.name && productInfo.price) {
                        // Add item to cart
                        addToCart(productInfo.name, productInfo.price, productInfo.image);

                        // Add clicked class for styling
                        this.classList.add('clicked');

                        // Change text to "Added to cart"
                        this.textContent = 'Added to cart';

                        // Change background to white and text to yellow via inline styles
                        this.style.backgroundColor = '#ffffff';
                        this.style.color = '#eab308'; // yellow color

                        // Optional: Add visual feedback animation
                        this.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            this.style.transform = 'scale(1)';
                        }, 150);
                    } else {
                        console.error('Could not find product information');
                    }
                });
            });
        }());

        // Newsletter Subscription
        function subscribeNewsletter() {
            const email = document.getElementById('newsletter-email').value;
            if (email && email.includes('@')) {
                alert('Thank you for subscribing! You will receive our latest offers and updates.');
                document.getElementById('newsletter-email').value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        }

        // Single Page Application Functions
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page-section');
            pages.forEach(page => page.classList.remove('active'));

            // Show the requested page
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');

                // Update cart display if cart page is shown
                if (pageId === 'cart-page') {
                    displayCart();
                }
            }

            // Update URL hash for bookmarking (optional)
            if (pageId !== 'home-page') {
                window.location.hash = pageId.replace('-page', '');
            } else {
                window.location.hash = '';
            }

            // Scroll to top when changing pages
            window.scrollTo(0, 0);

            // Close mobile menu if open
            const nav = document.getElementById('main-nav');
            if (nav) {
                nav.classList.remove('mobile-open');
            }
        }

        // Handle browser back/forward buttons
        window.addEventListener('hashchange', function() {
            const hash = window.location.hash.substring(1);
            if (hash) {
                const pageId = hash + '-page';
                showPage(pageId);
            } else {
                showPage('home-page');
            }
        });

        // Mobile Menu Toggle
        (function() {
            const menuToggle = document.querySelector('.mobile-menu-toggle');
            const nav = document.getElementById('main-nav');

            if (menuToggle) {
                menuToggle.addEventListener('click', function() {
                    nav.classList.toggle('mobile-open');
                });
            }

            // Close menu when clicking outside
            document.addEventListener('click', function(event) {
                if (!event.target.closest('header')) {
                    nav.classList.remove('mobile-open');
                }
            });

            // Header scroll effect
            let lastScroll = 0;
            const header = document.querySelector('header');

            window.addEventListener('scroll', function() {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }

                lastScroll = currentScroll;
            });

            // Check for initial hash on page load
            const initialHash = window.location.hash.substring(1);
            if (initialHash) {
                const pageId = initialHash + '-page';
                showPage(pageId);
            }
        }());

        // Cart Display Functions
        function displayCart() {
            const cartItemsContainer = document.getElementById('cart-items');
            const cartSidebar = document.getElementById('cart-sidebar');
            const itemCount = document.getElementById('cart-item-count');

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛒</div>
                        <h3>Your cart is empty</h3>
                        <p>Add some laptops to get started!</p>
                        <button class="primary-button" onclick="showPage('home-page')">Browse Products</button>
                    </div>
                `;
                cartSidebar.style.display = 'none';
                itemCount.textContent = '0 items';
                return;
            }

            // Update item count
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            itemCount.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;

            // Display cart items
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div>
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">${item.price}</div>
                        </div>
                        <div class="cart-item-controls">
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                                <input type="number" class="quantity-input" value="${item.quantity}" min="1"
                                       onchange="updateQuantity(${item.id}, parseInt(this.value))">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                            </div>
                            <a href="#" class="remove-item" onclick="removeFromCart(${item.id})">Remove</a>
                        </div>
                    </div>
                </div>
            `).join('');

            cartSidebar.style.display = 'block';
            updateCartTotals();
        }

        // Update item quantity
        function updateQuantity(itemId, newQuantity) {
            if (newQuantity < 1) {
                removeFromCart(itemId);
                return;
            }

            const item = cart.find(item => item.id === itemId);
            if (item) {
                item.quantity = newQuantity;
                saveCart();
                updateCartBadge();
                displayCart();
            }
        }

        // Remove item from cart
        function removeFromCart(itemId) {
            cart = cart.filter(item => item.id !== itemId);
            saveCart();
            updateCartBadge();
            displayCart();
        }

        // Update cart totals
        function updateCartTotals() {
            const subtotalElement = document.getElementById('cart-subtotal');
            const totalElement = document.getElementById('cart-total');

            // Calculate subtotal (sum of all item prices * quantities)
            const subtotal = cart.reduce((sum, item) => {
                // Extract numeric value from price (remove "JOD " prefix)
                const priceValue = parseFloat(item.price.replace('JOD ', ''));
                return sum + (priceValue * item.quantity);
            }, 0);

            const shipping = subtotal > 0 ? 5.00 : 0.00; // JOD 5.00 shipping if cart not empty
            const total = subtotal + shipping;

            subtotalElement.textContent = `JOD ${subtotal.toFixed(2)}`;
            totalElement.innerHTML = `<strong>JOD ${total.toFixed(2)}</strong>`;
        }

        // Handle cart badge click
        function initializeCartBadge() {
            const cartIcon = document.querySelector('.header-icon[href="#cart"]');
            if (cartIcon) {
                cartIcon.addEventListener('click', function(e) {
                    e.preventDefault();
                    showPage('cart-page');
                });
            }
        }

        // Proceed to checkout
        function proceedToCheckout() {
            if (cart.length === 0) {
                alert('Your cart is empty. Add some items before checkout.');
                return;
            }

            // Simple checkout simulation
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const total = cart.reduce((sum, item) => {
                const priceValue = parseFloat(item.price.replace('JOD ', ''));
                return sum + (priceValue * item.quantity);
            }, 0) + 5.00;

            alert(`Checkout Summary:\n${totalItems} items\nTotal: JOD ${total.toFixed(2)}\n\nThank you for your purchase! (This is a demo)`);

            // Clear cart after "checkout"
            cart = [];
            saveCart();
            updateCartBadge();
            displayCart();
        }

        // Dark Mode Functionality
        function initializeTheme() {
            // Load saved theme or default to light
            const savedTheme = localStorage.getItem('theme') || 'light';
            setTheme(savedTheme);

            // Add event listener to theme toggle button
            const themeToggle = document.getElementById('theme-toggle');
            if (themeToggle) {
                themeToggle.addEventListener('click', toggleTheme);
            }
        }

        function toggleTheme() {
            const currentTheme = document.documentElement.classList.contains('dark-theme') ? 'dark' : 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            setTheme(newTheme);
        }

        function setTheme(theme) {
            const root = document.documentElement;
            const themeToggle = document.getElementById('theme-toggle');

            if (theme === 'dark') {
                root.classList.add('dark-theme');
                if (themeToggle) themeToggle.textContent = '☀️'; // Sun icon for light mode
                localStorage.setItem('theme', 'dark');
            } else {
                root.classList.remove('dark-theme');
                if (themeToggle) themeToggle.textContent = '🌙'; // Moon icon for dark mode
                localStorage.setItem('theme', 'light');
            }
        }

        // Initialize cart on page load
        loadCart();
        initializeCartBadge();
        initializeTheme();
