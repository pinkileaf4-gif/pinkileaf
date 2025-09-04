// ============================
// PinkiLeaf Books - Homepage Auth Control
// ============================
const loggedInUser = JSON.parse(localStorage.getItem("pinki_logged_in"));
const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");
const loginLink = document.getElementById("loginLink");
const profileLink = document.getElementById("profileLink");



// Only run auth display logic if elements exist
if (welcomeUser && logoutBtn && loginLink) {
  if (!loggedInUser) {
    welcomeUser.style.display = "none";
    logoutBtn.style.display = "none";
    loginLink.style.display = "inline-block";
    logoutBtn.style.display = "inline-block";
    if (profileLink) profileLink.style.display = "none";
  } else {
    welcomeUser.style.display = "inline-block";
    welcomeUser.textContent = `Welcome, ${loggedInUser.name} 🌸`;
    logoutBtn.style.display = "inline-block";
    loginLink.style.display = "none";
    if (profileLink) profileLink.style.display = "inline-block";
  }

  // Handle Logout
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("pinki_logged_in");
    alert("You have been logged out!");
    window.location.href = "login.html";
    // logoutBtn.style.display = "inline-block";

  });
}

// its statr here 

document.addEventListener("DOMContentLoaded", () => {
  // Removed the redirection to login.html
});


