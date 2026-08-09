/* script.js - Interactive behaviors for Bloom & Bliss */

document.addEventListener('DOMContentLoaded', () => {

  // If we were redirected here, show a message
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('redirect') && window.location.pathname.endsWith('login.html')) {
    const header = document.querySelector('h1.fade-up');
    if (header) {
      header.textContent = 'Please Log In First';
      const desc = header.nextElementSibling;
      if (desc) desc.textContent = 'You need to be logged in to view that page.';
    }
  }
  
  // 1. Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
        initScrollReveal();
      }, 500);
    }, 1000);
  } else {
    initScrollReveal();
  }

  // 2. Sticky Navbar
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // 3. Scroll Reveal Animation
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.fade-up');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  }

  // 4. Petals removed as per user request

  // 5. Dynamic Cart and Wishlist Logic with LocalStorage Arrays
  const getCart = () => JSON.parse(localStorage.getItem('cartItems')) || [];
  const setCart = (items) => localStorage.setItem('cartItems', JSON.stringify(items));
  const getWishlist = () => JSON.parse(localStorage.getItem('wishlistItems')) || [];
  const setWishlist = (items) => localStorage.setItem('wishlistItems', JSON.stringify(items));
  
  const updateCounts = () => {
    const cartItems = getCart();
    const wishlistItems = getWishlist();
    
    const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);
    const wishlistCount = wishlistItems.length;
    
    const cartBadge = document.getElementById('cart-count');
    const wishlistBadge = document.getElementById('wishlist-count');
    
    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.style.display = cartCount > 0 ? 'inline-block' : 'none';
    }
    if (wishlistBadge) {
      wishlistBadge.textContent = wishlistCount;
      wishlistBadge.style.display = wishlistCount > 0 ? 'inline-block' : 'none';
    }
  };

  updateCounts();

  const extractProductData = (btnElement) => {
    const card = btnElement.closest('.product-card') || btnElement.closest('.card');
    if (!card) return null;
    
    let title = card.querySelector('.product-title a') || card.querySelector('h3 a') || card.querySelector('h5') || card.querySelector('h4');
    title = title ? title.textContent.trim() : 'Beautiful Bouquet';
    
    let priceEl = card.querySelector('.product-price') || card.querySelector('p.text-rose-gold') || card.querySelector('.text-rose-gold');
    let priceText = priceEl ? priceEl.textContent.trim() : "$0.00";
    if(priceText.includes(' ')) { priceText = priceText.split(' ').pop(); }
    const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
    
    let imgEl = card.querySelector('img');
    let img = imgEl ? imgEl.src : '';
    
    const id = title.toLowerCase().replace(/[^a-z0-9]/g, '-');
    return { id, title, price, img, qty: 1 };
  };

  document.addEventListener('click', function(e) {
    const wBtn = e.target.closest('.add-to-wishlist-btn') || e.target.closest('.btn-wishlist');
    if (wBtn) {
      e.preventDefault();
      const product = extractProductData(wBtn);
      if (!product) return;
      
      let wishlist = getWishlist();
      const existsIndex = wishlist.findIndex(item => item.id === product.id);
      const icon = wBtn.querySelector('i');
      
      if (existsIndex > -1) {
        wishlist.splice(existsIndex, 1);
        wBtn.classList.remove('active');
        if (icon) {
          icon.classList.remove('fa-solid', 'text-danger');
          icon.classList.add('fa-regular');
        }
      } else {
        wishlist.push(product);
        wBtn.classList.add('active');
        if (icon) {
          icon.classList.remove('fa-regular');
          icon.classList.add('fa-solid', 'text-danger');
        }
      }
      setWishlist(wishlist);
      updateCounts();
      if(typeof renderWishlist === 'function') renderWishlist();
    }

    const cBtn = e.target.closest('.add-to-cart-btn');
    if (cBtn) {
      e.preventDefault();
      const product = extractProductData(cBtn);
      if (!product) return;
      
      let cart = getCart();
      const exists = cart.find(item => item.id === product.id);
      
      if (exists) {
        exists.qty += 1;
      } else {
        cart.push(product);
      }
      
      setCart(cart);
      updateCounts();
      if(typeof renderCart === 'function') renderCart();
      
      const originalText = cBtn.innerHTML;
      cBtn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
      setTimeout(() => { cBtn.innerHTML = originalText; }, 1500);
    }
  });

  // 7. Cart Rendering Logic
  const renderCart = () => {
    const desktopContainer = document.getElementById('cart-desktop-body');
    const mobileContainer = document.getElementById('cart-mobile-container');
    if (!desktopContainer && !mobileContainer) return;
    
    const cart = getCart();
    let subtotal = 0;
    
    if (cart.length === 0) {
      const emptyHtml = `<tr><td colspan="5" class="text-center py-5 text-muted">Your cart is empty. <br><br><a href="collections.html" class="btn btn-outline">Continue Shopping</a></td></tr>`;
      if(desktopContainer) desktopContainer.innerHTML = emptyHtml;
      if(mobileContainer) mobileContainer.innerHTML = `<div class="text-center py-5 text-muted">Your cart is empty.</div>`;
      if(document.getElementById('cart-subtotal')) document.getElementById('cart-subtotal').textContent = "$0.00";
      if(document.getElementById('cart-total')) document.getElementById('cart-total').textContent = "$0.00";
      return;
    }

    let desktopHtml = '';
    let mobileHtml = '';
    
    cart.forEach(item => {
      const itemTotal = item.price * item.qty;
      subtotal += itemTotal;
      
      desktopHtml += `
        <tr>
            <td class="py-4">
                <div class="d-flex align-items-center">
                    <img src="${item.img}" alt="${item.title}" class="rounded-3 me-3" style="width: 80px; height: 80px; object-fit: cover;">
                    <div>
                        <h6 class="mb-1"><a href="#" class="text-decoration-none text-dark">${item.title}</a></h6>
                    </div>
                </div>
            </td>
            <td class="py-4">$${item.price.toFixed(2)}</td>
            <td class="py-4">
                <div class="input-group mx-auto" style="width: 110px;">
                    <button class="btn btn-outline-secondary border btn-sm update-qty" data-id="${item.id}" data-change="-1">-</button>
                    <input type="text" class="form-control text-center border-start-0 border-end-0 form-control-sm" value="${item.qty}" readonly>
                    <button class="btn btn-outline-secondary border btn-sm update-qty" data-id="${item.id}" data-change="1">+</button>
                </div>
            </td>
            <td class="py-4 text-end fw-medium">$${itemTotal.toFixed(2)}</td>
            <td class="py-4 text-end">
                <button class="btn text-muted p-0 border-0 bg-transparent remove-from-cart" data-id="${item.id}"><i class="fa-solid fa-xmark"></i></button>
            </td>
        </tr>
      `;
      
      mobileHtml += `
        <div class="card border-0 shadow-sm rounded-3 mb-3 p-3">
            <div class="d-flex position-relative">
                <button class="btn text-muted p-0 border-0 bg-transparent position-absolute top-0 end-0 remove-from-cart" data-id="${item.id}"><i class="fa-solid fa-xmark"></i></button>
                <img src="${item.img}" alt="${item.title}" class="rounded-3 me-3" style="width: 80px; height: 80px; object-fit: cover;">
                <div class="flex-grow-1 pe-3">
                    <h6 class="mb-1"><a href="#" class="text-decoration-none text-dark">${item.title}</a></h6>
                    <div class="text-rose-gold fw-medium mb-2">$${item.price.toFixed(2)}</div>
                    <div class="input-group" style="width: 100px;">
                        <button class="btn btn-outline-secondary border btn-sm p-1 px-2 update-qty" data-id="${item.id}" data-change="-1">-</button>
                        <input type="text" class="form-control text-center border-start-0 border-end-0 form-control-sm p-1" value="${item.qty}" readonly>
                        <button class="btn btn-outline-secondary border btn-sm p-1 px-2 update-qty" data-id="${item.id}" data-change="1">+</button>
                    </div>
                </div>
            </div>
        </div>
      `;
    });
    
    if(desktopContainer) desktopContainer.innerHTML = desktopHtml;
    if(mobileContainer) mobileContainer.innerHTML = mobileHtml;
    
    if(document.getElementById('cart-subtotal')) document.getElementById('cart-subtotal').textContent = '$' + subtotal.toFixed(2);
    if(document.getElementById('cart-total')) document.getElementById('cart-total').textContent = '$' + subtotal.toFixed(2);
  };
  
  document.addEventListener('click', function(e) {
    if (e.target.closest('.remove-from-cart')) {
      const id = e.target.closest('.remove-from-cart').dataset.id;
      let cart = getCart();
      cart = cart.filter(item => item.id !== id);
      setCart(cart);
      updateCounts();
      renderCart();
    }
    
    if (e.target.closest('.update-qty')) {
      const btn = e.target.closest('.update-qty');
      const id = btn.dataset.id;
      const change = parseInt(btn.dataset.change);
      
      let cart = getCart();
      const item = cart.find(i => i.id === id);
      if (item) {
        item.qty += change;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
        setCart(cart);
        updateCounts();
        renderCart();
      }
    }
  });
  
  renderCart();

  // 8. Wishlist Page Rendering Logic
  const renderWishlist = () => {
    const container = document.getElementById('wishlist-container');
    const emptyState = document.getElementById('emptyWishlist');
    if (!container || !emptyState) return;
    
    const wishlist = getWishlist();
    
    if (wishlist.length === 0) {
      container.innerHTML = '';
      emptyState.classList.remove('d-none');
      return;
    }
    
    emptyState.classList.add('d-none');
    let html = '';
    wishlist.forEach(item => {
      html += `
        <div class="col-sm-6 col-md-4 col-lg-3">
            <div class="product-card h-100 position-relative shadow-sm rounded-3 bg-white pb-3">
                <button class="btn btn-light bg-white rounded-circle position-absolute text-muted shadow-sm remove-from-wishlist" data-id="${item.id}" style="top: 15px; right: 15px; width: 35px; height: 35px; z-index: 5; border: none;"><i class="fa-solid fa-xmark"></i></button>
                <div class="product-img-wrapper" style="height:250px; overflow:hidden;">
                    <img src="${item.img}" alt="${item.title}" class="w-100 h-100 object-fit-cover">
                </div>
                <div class="product-info px-3">
                    <h4 class="product-title fs-5 mt-3"><a href="#">${item.title}</a></h4>
                    <div class="product-price fs-6 mb-3">$${item.price.toFixed(2)}</div>
                    <button class="btn btn-outline w-100 py-2 move-to-cart" data-id="${item.id}">Move to Cart</button>
                </div>
            </div>
        </div>
      `;
    });
    container.innerHTML = html;
  };

  document.addEventListener('click', function(e) {
    if (e.target.closest('.remove-from-wishlist')) {
      const id = e.target.closest('.remove-from-wishlist').dataset.id;
      let wishlist = getWishlist();
      wishlist = wishlist.filter(item => item.id !== id);
      setWishlist(wishlist);
      updateCounts();
      renderWishlist();
    }
    
    if (e.target.closest('.move-to-cart')) {
      const btn = e.target.closest('.move-to-cart');
      const id = btn.dataset.id;
      let wishlist = getWishlist();
      const item = wishlist.find(i => i.id === id);
      
      if (item) {
        let cart = getCart();
        const existing = cart.find(i => i.id === id);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push({...item, qty: 1});
        }
        setCart(cart);
        
        wishlist = wishlist.filter(i => i.id !== id);
        setWishlist(wishlist);
        
        updateCounts();
        renderWishlist();
        if(typeof renderCart === 'function') renderCart();
      }
    }
  });

  renderWishlist();

  // 6. Basic Form Validation (Newsletter)
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('input[type="email"]');
      const btn = this.querySelector('button');
      const originalText = btn.innerHTML;
      
      if (input.value && input.value.includes('@')) {
        // Success state
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Subscribed';
        btn.style.backgroundColor = '#4CAF50';
        input.value = '';
        
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.backgroundColor = '';
        }, 3000);
      } else {
        // Error state
        input.classList.add('is-invalid');
        input.addEventListener('input', () => input.classList.remove('is-invalid'), {once: true});
      }
    });
  }

  // Checkout Button Logic
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function() {
      const toastEl = document.getElementById('orderToast');
      if (toastEl) {
        const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
        toast.show();
        
        localStorage.setItem('cartItems', '[]');
        updateCounts();
        if (typeof renderCart === 'function') renderCart();
      }
    });
  }

  // --- 9. Authentication Logic ---
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const profileIcons = document.querySelectorAll('a[aria-label="User Profile"]');
  
  if (currentUser) {
    profileIcons.forEach(icon => {
      icon.href = "profile.html";
    });
  } else {
    profileIcons.forEach(icon => {
      icon.href = "login.html";
    });
  }

  // Handle Signup
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = this.querySelector('input[type="text"]').value.trim();
      const email = this.querySelector('input[type="email"]').value.trim();
      const password = this.querySelector('input[type="password"]').value;
      
      let users = JSON.parse(localStorage.getItem('bb_users')) || [];
      const userExists = users.find(u => u.email === email);
      
      if (userExists) {
        alert("An account with this email already exists. Please log in.");
        return;
      }
      
      users.push({ name, email, password });
      localStorage.setItem('bb_users', JSON.stringify(users));
      
      const btn = this.querySelector('button');
      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Account Created!';
      btn.classList.add('btn-success');
      
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1000);
    });
  }

  // Handle Login
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = this.querySelector('input[type="email"]').value.trim();
      const password = this.querySelector('input[type="password"]').value;
      
      let users = JSON.parse(localStorage.getItem('bb_users')) || [];
      const user = users.find(u => u.email === email && u.password === password);
      
      // Existing error messages
      const existingError = document.getElementById('loginError');
      if (existingError) existingError.remove();
      
      if (!user) {
        const errorMsg = document.createElement('div');
        errorMsg.id = 'loginError';
        errorMsg.className = 'text-danger small mt-2 fw-medium mb-3 text-center';
        errorMsg.textContent = "Incorrect email or password.";
        this.querySelector('button').before(errorMsg);
        
        const inputs = this.querySelectorAll('input.form-control');
        inputs.forEach(input => {
          input.classList.add('border-danger');
          input.addEventListener('input', () => {
            input.classList.remove('border-danger');
            const err = document.getElementById('loginError');
            if(err) err.remove();
          }, {once: true});
        });
        return;
      }
      
      // Success
      localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
      const btn = this.querySelector('button');
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Logging in...';
      
      setTimeout(() => {
        const urlParams = new URLSearchParams(window.location.search); const redirect = urlParams.get("redirect") || "collections.html"; window.location.href = redirect;
      }, 800);
    });
  }

  // Profile Page Logic
  const profileGreeting = document.getElementById('profile-greeting');
  if (profileGreeting && currentUser) {
    profileGreeting.textContent = `Welcome, ${currentUser.name}!`;
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    
    // Show stats
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];
    document.getElementById('profile-cart-count').textContent = cartItems.reduce((t, i) => t + i.qty, 0);
    document.getElementById('profile-wishlist-count').textContent = wishlistItems.length;
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
      });
    }
  } else if (profileGreeting && !currentUser) {
    // If on profile page but not logged in, boot to login
    window.location.href = 'login.html';
  }
});

