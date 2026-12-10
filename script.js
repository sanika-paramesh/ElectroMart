// ELECTROMART - MAIN JAVASCRIPT

const products = [
  {id:1,name:"iPhone 16",brand:"Apple",category:"Mobiles",price:69900,icon:"📱",desc:"128GB storage, premium camera"},
  {id:2,name:"Samsung Galaxy S25",brand:"Samsung",category:"Mobiles",price:74999,icon:"📱",desc:"AMOLED display and powerful performance"},
  {id:3,name:"OnePlus 13",brand:"OnePlus",category:"Mobiles",price:69999,icon:"📱",desc:"Fast charging and smooth display"},
  {id:4,name:"Google Pixel 9",brand:"Google",category:"Mobiles",price:64999,icon:"📱",desc:"Smart photography and clean Android"},
  {id:5,name:"Redmi Note 14",brand:"Xiaomi",category:"Mobiles",price:17999,icon:"📱",desc:"Stylish design and great battery"},
  {id:6,name:"HP Pavilion 15",brand:"HP",category:"Laptops",price:58999,icon:"💻",desc:"Everyday laptop for work and study"},
  {id:7,name:"Dell Inspiron 14",brand:"Dell",category:"Laptops",price:62999,icon:"💻",desc:"Reliable performance and sleek design"},
  {id:8,name:"MacBook Air M3",brand:"Apple",category:"Laptops",price:99900,icon:"💻",desc:"Lightweight laptop with powerful chip"},
  {id:9,name:"Lenovo IdeaPad Slim",brand:"Lenovo",category:"Laptops",price:49999,icon:"💻",desc:"Slim laptop for everyday productivity"},
  {id:10,name:"ASUS Vivobook 15",brand:"ASUS",category:"Laptops",price:55999,icon:"💻",desc:"Beautiful display and fast performance"},
  {id:11,name:"boAt Airdopes 141",brand:"boAt",category:"Headphones",price:1299,icon:"🎧",desc:"Wireless earbuds with long battery life"},
  {id:12,name:"JBL Tune 770NC",brand:"JBL",category:"Headphones",price:5999,icon:"🎧",desc:"Wireless noise cancelling headphones"},
  {id:13,name:"Sony WH-CH520",brand:"Sony",category:"Headphones",price:4499,icon:"🎧",desc:"Comfortable wireless headphones"},
  {id:14,name:"Noise Buds VS104",brand:"Noise",category:"Headphones",price:1199,icon:"🎵",desc:"Compact earbuds with clear sound"},
  {id:15,name:"OnePlus Buds 3",brand:"OnePlus",category:"Headphones",price:5499,icon:"🎧",desc:"Premium audio and noise cancellation"},
  {id:16,name:"JBL Flip 6",brand:"JBL",category:"Speakers",price:9999,icon:"🔊",desc:"Portable waterproof Bluetooth speaker"},
  {id:17,name:"boAt Stone 350",brand:"boAt",category:"Speakers",price:1499,icon:"🔊",desc:"Compact speaker with powerful sound"},
  {id:18,name:"Sony SRS-XB100",brand:"Sony",category:"Speakers",price:3999,icon:"🔊",desc:"Portable speaker with rich bass"},
  {id:19,name:"Portronics SoundDrum",brand:"Portronics",category:"Speakers",price:1799,icon:"🔈",desc:"Wireless speaker for everyday use"},
  {id:20,name:"Apple Watch SE",brand:"Apple",category:"Smartwatches",price:24900,icon:"⌚",desc:"Fitness tracking and smart notifications"},
  {id:21,name:"Samsung Galaxy Watch 7",brand:"Samsung",category:"Smartwatches",price:29999,icon:"⌚",desc:"Smart health and fitness features"},
  {id:22,name:"Noise ColorFit Pro",brand:"Noise",category:"Smartwatches",price:2499,icon:"⌚",desc:"Stylish smartwatch with fitness tracking"},
  {id:23,name:"Apple iPad 10th Gen",brand:"Apple",category:"Tablets",price:34900,icon:"📲",desc:"Large display for work and entertainment"},
  {id:24,name:"Samsung Galaxy Tab S9",brand:"Samsung",category:"Tablets",price:44999,icon:"📲",desc:"Premium tablet with vibrant display"},
  {id:25,name:"Canon EOS 1500D",brand:"Canon",category:"Cameras",price:39999,icon:"📷",desc:"DSLR camera for photography beginners"},
  {id:26,name:"Sony Alpha ZV-E10",brand:"Sony",category:"Cameras",price:59990,icon:"📸",desc:"Mirrorless camera for content creators"},
  {id:27,name:"boAt Wave Smartwatch",brand:"boAt",category:"Smartwatches",price:1799,icon:"⌚",desc:"Everyday smartwatch with a bright display"}
];