const books = [
  {id:'b1',title:"It Ends With Us",author:"Colleen Hoover",price:499,genre:'Fiction',img:"https://images-na.ssl-images-amazon.com/images/I/81s6DUyQCZL.jpg"},
  {id:'b2',title:"Ugly Love",author:"Colleen Hoover",price:470,genre:'Romance',img:"https://images-na.ssl-images-amazon.com/images/I/71pXja0QfAL.jpg"},
  {id:'b3',title:"Reminders of Him",author:"Colleen Hoover",price:520,genre:'Romance',img:"https://images-na.ssl-images-amazon.com/images/I/81dT7CUY5xL.jpg"},
  {id:'b4',title:"Verity",author:"Colleen Hoover",price:450,genre:'Fiction',img:"https://images-na.ssl-images-amazon.com/images/I/71CP9XhxqUL.jpg"},
  {id:'b5',title:"Love, Theoretically",author:"Ali Hazelwood",price:599,genre:'Romance',img:"https://images-na.ssl-images-amazon.com/images/I/81I5fph+uIL.jpg"},
  {id:'b6',title:"The Silent Patient",author:"Alex Michaelides",price:399,genre:'Thriller',img:"https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg"},
  {id:'b7',title:"Before She Knew Him",author:"Peter Swanson",price:420,genre:'Thriller',img:"https://images-na.ssl-images-amazon.com/images/I/81l1Ml8tLqL.jpg"},
  {id:'b8',title:"The Girl on the Train",author:"Paula Hawkins",price:460,genre:'Thriller',img:"https://images-na.ssl-images-amazon.com/images/I/81bsw7cM3jL.jpg"},
  {id:'b9',title:"Behind Closed Doors",author:"B.A. Paris",price:410,genre:'Thriller',img:"https://images-na.ssl-images-amazon.com/images/I/81sM5e5Q7+L.jpg"},
  {id:'b10',title:"Gone Girl",author:"Gillian Flynn",price:530,genre:'Thriller',img:"https://images-na.ssl-images-amazon.com/images/I/81af+MCATTL.jpg"},
  {id:'b11',title:"Atomic Habits",author:"James Clear",price:550,genre:'Nonfiction',img:"https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg"},
  {id:'b12',title:"Ikigai",author:"Héctor García",price:399,genre:'Nonfiction',img:"https://images-na.ssl-images-amazon.com/images/I/71tbalAHYCL.jpg"},
  {id:'b13',title:"The Power of Subconscious Mind",author:"Joseph Murphy",price:300,genre:'Self-help',img:"https://images-na.ssl-images-amazon.com/images/I/71sBtM3Yi5L.jpg"},
  {id:'b14',title:"Think Like a Monk",author:"Jay Shetty",price:450,genre:'Self-help',img:"https://images-na.ssl-images-amazon.com/images/I/81s6DUyQCZL.jpg"},
  {id:'b15',title:"The 5 AM Club",author:"Robin Sharma",price:480,genre:'Self-help',img:"https://images-na.ssl-images-amazon.com/images/I/71zytzrg6lL.jpg"},
  {id:'b16',title:"The Psychology of Money",author:"Morgan Housel",price:350,genre:'Business',img:"https://images-na.ssl-images-amazon.com/images/I/81zGZr4g5-L.jpg"},
  {id:'b17',title:"Rich Dad Poor Dad",author:"Robert Kiyosaki",price:420,genre:'Business',img:"https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg"},
  {id:'b18',title:"Zero to One",author:"Peter Thiel",price:490,genre:'Business',img:"https://images-na.ssl-images-amazon.com/images/I/71m-MxdJ2WL.jpg"},
  {id:'b19',title:"The Lean Startup",author:"Eric Ries",price:530,genre:'Business',img:"https://images-na.ssl-images-amazon.com/images/I/81-QB7nDh4L.jpg"},
  {id:'b20',title:"Start With Why",author:"Simon Sinek",price:520,genre:'Business',img:"https://images-na.ssl-images-amazon.com/images/I/71E5PESgA0L.jpg"},
  {id:'b21',title:"Deep Work",author:"Cal Newport",price:420,genre:'Nonfiction',img:"https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg"},
  {id:'b22',title:"Digital Minimalism",author:"Cal Newport",price:470,genre:'Nonfiction',img:"https://images-na.ssl-images-amazon.com/images/I/81fKifxm+kL.jpg"},
  {id:'b23',title:"Make Time",author:"Jake Knapp",price:510,genre:'Productivity',img:"https://images-na.ssl-images-amazon.com/images/I/71F0kzvhV5L.jpg"},
  {id:'b24',title:"Indistractable",author:"Nir Eyal",price:430,genre:'Productivity',img:"https://images-na.ssl-images-amazon.com/images/I/81LDn7SPdJL.jpg"},
  {id:'b25',title:"Eat That Frog!",author:"Brian Tracy",price:390,genre:'Productivity',img:"https://images-na.ssl-images-amazon.com/images/I/71XoNhC6lPL.jpg"},
  {id:'b26',title:"Harry Potter and the Sorcerer's Stone",author:"J.K. Rowling",price:650,genre:'Fantasy',img:"https://images-na.ssl-images-amazon.com/images/I/81YOuOGFCJL.jpg"},
  {id:'b27',title:"Harry Potter and the Chamber of Secrets",author:"J.K. Rowling",price:670,genre:'Fantasy',img:"https://images-na.ssl-images-amazon.com/images/I/81lAPl9Fl0L.jpg"},
  // b28 fixed by fallback below if primary fails:
  {id:'b28',title:"Harry Potter and the Prisoner of Azkaban",author:"J.K. Rowling",price:690,genre:'Fantasy',img:"https://images-na.ssl-images-amazon.com/images/I/81a4kCNuH+L.jpg"},
  {id:'b29',title:"The Hobbit",author:"J.R.R. Tolkien",price:620,genre:'Fantasy',img:"https://images-na.ssl-images-amazon.com/images/I/81t2CVWEsUL.jpg"},
  {id:'b30',title:"The Lord of the Rings",author:"J.R.R. Tolkien",price:890,genre:'Fantasy',img:"https://images-na.ssl-images-amazon.com/images/I/91b0C2YNSrL.jpg"},
  {id:'b31',title:"Milk and Honey",author:"Rupi Kaur",price:350,genre:'Poetry',img:"https://images-na.ssl-images-amazon.com/images/I/71gTwY7bLpL.jpg"},
  {id:'b32',title:"The Sun and Her Flowers",author:"Rupi Kaur",price:370,genre:'Poetry',img:"https://images-na.ssl-images-amazon.com/images/I/81z0b5FRU9L.jpg"},
  {id:'b33',title:"Home Body",author:"Rupi Kaur",price:360,genre:'Poetry',img:"https://images-na.ssl-images-amazon.com/images/I/81AwQRpF6bL.jpg"},
  {id:'b34',title:"Pillow Thoughts",author:"Courtney Peppernell",price:400,genre:'Poetry',img:"https://images-na.ssl-images-amazon.com/images/I/81CkgWuzUoL.jpg"},
  {id:'b35',title:"Sea of Strangers",author:"Lang Leav",price:420,genre:'Poetry',img:"https://images-na.ssl-images-amazon.com/images/I/81FmLpBzYBL.jpg"},
  {id:'b36',title:"The Very Hungry Caterpillar",author:"Eric Carle",price:320,genre:'Kids',img:"https://images-na.ssl-images-amazon.com/images/I/81OBx+DN6DL.jpg"},
  {id:'b37',title:"Goodnight Moon",author:"Margaret Wise Brown",price:310,genre:'Kids',img:"https://images-na.ssl-images-amazon.com/images/I/71hxUepU5xL.jpg"},
  {id:'b38',title:"The Cat in the Hat",author:"Dr. Seuss",price:340,genre:'Kids',img:"https://images-na.ssl-images-amazon.com/images/I/81xR4u5I9NL.jpg"},
  {id:'b39',title:"Where the Wild Things Are",author:"Maurice Sendak",price:350,genre:'Kids',img:"https://images-na.ssl-images-amazon.com/images/I/81t2o3Gx3PL.jpg"},
  {id:'b40',title:"Charlie and the Chocolate Factory",author:"Roald Dahl",price:380,genre:'Kids',img:"https://images-na.ssl-images-amazon.com/images/I/81rOeO7-G6L.jpg"},
  {id:'b41',title:"Clean Code",author:"Robert C. Martin",price:790,genre:'Technology',img:"https://images-na.ssl-images-amazon.com/images/I/41xShlnTZTL._SX376_.jpg"},
  {id:'b42',title:"Introduction to Algorithms",author:"Cormen",price:950,genre:'Technology',img:"https://images-na.ssl-images-amazon.com/images/I/81wWXYpC0NL.jpg"},
  {id:'b43',title:"Python Crash Course",author:"Eric Matthes",price:690,genre:'Technology',img:"https://images-na.ssl-images-amazon.com/images/I/81drfTT9ZfL.jpg"},
  {id:'b44',title:"JavaScript: The Good Parts",author:"Douglas Crockford",price:620,genre:'Technology',img:"https://images-na.ssl-images-amazon.com/images/I/81kqrwS1nNL.jpg"},
  {id:'b45',title:"Learning React",author:"Alex Banks",price:750,genre:'Technology',img:"https://images-na.ssl-images-amazon.com/images/I/71HMyqG6MRL.jpg"},
  {id:'b46',title:"Dune",author:"Frank Herbert",price:699,genre:'Fiction',img:"https://images-na.ssl-images-amazon.com/images/I/91Aw2gLr1bL.jpg"},
  {id:'b47',title:"Project Hail Mary",author:"Andy Weir",price:650,genre:'Fiction',img:"https://images-na.ssl-images-amazon.com/images/I/81K8Zt3J-QL.jpg"},
  {id:'b48',title:"The Midnight Library",author:"Matt Haig",price:590,genre:'Fiction',img:"https://images-na.ssl-images-amazon.com/images/I/81vpsIs58WL.jpg"},
  {id:'b49',title:"Lessons in Chemistry",author:"Bonnie Garmus",price:620,genre:'Fiction',img:"https://images-na.ssl-images-amazon.com/images/I/81nTjZQgkqL.jpg"},
  {id:'b50',title:"Tomorrow, and Tomorrow, and Tomorrow",author:"Gabrielle Zevin",price:640,genre:'Fiction',img:"https://images-na.ssl-images-amazon.com/images/I/91-16jDLRzL.jpg"}
];

