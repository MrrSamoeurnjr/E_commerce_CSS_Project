

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");
if (cartCount) {
    cartCount.innerText = cart.length;
}


const container = document.getElementById("cart-items");
if (container) {
    // let total = 0;

    // cart.forEach((item, index) => {
    //     total += item.price;

    //     container.innerHTML += `
    //         <tr>
    //             <td class="product-info-cell">
    //                 <img src="${item.image}">
    //                 <span>${item.name}</span>
    //             </td>
    //             <td>$${item.price}</td>
    //             <td>1</td>
    //             <td>$${item.price}</td>
    //         </tr>
    //     `;
    // });

    // const totalElement = document.querySelector(".grand-total strong");
    // if (totalElement) {
    //     totalElement.innerText = "$" + total;
    // }
       container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        container.innerHTML += `
            <tr>
                <td class="product-info-cell">
                    <img src="${item.image}">
                    <span>${item.name}</span>
                </td>
                <td>$${item.price}</td>
                <td>
                    <input type="number" min="1" value="${item.quantity}" 
                    onchange="updateQuantity(${index}, this.value)">
                </td>
                <td>$${itemTotal.toFixed(2)}</td>
                <td><button onclick="removeItem(${index})">Remove</button></td>
            </tr>
        `;
    });

    document.querySelector(".grand-total strong").innerText = "$" + total.toFixed(2);
}


function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
}


function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}


const checkoutForm = document.querySelector(".checkout-form");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Order placed successfully!");
    });
}



const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const products = document.querySelectorAll(".product-card");

if (searchInput && categoryFilter && products.length > 0) {

    function filterProducts() {
        let searchValue = searchInput.value.toLowerCase();
        let selectedCategory = categoryFilter.value;

        products.forEach(product => {
            let name = product.querySelector("h3").innerText.toLowerCase();
            let category = product.getAttribute("data-category");

            let matchSearch = name.includes(searchValue);
            let matchCategory = selectedCategory === "all" || category === selectedCategory;

            product.style.display = (matchSearch && matchCategory) ? "block" : "none";
        });
    }

    searchInput.addEventListener("keyup", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);
}



const sortPrice = document.getElementById("sortPrice");
const productContainer = document.querySelector(".products-container");

if (sortPrice && productContainer) {

    sortPrice.addEventListener("change", function () {
        let productsArray = Array.from(document.querySelectorAll(".product-card"));

        productsArray.sort((a, b) => {
            let priceA = parseFloat(a.getAttribute("data-price"));
            let priceB = parseFloat(b.getAttribute("data-price"));

            if (sortPrice.value === "low") {
                return priceA - priceB;
            } else if (sortPrice.value === "high") {
                return priceB - priceA;
            } else {
                return 0;
            }
        });

        productContainer.innerHTML = "";
        productsArray.forEach(product => {
            productContainer.appendChild(product);
        });
    });
}



const toggleBtn = document.getElementById("darkModeToggle");

if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
}


if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "enabled");
            toggleBtn.innerText = "☀️ Light";
        } else {
            localStorage.setItem("darkMode", "disabled");
            toggleBtn.innerText = "🌙 Dark";
        }
    });
}



const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("regName").value;
        let email = document.getElementById("regEmail").value;
        let password = document.getElementById("regPassword").value;

        let user = { name, email, password };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registered successfully!");
        window.location.href = "login.html";
    });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let savedUser = JSON.parse(localStorage.getItem("user"));

        if (savedUser && email === savedUser.email && password === savedUser.password) {
            localStorage.setItem("loggedIn", "true");
            alert("Login successful!");
            window.location.href = "index.html";
        } else {
            alert("Invalid email or password");
        }
    });
}


const loginLink = document.getElementById("loginLink");
const userInfo = document.getElementById("userInfo");
const logoutBtn = document.getElementById("logoutBtn");

let savedUser = JSON.parse(localStorage.getItem("user"));
let isLoggedIn = localStorage.getItem("loggedIn");

if (savedUser && isLoggedIn === "true") {
    if (loginLink) loginLink.style.display = "none";

    if (userInfo) {
        userInfo.style.display = "inline";
        userInfo.innerText = "Hello, " + savedUser.name;
    }

    if (logoutBtn) logoutBtn.style.display = "inline-block";
}