const categories = [
  ["Mobiles","📱"],["Laptops","💻"],["Headphones","🎧"],
  ["Speakers","🔊"],["Smartwatches","⌚"],["Tablets","📲"],["Cameras","📷"]
];

const read = key => {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
};
const save = (key,value) => localStorage.setItem(key,JSON.stringify(value));
const money = value => "₹" + value.toLocaleString("en-IN");
const findProduct = id => products.find(p => p.id === Number(id));

let cart = read("emCart");
let wishlist = read("emWishlist");
let compare = read("emCompare");

function updateHeader() {
  const header = document.getElementById("header");
  if(!header) return;

  const user = localStorage.getItem("emUser");

  header.innerHTML = `
    <nav class="navbar">
      <a href="index.html" class="logo">Electro<span>Mart.</span> ♡</a>
      <div class="nav-links">
        <a href="index.html">Home</a>
        <a href="products.html">Products</a>
        <a href="compare.html">Compare</a>
        <a href="wishlist.html">Wishlist</a>
        <a href="cart.html">Cart</a>
      </div>
      <div class="nav-actions">
        <a href="login.html">${user ? "Hi, "+escapeHTML(user.split("@")[0]) : "Login"}</a>
        <a href="cart.html">🛒 <span class="cart-count">${cart.reduce((s,x)=>s+x.qty,0)}</span></a>
      </div>
    </nav>`;
}

function updateFooter() {
  const footer = document.getElementById("footer");
  if(footer) footer.innerHTML = `
    <div class="logo">ElectroMart ♡</div>
    <p>Your favourite destination for smart technology.</p>
    <p>© 2026 ElectroMart. All rights reserved.</p>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function productCard(p) {
  const liked = wishlist.includes(p.id);
  const compared = compare.includes(p.id);
  return `
    <article class="product-card">
      <button class="heart-btn" onclick="toggleWishlist(${p.id})" aria-label="Add to wishlist">${liked?"❤️":"♡"}</button>
      <div class="product-art">${p.icon}</div>
      <div class="product-category">${p.category} · ${p.brand}</div>
      <h3>${p.name}</h3>
      <p class="product-desc">${p.desc}</p>
      <div class="price">${money(p.price)}</div>
      <div class="product-actions">
        <button class="btn btn-small" onclick="addToCart(${p.id})">Add to cart</button>
        <button class="btn btn-small btn-outline" onclick="toggleCompare(${p.id})">${compared?"Added ✓":"Compare"}</button>
      </div>
    </article>`;
}

function showProducts(list,elementId) {
  const element = document.getElementById(elementId);
  if(!element) return;
  element.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<div class="empty-state"><span>🔎</span><h3>No products found</h3><p>Try another search or category.</p></div>`;
}

function renderCategories() {
  const element = document.getElementById("homeCategories");
  if(!element) return;
  element.innerHTML = categories.map(([name,icon])=>`
    <a class="category-card" href="products.html?category=${encodeURIComponent(name)}">
      <span class="category-icon">${icon}</span><strong>${name}</strong>
    </a>`).join("");
}

function renderHome() {
  renderCategories();
  showProducts(products.slice(0,8),"featuredProducts");
}