/* ========== Local Storage Utilities ========== */
const userKey = loggedInUser ? loggedInUser.email : "guest";
const LS_CART = `pinki_cart_${userKey}`;
const LS_WISH = `pinki_wish_${userKey}`;

function readLS(key, fallback){ try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch(e){ return fallback } }
function writeLS(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)) } catch(e){} }

let cart = readLS(LS_CART, []);
let wishlist = readLS(LS_WISH, []);

/* ========== DOM Refs (pages may or may not have these elements) ========== */
const bookGrid = document.getElementById("bookGrid");
const showingCount = document.getElementById("showingCount");
const cartCountEl = document.getElementById("cartCount");
const wishCountEl = document.getElementById("wishCount");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const sortBy = document.getElementById("sortBy");

/* ========== Image fallback caches ========== */
const coverCache = {}; // bookId -> fallbackURL or null (if searched and not found)

/* small SVG placeholder generator (data URI) */
function placeholderDataURI(title){
  const safe = title.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='600'><rect width='100%' height='100%' fill='#f8eaf2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='#d46aa6'>${safe}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/* ========== Image Recovery: try OpenLibrary -> Google Books -> placeholder ========== */
async function findCoverFallback(book){
  if(coverCache[book.id] !== undefined) return coverCache[book.id] || null;

  // 1) Try OpenLibrary search
  try{
    const q = `https://openlibrary.org/search.json?title=${encodeURIComponent(book.title)}&author=${encodeURIComponent(book.author)}&limit=1`;
    const r = await fetch(q);
    if(r.ok){
      const j = await r.json();
      if(j.docs && j.docs.length>0){
        const doc = j.docs[0];
        if(doc.cover_i){
          const url = `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`;
          coverCache[book.id] = url;
          return url;
        }
        // sometimes edition key has cover: try edition key
        if(doc.edition_key && doc.edition_key.length>0){
          // openlibrary edition cover (try first edition)
          const edUrl = `https://covers.openlibrary.org/b/olid/${doc.edition_key[0]}-L.jpg`;
          // we won't verify with fetch here; let img onerror handle next fallback
          coverCache[book.id] = edUrl;
          return edUrl;
        }
      }
    }
  }catch(e){
    // continue to next fallback
  }

  // 2) Try Google Books API
  try{
    const gq = `https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(book.title)}+inauthor:${encodeURIComponent(book.author)}&maxResults=1`;
    const gr = await fetch(gq);
    if(gr.ok){
      const gj = await gr.json();
      if(gj.items && gj.items.length>0){
        const vi = gj.items[0].volumeInfo;
        if(vi.imageLinks){
          // prefer large images if available
          const links = vi.imageLinks;
          const candidate = links.large || links.extraLarge || links.thumbnail || links.smallThumbnail;
          if(candidate){
            // ensure https
            const secure = candidate.startsWith('http:') ? candidate.replace('http:', 'https:') : candidate;
            coverCache[book.id] = secure;
            return secure;
          }
        }
      }
    }
  }catch(e){
    // ignore
  }

  // 3) Fallback to generated SVG placeholder
  const placeholder = placeholderDataURI(book.title);
  coverCache[book.id] = placeholder;
  return placeholder;
}

/* Helper to attach robust onerror handling to <img> elements */
function makeImageWithFallback(imgEl, book){
  // if image loads successfully, great
  imgEl.addEventListener('error', async function handler(){
    // prevent infinite loops
    imgEl.removeEventListener('error', handler);
    // try cached/fallback
    const fallback = await findCoverFallback(book);
    if(fallback){
      imgEl.src = fallback;
    }
    // if fallback fails, browser will leave placeholder from data URI
  }, { once: true });
}

/* ========== Utility: currency format INR ========== */
function currencyINR(n){ return '₹' + Number(n).toLocaleString('en-IN'); }

/* ========== Render Books (homepage) ========== */
function renderBooks(list){
  if(!bookGrid) return;
  bookGrid.innerHTML = '';
  list.forEach(b=>{
    const card = document.createElement('div');
    card.className = 'book-card';

    const img = document.createElement('img');
    img.alt = b.title;
    img.src = b.img || placeholderDataURI(b.title);
    // attach fallback handler
    makeImageWithFallback(img, b);

    const meta = document.createElement('div');
    meta.className = 'meta';

    const title = document.createElement('div'); title.className = 'title'; title.textContent = b.title;
    const author = document.createElement('div'); author.className = 'author'; author.textContent = `by ${b.author}`;
    const bottom = document.createElement('div');
    bottom.style.display = 'flex';
    bottom.style.justifyContent = 'space-between';
    bottom.style.alignItems = 'center';
    bottom.style.marginTop = '6px';

    const price = document.createElement('div'); price.className = 'price'; price.textContent = currencyINR(b.price);

    const actions = document.createElement('div'); actions.className = 'card-actions';
    const addBtn = document.createElement('button'); addBtn.className = 'btn btn-primary'; addBtn.textContent = 'Add';
    addBtn.onclick = ()=> addToCart(b.id);
    const wishBtn = document.createElement('button'); wishBtn.className = 'btn btn-ghost'; wishBtn.textContent = '❤️';
    wishBtn.onclick = ()=> toggleWish(b.id);

    actions.appendChild(addBtn);
    actions.appendChild(wishBtn);

    bottom.appendChild(price);
    bottom.appendChild(actions);

    meta.appendChild(title);
    meta.appendChild(author);
    meta.appendChild(bottom);

    card.appendChild(img);
    card.appendChild(meta);
    bookGrid.appendChild(card);
  });
  if(showingCount) showingCount.textContent = list.length;
}

/* ========== Filters, Search, Sort ========== */
function applyFilters(){
  if(!searchInput || !genreFilter || !sortBy) return;
  const q = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  const sort = sortBy.value;
  let list = books.filter(b => (genre==='all' || b.genre === genre) && (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)));
  if(sort==='price-asc') list.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') list.sort((a,b)=>b.price-a.price);
  if(sort==='title') list.sort((a,b)=>a.title.localeCompare(b.title));
  renderBooks(list);
}