function logout() {
    localStorage.removeItem("loggedIn");
    location.reload();
}




if (window.location.pathname.includes("checkout.html")) {
    let isLoggedIn = localStorage.getItem("loggedIn");

    if (isLoggedIn !== "true") {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}

const checkoutSummary = document.getElementById("checkout-summary");

if (checkoutSummary) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;
    let html = "";

    cart.forEach(item => {
        total += item.price;
        html += `<p>${item.name} — $${item.price}</p>`;
    });

    checkoutSummary.innerHTML = `
        <h2>Order Summary</h2>
        ${html}
        <hr>
        <p>Total: <strong>$${total}</strong></p>
    `;
}


if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(e) {
        e.preventDefault();

        localStorage.removeItem("cart");

        alert("Order placed successfully!");
        window.location.href = "order_success.html";
    });
}


if (container && cart.length === 0) {
    container.innerHTML = "<tr><td colspan='4'>Your cart is empty</td></tr>";
}

const checkoutForms = document.querySelector(".checkout-form");

if (checkoutForms) {
    checkoutForms.addEventListener("submit", function(e) {
        e.preventDefault();

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let savedUser = JSON.parse(localStorage.getItem("user"));

        let total = 0;
        cart.forEach(item => total += item.price);

        let orders = JSON.parse(localStorage.getItem("orders")) || [];

        orders.push({
            user: savedUser ? savedUser.name : "Guest",
            items: cart,
            total: total,
            date: new Date().toLocaleString()
        });

        localStorage.setItem("orders", JSON.stringify(orders));

    
        localStorage.removeItem("cart");

        alert("Order placed successfully!");
        window.location.href = "order_success.html";
    });
}

// const ordersContainer = document.getElementById("orders-container");

// if (ordersContainer) {
//     // let orders = JSON.parse(localStorage.getItem("orders")) || [];

//     // function renderOrders() {
//     //     ordersContainer.innerHTML = "";

//     //     if (orders.length === 0) {
//     //         ordersContainer.innerHTML = "<p>No orders found.</p>";
//     //         return;
//     //     }

//     //     orders.forEach((order, orderIndex) => {
//     //         let itemsHTML = "";
//     //         let total = 0;

//     //         order.items.forEach(item => {
//     //             let itemTotal = item.price * item.quantity;
//     //             total += itemTotal;
//     //             itemsHTML += `<li>${item.name} - $${item.price} × ${item.quantity} = $${itemTotal.toFixed(2)}</li>`;
//     //         });

//     //         // Default status if not set
//     //         if (!order.status) order.status = "Pending";

//     //         ordersContainer.innerHTML += `
//     //             <div class="order-card" style="background:white; padding:20px; margin-bottom:20px; border-radius:10px;">
//     //                 <h3>Order by: ${order.user}</h3>
//     //                 <p><strong>Date:</strong> ${order.date}</p>
//     //                 <ul>${itemsHTML}</ul>
//     //                 <p><strong>Total:</strong> $${total.toFixed(2)}</p>
//     //                 <p>
//     //                     <strong>Status:</strong> 
//     //                     <span id="status-${orderIndex}">${order.status}</span>
//     //                     <button onclick="toggleStatus(${orderIndex})">Toggle Status</button>
//     //                 </p>
//     //                 <button onclick="deleteOrder(${orderIndex})" style="background:red; color:white; padding:5px 10px; border:none; border-radius:5px;">Delete Order</button>
//     //             </div>
//     //         `;
//     //     });
//      let orders = JSON.parse(localStorage.getItem("orders")) || [];

//     function renderOrders() {
//         ordersContainer.innerHTML = "";

//         if (orders.length === 0) {
//             ordersContainer.innerHTML = "<p>No orders found.</p>";
//             return;
//         }

//         orders.forEach((order, orderIndex) => {
//             let itemsHTML = "";
//             let total = 0;

//             order.items.forEach(item => {
//                 let price = parseFloat(item.price);         // FIX: convert price to number
//                 let qty = parseInt(item.quantity);