function renderProductPage() {
  const search = document.getElementById("searchInput");
  const category = document.getElementById("categoryFilter");
  const sort = document.getElementById("sortFilter");
  if(!search || !category || !sort) return;

  const requested = new URLSearchParams(location.search).get("category");
  if(requested && categories.some(c=>c[0]===requested)) category.value=requested;

  function filter() {
    let list = products.filter(p => {
      const matchText = `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search.value.toLowerCase());
      return matchText && (category.value==="All" || p.category===category.value);
    });
    if(sort.value==="low") list.sort((a,b)=>a.price-b.price);
    if(sort.value==="high") list.sort((a,b)=>b.price-a.price);
    if(sort.value==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
    document.getElementById("resultCount").textContent = `${list.length} products found`;
    showProducts(list,"allProducts");
  }
  search.addEventListener("input",filter);
  category.addEventListener("change",filter);
  sort.addEventListener("change",filter);
  filter();
}

function addToCart(id) {
  const item=cart.find(x=>x.id===id);
  if(item) item.qty++;
  else cart.push({id,qty:1});
  save("emCart",cart);
  updateHeader();
  alert("Product added to your cart! 🛍️");
}

function toggleWishlist(id) {
  wishlist = wishlist.includes(id)
    ? wishlist.filter(x=>x!==id)
    : [...wishlist,id];
  save("emWishlist",wishlist);
  updateHeader();
  if(document.body.dataset.page==="wishlist") renderWishlist();
  else refreshProductLists();
}

function refreshProductLists() {
  const page=document.body.dataset.page;
  if(page==="products") renderProductPage();
  if(page==="home") renderHome();
}

function renderWishlist() {
  showProducts(wishlist.map(findProduct).filter(Boolean),"wishlistProducts");
}

function toggleCompare(id) {
  if(compare.includes(id)) {
    compare=compare.filter(x=>x!==id);
  } else if(compare.length>=3) {
    alert("You can compare a maximum of 3 products.");
    return;
  } else {
    compare.push(id);
  }
  save("emCompare",compare);
  refreshProductLists();
  if(document.body.dataset.page==="compare") renderCompare();
}

function renderCompare() {
  const el=document.getElementById("compareContent");
  if(!el) return;
  const items=compare.map(findProduct).filter(Boolean);
  if(!items.length) {
    el.innerHTML=`<div class="empty-state"><span>⚖️</span><h3>No products to compare</h3><p>Go to Products and select up to three items.</p><a class="btn" href="products.html">Browse products</a></div>`;
    return;
  }
  el.innerHTML=`
    <table class="compare-table">
      <tr><th>Feature</th>${items.map(p=>`<th>${p.name}</th>`).join("")}</tr>
      <tr><td>Product</td>${items.map(p=>`<td>${p.icon}</td>`).join("")}</tr>
      <tr><td>Brand</td>${items.map(p=>`<td>${p.brand}</td>`).join("")}</tr>
      <tr><td>Category</td>${items.map(p=>`<td>${p.category}</td>`).join("")}</tr>
      <tr><td>Description</td>${items.map(p=>`<td>${p.desc}</td>`).join("")}</tr>
      <tr><td>Price</td>${items.map(p=>`<td><strong>${money(p.price)}</strong></td>`).join("")}</tr>
      <tr><td>Action</td>${items.map(p=>`<td><button class="btn btn-small" onclick="addToCart(${p.id})">Add to cart</button><br><button class="remove-btn" onclick="toggleCompare(${p.id})">Remove</button></td>`).join("")}</tr>
    </table>`;
}

function renderCart() {
  const el=document.getElementById("cartContent");
  if(!el) return;
  cart=cart.filter(x=>findProduct(x.id));
  save("emCart",cart);

  if(!cart.length) {
    el.innerHTML=`<div class="empty-state"><span>🛒</span><h3>Your cart is empty</h3><p>Let's find something you love!</p><a href="products.html" class="btn">Start shopping</a></div>`;
    return;
  }

  const total=cart.reduce((sum,x)=>sum+findProduct(x.id).price*x.qty,0);
  el.innerHTML=`
    <div class="cart-layout">
      <div>${cart.map(x=>{
        const p=findProduct(x.id);
        return `<div class="cart-item">
          <div class="product-art">${p.icon}</div>
          <div class="cart-info"><strong>${p.name}</strong><p>${money(p.price)} each</p></div>
          <div class="quantity">
            <button onclick="changeQty(${p.id},-1)">−</button>
            <strong>${x.qty}</strong>
            <button onclick="changeQty(${p.id},1)">+</button>
          </div>
          <button class="remove-btn" onclick="removeCart(${p.id})">Remove</button>
        </div>`;
      }).join("")}</div>
      <div class="summary-card">
        <h3>Order summary</h3>
        <div class="summary-line"><span>Subtotal</span><strong>${money(total)}</strong></div>
        <div class="summary-line"><span>Delivery</span><strong>FREE</strong></div>
        <div class="summary-line summary-total"><span>Total</span><span>${money(total)}</span></div>
        <button class="btn full-btn" onclick="checkout()">Proceed to checkout →</button>
      </div>
    </div>`;
}

function changeQty(id,change) {
  const item=cart.find(x=>x.id===id);
  if(!item) return;
  item.qty+=change;
  if(item.qty<=0) cart=cart.filter(x=>x.id!==id);
  save("emCart",cart);
  updateHeader();
  renderCart();
}

function removeCart(id) {
  cart=cart.filter(x=>x.id!==id);
  save("emCart",cart);
  updateHeader();
  renderCart();
}

function checkout() {
  if(!localStorage.getItem("emUser")) {
    alert("Please log in before placing your order.");
    location.href="login.html";
    return;
  }
  const total=cart.reduce((s,x)=>s+findProduct(x.id).price*x.qty,0);
  const name=prompt("Enter your full name:");
  if(!name || !name.trim()) return;
  const address=prompt("Enter your delivery address:");
  if(!address || !address.trim()) return;
  if(!confirm(`Confirm your demo order of ${money(total)}?`)) return;

  const order={name:name.trim(),address:address.trim(),total,items:cart,date:new Date().toLocaleString()};
  const orders=read("emOrders");
  orders.push(order);
  save("emOrders",orders);
  cart=[];
  save("emCart",cart);
  updateHeader();
  alert("🎉 Order placed successfully! Thank you for shopping with ElectroMart. This is a demo order.");
  renderCart();
}

// LOGIN AND REGISTRATION
function renderAuth(mode="login",message="") {
  const el=document.getElementById("authForms");
  if(!el) return;

  const user=localStorage.getItem("emUser");
  if(user) {
    el.innerHTML=`
      <span class="eyebrow">YOUR ACCOUNT</span>
      <h2>Welcome back! 💗</h2>
      <p>You are currently signed in as:</p>
      <p><strong>${escapeHTML(user)}</strong></p>
      <a href="products.html" class="btn full-btn">Continue shopping</a>
      <button class="btn btn-outline full-btn" onclick="logout()">Logout</button>`;
    return;
  }

  const signup=mode==="signup";
  el.innerHTML=`
    <span class="eyebrow">WELCOME TO ELECTROMART</span>
    <h2>${signup?"Create your account":"Hello again! ♡"}</h2>
    <p>${signup?"Join us and discover your favourite gadgets.":"Sign in to continue your shopping journey."}</p>
    <form id="authForm">
      ${signup?`<label>Full name<input id="authName" type="text" placeholder="Your name" required></label>`:""}
      <label>Email address<input id="authEmail" type="email" placeholder="you@example.com" required></label>
      <label>Password<input id="authPassword" type="password" minlength="6" placeholder="At least 6 characters" required></label>
      ${signup?`<label>Confirm password<input id="authConfirm" type="password" minlength="6" placeholder="Re-enter password" required></label>`:`<div style="text-align:right"><button type="button" class="remove-btn" onclick="forgotPassword()">Forgot password?</button></div>`}
      <div class="message" id="authMessage">${escapeHTML(message)}</div>
      <button class="btn" type="submit">${signup?"Create account":"Login"}</button>
    </form>
    <div class="auth-switch">
      ${signup?"Already have an account?":"New to ElectroMart?"}
      <button onclick="renderAuth('${signup?"login":"signup"}')">${signup?"Login":"Sign up"}</button>
    </div>`;

  document.getElementById("authForm").addEventListener("submit",e=>{
    e.preventDefault();
    const email=document.getElementById("authEmail").value.trim().toLowerCase();
    const password=document.getElementById("authPassword").value;
    const users=read("emUsers");

    if(signup) {
      const name=document.getElementById("authName").value.trim();
      const confirmPassword=document.getElementById("authConfirm").value;
      if(password!==confirmPassword) {
        renderAuth("signup","Passwords do not match.");
        return;
      }
      if(users.some(u=>u.email===email)) {
        renderAuth("signup","An account with this email already exists.");
        return;
      }
      users.push({name,email,password});
      save("emUsers",users);
      localStorage.setItem("emUser",email);
      alert("Account created successfully! Welcome to ElectroMart.");
    } else {
      const found=users.find(u=>u.email===email && u.password===password);
      if(!found) {
        renderAuth("login","Incorrect email or password. Please try again.");
        return;
      }
      localStorage.setItem("emUser",email);
      alert("Login successful! Welcome back.");
    }
    updateHeader();
    renderAuth();
  });
}

function forgotPassword() {
  const email=prompt("Enter your registered email address:");
  if(!email) return;
  const user=read("emUsers").find(u=>u.email===email.trim().toLowerCase());
  alert(user?"Demo account found. Please register again with a new password or contact the store administrator.":"No account found with this email.");
}

function logout() {
  localStorage.removeItem("emUser");
  updateHeader();
  renderAuth();
  alert("You have logged out successfully.");
}

// START WEBSITE
document.addEventListener("DOMContentLoaded",()=>{
  updateHeader();
  updateFooter();

  const page=document.body.dataset.page;
  if(page==="home") renderHome();
  if(page==="products") renderProductPage();
  if(page==="cart") renderCart();
  if(page==="wishlist") renderWishlist();
  if(page==="compare") renderCompare();
  if(page==="login") renderAuth();
});