/* Attach input listeners if present */
if(searchInput){ searchInput.addEventListener('input', applyFilters); }
if(genreFilter){ genreFilter.addEventListener('change', applyFilters); }
if(sortBy){ sortBy.addEventListener('change', applyFilters); }

/* ========== Cart & Wishlist Logic ========== */
function saveCart(){ writeLS(LS_CART, cart); updateCartUI(); }
function saveWish(){ writeLS(LS_WISH, wishlist); updateWishlistUI(); }

window.addToCart = function(bookId){
  const it = cart.find(x=>x.id===bookId);
  if(it) it.qty++;
  else cart.push({id:bookId, qty:1});
  saveCart();
};

window.toggleWish = function(bookId){
  if(wishlist.includes(bookId)) wishlist = wishlist.filter(x=>x!==bookId);
  else wishlist.push(bookId);
  saveWish();
};

/* update counts & cart rendering (if cart page present) */
function updateCartUI(){
  if(cartCountEl) cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty, 0);
  renderCartItemsIfPresent();
}
function updateWishlistUI(){
  if(wishCountEl) wishCountEl.style.display = wishlist.length>0 ? 'inline-block' : 'none';
  renderWishlistIfPresent();
}

/* ========== Cart page rendering (if cart.html) ========== */
function renderCartItemsIfPresent(){
  const cartItemsEl = document.getElementById('cartItems');
  const cartSummaryEl = document.getElementById('cartSummary') || document.getElementById('cartSummaryArea');
  const emptyCartEl = document.getElementById('emptyCart');
  const checkoutBtn = document.querySelector('.btn-checkout');

  if(!cartItemsEl && !cartSummaryEl) return;

  if (cart.length === 0) {
    if (emptyCartEl) emptyCartEl.style.display = 'block';
    if (cartItemsEl) cartItemsEl.innerHTML = '';
    if (cartSummaryEl) cartSummaryEl.innerHTML = '';
    if (checkoutBtn) checkoutBtn.style.display = 'none';
    return;
  } else {
    if (emptyCartEl) emptyCartEl.style.display = 'none';
    if (checkoutBtn) checkoutBtn.style.display = 'block';
  }

  // If there's a special cart page container 'cartItems' or 'cartPageList'
  const pageList = document.getElementById('cartItems') || document.getElementById('cartPageList');
  if(pageList){
    pageList.innerHTML = '';
    let subtotal = 0;
    cart.forEach(ci=>{
      const bk = books.find(b => b.id === ci.id);
      if(!bk) return;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `<img src="${bk.img}" alt="${bk.title}" />
        <div style="flex:1">
          <div style="font-weight:700">${bk.title}</div>
          <div class="small">by ${bk.author}</div>
          <div style="margin-top:6px;display:flex;gap:8px;align-items:center">
            <button class="btn btn-ghost" onclick="changeQty('${ci.id}',-1)">-</button>
            <div style="padding:6px">${ci.qty}</div>
            <button class="btn btn-ghost" onclick="changeQty('${ci.id}',1)">+</button>
            <button class="btn btn-ghost" onclick="removeFromCart('${ci.id}')">Remove</button>
            <button class="btn btn-ghost" onclick="moveToWishlist('${ci.id}')">Move to Wishlist</button>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:700">${currencyINR(ci.qty * bk.price)}</div>
        </div>
      `;      // attach fallback for this image too
      const imgEl = row.querySelector('img');
      makeImageWithFallback(imgEl, bk);

      pageList.appendChild(row);
      subtotal += ci.qty * bk.price;
    });

    // show summary area
    const shipping = subtotal>0 ? 49 : 0;
    const total = subtotal + shipping;
    const summary = document.getElementById('cartSummary') || document.getElementById('cartSummaryArea');
    if(summary){
      summary.innerHTML = `<div style="display:flex;justify-content:space-between"><div>Subtotal</div><div>${currencyINR(subtotal)}</div></div>
        <div style="display:flex;justify-content:space-between"><div>Shipping</div><div>${currencyINR(shipping)}</div></div>
        <div style="display:flex;justify-content:space-between;font-weight:700"><div>Total</div><div>${currencyINR(total)}</div></div>
      `;    }
  }
}