//                 let itemTotal = price * qty;
//                 total += itemTotal;

//                 // FIX: show product image
//                 itemsHTML += `
//                     <li style="margin-bottom:10px;display:flex;align-items:center;gap:10px;">
//                         <img src="${item.image}" style="width:60px;height:60px;object-fit:cover;border-radius:5px;">
//                         <span>${item.name} - $${price} × ${qty} = $${itemTotal.toFixed(2)}</span>
//                     </li>
//                 `;
//             });

//             if (!order.status) order.status = "Pending";

//             ordersContainer.innerHTML += `
//                 <div class="order-card" style="background:white; padding:20px; margin-bottom:20px; border-radius:10px;">
//                     <h3>Order by: ${order.user}</h3>
//                     <p><strong>Date:</strong> ${order.date}</p>

//                     <ul>${itemsHTML}</ul>

//                     <p><strong>Total:</strong> $${total.toFixed(2)}</p>

//                     <p>
//                         <strong>Status:</strong> 
//                         <span id="status-${orderIndex}">${order.status}</span>
//                         <button onclick="toggleStatus(${orderIndex})">Toggle Status</button>
//                     </p>

//                     <button onclick="deleteOrder(${orderIndex})"
//                         style="background:red; color:white; padding:5px 10px; border:none; border-radius:5px;">
//                         Delete Order
//                     </button>
//                 </div>
//             `;
//         });
//     }

//     function toggleStatus(orderIndex) {
//         orders[orderIndex].status = orders[orderIndex].status === "Pending" ? "Delivered" : "Pending";
//         localStorage.setItem("orders", JSON.stringify(orders));
//         renderOrders();
//     }

//     function deleteOrder(orderIndex) {
//         if (confirm("Are you sure you want to delete this order?")) {
//             orders.splice(orderIndex, 1);
//             localStorage.setItem("orders", JSON.stringify(orders));
//             renderOrders();
//         }
//     }

//     // Initial render
//     renderOrders();
// }


// =========================
// SHOW ORDERS PAGE
// =========================

const ordersContainer = document.getElementById("orders-container");

if (ordersContainer) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    function renderOrders() {
        ordersContainer.innerHTML = "";

        if (orders.length === 0) {
            ordersContainer.innerHTML = "<p>No orders found.</p>";
            return;
        }

        orders.forEach((order, orderIndex) => {
            let itemsHTML = "";
            let total = 0;

            order.items.forEach(item => {
                let qty = item.quantity ? parseInt(item.quantity) : 1;
                let price = parseFloat(item.price);

                let itemTotal = qty * price;
                total += itemTotal;

                itemsHTML += `
                    <li style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                        <img src="${item.image}" 
                             style="width:60px;height:60px;border-radius:5px;object-fit:cover;">
                        <span>${item.name || item.title} — $${price} × ${qty} = 
                        <strong>$${itemTotal.toFixed(2)}</strong></span>
                    </li>
                `;
            });

            if (!order.status) order.status = "Pending";

            ordersContainer.innerHTML += `
                <div class="order-card" 
                     style="background:white;padding:20px;border-radius:10px;margin-bottom:20px;">

                    <h3>Order by: ${order.user}</h3>
                    <p><strong>Date:</strong> ${order.date}</p>

                    <ul>${itemsHTML}</ul>

                    <p><strong>Total:</strong> $${total.toFixed(2)}</p>

                    <p>
                        <strong>Status:</strong>
                        <span id="status-${orderIndex}">${order.status}</span>
                        <button onclick="toggleStatus(${orderIndex})">
                            Toggle Status
                        </button>
                    </p>

                    <button onclick="deleteOrder(${orderIndex})"
                        style="background:red;color:white;padding:6px 12px;
                               border:none;border-radius:4px;">
                        Delete Order
                    </button>
                </div>
            `;
        });
    }

    window.toggleStatus = function(orderIndex) {
        orders[orderIndex].status =
            orders[orderIndex].status === "Pending" ? "Delivered" : "Pending";

        localStorage.setItem("orders", JSON.stringify(orders));
        renderOrders();
    };

    window.deleteOrder = function(orderIndex) {
        if (confirm("Delete this order?")) {
            orders.splice(orderIndex, 1);
            localStorage.setItem("orders", JSON.stringify(orders));
            renderOrders();
        }
    };

    renderOrders();
}