/* cart operations */
window.changeQty = function(id, delta){
  const it = cart.find(c=>c.id===id);
  if(!it) return;
  it.qty += delta;
  if(it.qty < 1) it.qty = 1;
  saveCart();
}
window.removeFromCart = function(id){
  cart = cart.filter(c=>c.id!==id);
  saveCart();
}
window.moveToWishlist = function(id){
  // remove from cart, add to wishlist
  removeFromCart(id);
  if(!wishlist.includes(id)) wishlist.push(id);
  saveWish();
}

/* ========== Wishlist page rendering (if wishlist.html) ========== */
function renderWishlistIfPresent(){
  const wishlistGrid = document.getElementById('wishlistGrid');
  const emptyWishlistEl = document.getElementById('emptyWishlist');
  if(!wishlistGrid) return;
  
  if(wishlist.length === 0){
    if (emptyWishlistEl) emptyWishlistEl.style.display = 'block';
    wishlistGrid.innerHTML = '';
    return;
  } else {
    if (emptyWishlistEl) emptyWishlistEl.style.display = 'none';
  }

  wishlistGrid.innerHTML = '';
  wishlist.forEach(id=>{
    const bk = books.find(b=>b.id===id);
    if(!bk) return;
    const card = document.createElement('div');
    card.className = 'book-card';
    const img = document.createElement('img');
    img.src = bk.img; img.alt = bk.title;
    makeImageWithFallback(img, bk);

    const meta = document.createElement('div'); meta.className = 'meta';
    meta.innerHTML = `<div class="title">${bk.title}</div><div class="author">by ${bk.author}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
        <div class="price">${currencyINR(bk.price)}</div>
        <div class="card-actions"></div>
      </div>`;
    const actions = meta.querySelector('.card-actions');
    const toCart = document.createElement('button'); toCart.className='btn btn-primary'; toCart.textContent='Add to Cart';
    toCart.onclick = ()=>{
      addToCart(bk.id);
      // remove from wishlist after moving to cart
      wishlist = wishlist.filter(x=>x!==bk.id);
      saveWish();
    };
    const removeBtn = document.createElement('button'); removeBtn.className='btn btn-ghost'; removeBtn.textContent='Remove';
    removeBtn.onclick = ()=>{
      wishlist = wishlist.filter(x=>x!==bk.id);
      saveWish();
    };
    actions.appendChild(toCart);
    actions.appendChild(removeBtn);

    card.appendChild(img);
    card.appendChild(meta);
    wishlistGrid.appendChild(card);
  });
}

/* ========== Remove from cart helper (used above) ========== */
function removeFromCart(id){
  cart = cart.filter(c=>c.id!==id);
  saveCart();
}

/* ========== Checkout (checkout.html) ========== */
function setupCheckoutIfPresent(){
  const form = document.getElementById('checkoutForm');
  if(!form) return;
  // show order summary if element exists
  const summaryContainer = document.getElementById('orderSummary');
  if(summaryContainer){
    // render cart summary
    let subtotal = 0;
    const list = cart.map(ci=>{
      const bk = books.find(b=>b.id===ci.id);
      if(!bk) return null;
      subtotal += bk.price * ci.qty;
      return `<div style="display:flex;justify-content:space-between;margin-bottom:6px"><div>${ci.qty}× ${bk.title}</div><div>${currencyINR(bk.price*ci.qty)}</div></div>`;
    }).filter(Boolean);
    const shipping = subtotal>0?49:0;
    const total = subtotal + shipping;
    summaryContainer.innerHTML = list.join('') + `<hr/><div style="display:flex;justify-content:space-between"><div>Subtotal</div><div>${currencyINR(subtotal)}</div></div>
      <div style="display:flex;justify-content:space-between"><div>Shipping</div><div>${currencyINR(shipping)}</div></div>
      <div style="display:flex;justify-content:space-between;font-weight:700"><div>Total</div><div>${currencyINR(total)}</div></div>`;  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(cart.length === 0){ alert('Your cart is empty'); return; }
    // validate simple required fields
    if(!form.name.value || !form.email.value || !form.address.value || !form.city.value || !form.pin.value){
      alert('Please fill all required fields');
      return;
    }
    const orderId = 'ORD-' + Math.random().toString(36).slice(2,9).toUpperCase();
    // clear cart
    cart = []; writeLS(LS_CART, cart);
    updateCartUI();
    // store lastOrder for confirmation page
    const lastOrder = { id: orderId, when: new Date().toISOString(), name: form.name.value };
    writeLS('pinki_last_order', lastOrder);
    // redirect to confirmation page if available
    if(window.location.pathname.endsWith('checkout.html')) {
      window.location.href = 'confirmation.html';
    } else {
      alert('Order placed: ' + orderId);
    }
  });
}