const productContainers = document.getElementById("products-container");
const loadMoreBtn = document.getElementById("loadMoreBtn");
if (productContainers) {

  
    let allProducts = [];
    let visibleCount = 6; // show 6 first

    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {

            allProducts = data;
            renderProducts();

        })
        .catch(() => {
            productContainers.innerHTML = "<p>Failed to load products</p>";
        });

    function renderProducts() {
        productContainers.innerHTML = "";

        let visibleProducts = allProducts.slice(0, visibleCount);

        visibleProducts.forEach(product => {
            productContainers.innerHTML += `
                 <div class="product-card" 
         data-category="${product.category}" 
         data-price="${product.price}"
         onclick="viewProduct(${product.id})">

        <img src="${product.image}" alt="">
        <h3>${product.title.substring(0, 20)}</h3>
        <p class="price">$${product.price}</p>

        <button class="btn-small" onclick='addToCart({
            name: "${product.title}",
            price: ${product.price},
            image: "${product.image}"
        }); event.stopPropagation();'>
            Add to Cart
        </button>

    </div>
            `;
        });

        // Hide button if no more products
        if (visibleCount >= allProducts.length) {
            loadMoreBtn.style.display = "none";
        }

        // Re-enable filters after render
        setupFilters();
    }

    // Load more click
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", () => {
            visibleCount += 3; // load 3 more each click
            renderProducts();
        });
    }
}


function setupFilters() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const products = document.querySelectorAll(".product-card");

    function filterProducts() {
        let searchValue = searchInput.value.toLowerCase();
        let selectedCategory = categoryFilter.value;

        products.forEach(product => {
            let name = product.querySelector("h3").innerText.toLowerCase();
            let category = product.getAttribute("data-category");

            let matchSearch = name.includes(searchValue);
            let matchCategory = selectedCategory === "all" || category.includes(selectedCategory);

            product.style.display = (matchSearch && matchCategory) ? "block" : "none";
        });
    }

    searchInput.addEventListener("keyup", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);
}

function viewProduct(id) {
    window.location.href = "product.html?id=" + id;
}


const productDetail = document.getElementById("product-detail");