/* ========== Confirmation Page setup ========== */
function renderConfirmationIfPresent(){
  const el = document.getElementById('orderConfirmation');
  if(!el) return;
  const lastOrder = readLS('pinki_last_order', null);
  if(!lastOrder) {
    el.innerHTML = `<div style="padding:20px">No recent order found.</div>`;
    return;
  }
  el.innerHTML = `<div style="padding:20px;text-align:center">
    <h2>Thank you, ${lastOrder.name || ''}!</h2>
    <p>Your order <strong>${lastOrder.id}</strong> has been placed.</p>
    <p style="margin-top:8px;color:#666">Placed on ${new Date(lastOrder.when).toLocaleString()}</p>
    <p><a href="index.html">Continue shopping</a></p>
  </div>`;}

/* ========== Profile Page rendering ========== */
function renderProfilePage(){
  const profileMessage = document.getElementById('profileMessage');
  if (!profileMessage) return;

  if (loggedInUser) {
    profileMessage.innerHTML = `
      <p><strong>Name:</strong> ${loggedInUser.name}</p>
      <p><strong>Email:</strong> ${loggedInUser.email}</p>
      <div style="margin-top: 20px;">
        <button class="btn btn-primary" onclick="alert('Functionality to be added later!')">Edit Profile</button>
      </div>
    `;
  } else {
    profileMessage.innerHTML = `<p>You are not logged in. <a href="login.html">Login</a> or <a href="login.html">create an account</a> to manage your profile.</p>`;
  }
}

/* ========== Initialization: render page-specific stuff ======= */
function init(){
  // homepage
  if(bookGrid) renderBooks(books);
  // homepage filters
  if(searchInput && genreFilter && sortBy) applyFilters();

  // wishlist & cart UI
  updateCartUI();
  updateWishlistUI();

  // cart page render
  renderCartItemsIfPresent();
  // wishlist page
  renderWishlistIfPresent();

  // checkout page
  setupCheckoutIfPresent();

  // confirmation
  renderConfirmationIfPresent();

  // profile page
  renderProfilePage();
}

init();

/* ========== Expose for quick debugging in console ======= */
window._pinki = { books, cart, wishlist, findCoverFallback, coverCache };

// ===== Dark Mode Toggle =====
const darkModeToggle = document.getElementById("darkModeToggle");
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
  document.body.classList.add("dark");
  darkModeToggle.textContent = "☀ Light Mode";
}

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    darkModeToggle.textContent = "☀ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    darkModeToggle.textContent = "🌙 Dark Mode";
  }
});

/* ========== Wishlist Counter UI ========== */
function updateWishlistUI(){
  const wishCountEl = document.getElementById("wishCount");
  if (!wishCountEl) return;

  if (wishlist.length > 0) {
    wishCountEl.style.display = "inline-block";
    wishCountEl.textContent = wishlist.length;
  } else {
    wishCountEl.style.display = "none";
  }
}

const heartIcons = document.querySelectorAll('.heart-icon');

heartIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    icon.classList.toggle('active');
  });
});