if (productDetail) {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    if (productId) {
        fetch(`https://fakestoreapi.com/products/${productId}`)
            .then(res => res.json())
            .then(product => {

                productDetail.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}">
                    </div>

                    <div class="product-info">
                        <h1>${product.title}</h1>
                        <p class="detail-price">$${product.price}</p>
                        <p class="description">${product.description}</p>

                        <div class="quantity">
                            <label>Quantity:</label>
                            <input type="number" id="productQuantity" value="1" min="1">
                        </div>

                        <button class="btn" id="addToCartBtn">
                            Add to Cart
                        </button>
                    </div>
                `;

                // Add to cart with quantity
                const addBtn = document.getElementById("addToCartBtn");
                const qtyInput = document.getElementById("productQuantity");

                addBtn.addEventListener("click", () => {
                    const quantity = parseInt(qtyInput.value);
                    const productData = {
                        id: product.id,
                        name: product.title,
                        price: product.price,
                        image: product.image,
                        quantity: quantity
                    };

                    // Check if product already in cart
                    let cart = JSON.parse(localStorage.getItem("cart")) || [];
                    const existingIndex = cart.findIndex(p => p.id === product.id);

                    if (existingIndex > -1) {
                        // Update quantity if exists
                        cart[existingIndex].quantity += quantity;
                    } else {
                        cart.push(productData);
                    }

                    localStorage.setItem("cart", JSON.stringify(cart));
                    document.getElementById("cart-count").innerText = cart.length;
                    alert("Product added to cart!");
                });
            })
            .catch(() => {
                productDetail.innerHTML = "<p>Failed to load product</p>";
            });
    }
}



const featuredContainer = document.getElementById("featured-products");

if (featuredContainer) {

    fetch("https://fakestoreapi.com/products?limit=3")
        .then(res => res.json())
        .then(data => {

            featuredContainer.innerHTML = "";

            data.forEach(product => {
                featuredContainer.innerHTML += `
                    <div class="card" onclick="viewProduct(${product.id})">
                        <img src="${product.image}" alt="">
                        <h3>${product.title.substring(0, 20)}</h3>
                        <p>$${product.price}</p>

                        <button class="btn-small" onclick='addToCart({
                            name: "${product.title}",
                            price: ${product.price},
                            image: "${product.image}"
                        }); event.stopPropagation();'>
                            Add to Cart
                        </button>
                    </div>
                `;
            });

        })
        .catch(() => {
            featuredContainer.innerHTML = "<p>Failed to load products</p>";
        });
}

function viewProduct(id) {
    window.location.href = "product.html?id=" + id;
}

const categoryFilters = document.getElementById("categoryFilter");
if (categoryFilters) {

    fetch("https://fakestoreapi.com/products/categories")
        .then(res => res.json())
        .then(categories => {

            categories.forEach(cat => {
                categoryFilters.innerHTML += `
                    <option value="${cat}">${cat}</option>
                `;
            });

        })
        .catch(() => {
            console.log("Failed to load categories");
        });
}


const relatedContainer = document.getElementById("related-products");

if (productDetail && relatedContainer) {

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    if (productId) {

        fetch(`https://fakestoreapi.com/products/${productId}`)
            .then(res => res.json())
            .then(product => {

                // Now get products from SAME category
                fetch(`https://fakestoreapi.com/products/category/${product.category}`)
                    .then(res => res.json())
                    .then(related => {

                        relatedContainer.innerHTML = "";

                        related
                            .filter(item => item.id != productId) // exclude current product
                            .slice(0, 4) // show only 4
                            .forEach(item => {

                                relatedContainer.innerHTML += `
                                    <div class="card" onclick="viewProduct(${item.id})">
                                        <img src="${item.image}">
                                        <h3>${item.title.substring(0, 20)}</h3>
                                        <p>$${item.price}</p>

                                        <button class="btn-small" onclick='addToCart({
                                            name: "${item.title}",
                                            price: ${item.price},
                                            image: "${item.image}"
                                        }); event.stopPropagation();'>
                                            Add to Cart
                                        </button>
                                    </div>
                                `;
                            });

                    });

            });
    }
}


const productDetail_card_quantity = document.getElementById("product-detail");

if (productDetail_card_quantity) {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    if (productId) {
        fetch(`https://fakestoreapi.com/products/${productId}`)
            .then(res => res.json())
            .then(product => {

                productDetail_card_quantity.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}">
                    </div>

                    <div class="product-info">
                        <h1>${product.title}</h1>
                        <p class="detail-price">$${product.price}</p>
                        <p class="description">${product.description}</p>

                        <div class="quantity">
                            <label>Quantity:</label>
                            <input type="number" id="productQuantity" value="1" min="1">
                        </div>
                        <button class="btn" id="addToCartBtn">
                            Add to Cart
                        </button>
                    </div>
                `;

                // Add to cart with quantity
                const addBtn = document.getElementById("addToCartBtn");
                const qtyInput = document.getElementById("productQuantity");

                addBtn.addEventListener("click", () => {
                    const quantity = parseInt(qtyInput.value);
                    const productData = {
                        id: product.id,
                        name: product.title,
                        price: product.price,
                        image: product.image,
                        quantity: quantity
                    };

                    // Check if product already in cart
                    let cart = JSON.parse(localStorage.getItem("cart")) || [];
                    const existingIndex = cart.findIndex(p => p.id === product.id);

                    if (existingIndex > -1) {
                        // Update quantity if exists
                        cart[existingIndex].quantity += quantity;
                    } else {
                        cart.push(productData);
                    }

                    localStorage.setItem("cart", JSON.stringify(cart));
                    document.getElementById("cart-count").innerText = cart.length;
                    alert("Product added to cart!");
                });
            })
            .catch(() => {
                productDetail.innerHTML = "<p>Failed to load product</p>";
            });
    }
}

function updateQuantity(index, value) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity = parseInt(value);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload(); // re-render cart
}


function addToCart(product) {
    // let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // // SAFETY: ensure product has id
    // if (!product.id) {
    //     product.id = Date.now(); // fallback unique id
    // }

    // const existingIndex = cart.findIndex(p => p.id === product.id);

    // if (existingIndex > -1) {
    //     cart[existingIndex].quantity += product.quantity || 1;
    // } else {
    //     cart.push({
    //         ...product,
    //         quantity: product.quantity || 1
    //     });
    // }

    // localStorage.setItem("cart", JSON.stringify(cart));

    // const cartCount = document.getElementById("cart-count");
    // if (cartCount) {
    //     cartCount.innerText = cart.length;
    // }
    // alert("✅ Added to cart!");
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = cart.findIndex(p => p.id === product.id);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += product.quantity || 1;
    } else {
        cart.push({
            ...product,
            quantity: product.quantity || 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartUI();

    // 🔥 Bounce animation
    const floatingCart = document.querySelector(".floating-cart");
    if (floatingCart) {
        floatingCart.classList.add("bounce");
        setTimeout(() => floatingCart.classList.remove("bounce"), 400);
    }
    showToast("✅ Added to cart!");
}

function renderCart() {
    const container = document.getElementById("cart-items");
    if (!container) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<tr><td colspan='5'>Your cart is empty</td></tr>";
        updateSummary(0);
        return;
    }

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        container.innerHTML += `
            <tr>
                <td class="product-info-cell">
                    <img src="${item.image}">
                    <span>${item.name}</span>
                </td>
                <td>$${item.price}</td>
                <td>
                    <input type="number" min="1" value="${item.quantity}" 
                        onchange="changeQty(${index}, this.value)">
                </td>
                <td>$${itemTotal.toFixed(2)}</td>
                <td>
                    <button onclick="removeItem(${index})">❌</button>
                </td>
            </tr>
        `;
    });

    updateSummary(total);
}

function updateSummary(total) {
    const totalElement = document.querySelector(".grand-total strong");
    if (totalElement) {
        totalElement.innerText = "$" + total.toFixed(2);
    }

    const cartCount = document.getElementById("cart-count");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}

function changeQty(index, qty) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity = parseInt(qty);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart(); // 🔥 re-render instantly
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart(); // 🔥 re-render instantly
}

renderCart();


document.querySelector(".checkout-form").addEventListener("submit", function(event) {
    event.preventDefault(); // stop refresh

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let newOrder = {
        id: Date.now(),
        user: localStorage.getItem("loggedUser") || "Guest",
        date: new Date().toLocaleString(),
        status: "Pending",
        items: cart,   // 🔥 include all items
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    window.location.href = "order_success.html";
});

function loadCheckoutSummary() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let summary = document.getElementById("checkout-summary");

    if (cart.length === 0) {
        summary.innerHTML = "<h2>Order Summary</h2><p>Your cart is empty.</p>";
        return;
    }

    let subtotal = 0;
    let html = "<h2>Order Summary</h2>";

    cart.forEach(item => {
        let lineTotal = item.price * item.quantity;
        subtotal += lineTotal;

        html += `
            <p>${item.title} × ${item.quantity} — $${lineTotal.toFixed(2)}</p>
        `;
    });

    let shipping = 10;
    let total = subtotal + shipping;

    html += `
        <hr>
        <p>Subtotal: <strong>$${subtotal.toFixed(2)}</strong></p>
        <p>Shipping: <strong>$${shipping.toFixed(2)}</strong></p>
        <p class="grand-total">Total: <strong>$${total.toFixed(2)}</strong></p>
    `;

    summary.innerHTML = html;
}

loadCheckoutSummary();

// Save order
document.querySelector(".checkout-form").addEventListener("submit", function(e){
    e.preventDefault();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let order = {
        id: Date.now(),
        items: cart,
        total: subtotal,
        status: "Pending",
        date: new Date().toLocaleString(),
        customer: document.querySelector("input[placeholder='John Doe']").value
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart"); // clear cart
    window.location.href = "order-success.html";
});


















