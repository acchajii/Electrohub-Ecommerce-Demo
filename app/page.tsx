"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, AudioLines, Check, ChevronDown, ChevronLeft,
  ChevronRight, Cpu, Headphones, Heart, Laptop, Menu, Minus, Plus,
  Search, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Truck, X, Zap
} from "lucide-react";

type Category = "All products" | "Phones" | "Laptops" | "Audio" | "Accessories";
type Product = {
  id: number; name: string; category: Exclude<Category, "All products">;
  price: number; oldPrice?: number; rating: string; reviews: number;
  tag?: string; description: string; specs: string[]; image: string;
  tone: string;
};

const products: Product[] = [
  { id: 1, name: "Nova X Pro", category: "Phones", price: 74999, oldPrice: 82999, rating: "4.9", reviews: 128, tag: "BESTSELLER", description: "A beautifully balanced flagship with a vivid display, pro-grade camera system and all-day performance.", specs: ["6.7” AMOLED 120Hz display", "256GB storage", "50MP triple camera", "All-day battery"], image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1000&q=85", tone: "lavender" },
  { id: 2, name: "AeroBook 14", category: "Laptops", price: 98990, oldPrice: 109990, rating: "4.8", reviews: 86, tag: "NEW ARRIVAL", description: "A lightweight creative companion with a crisp display, fast performance and a refined aluminium finish.", specs: ["14” high-resolution display", "16GB memory", "512GB SSD", "Up to 14 hours battery"], image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85", tone: "blue" },
  { id: 3, name: "Studio Pods Max", category: "Audio", price: 18990, oldPrice: 22990, rating: "4.9", reviews: 214, tag: "POPULAR", description: "Immersive over-ear sound with adaptive noise control and a comfortable, considered design.", specs: ["Adaptive noise cancellation", "Spatial audio", "30-hour listening", "USB-C fast charge"], image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85", tone: "peach" },
  { id: 4, name: "Pulse Watch 3", category: "Accessories", price: 12999, rating: "4.7", reviews: 74, description: "A clear, bright everyday smartwatch with useful wellness insights and a comfortable fit.", specs: ["Always-on AMOLED", "5 ATM water resistance", "Multi-day battery", "GPS tracking"], image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85", tone: "mint" },
  { id: 5, name: "Orbit Soundbar", category: "Audio", price: 24990, oldPrice: 29990, rating: "4.8", reviews: 93, tag: "LIMITED OFFER", description: "Bring richer, room-filling sound to your favourite films, music and games.", specs: ["3D surround sound", "Wireless subwoofer", "HDMI eARC", "Bluetooth connectivity"], image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=85", tone: "sand" },
  { id: 6, name: "PixelView 4K", category: "Accessories", price: 32990, rating: "4.6", reviews: 51, description: "A sharp and colour-rich 4K display made for focused work, creative projects and entertainment.", specs: ["27” 4K UHD panel", "HDR support", "USB-C connectivity", "Adjustable stand"], image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=85", tone: "blue" },
  { id: 7, name: "Nova Lite", category: "Phones", price: 24990, oldPrice: 27990, rating: "4.7", reviews: 109, description: "Thoughtful everyday performance, a bright display and a camera ready for everyday moments.", specs: ["6.5” OLED display", "128GB storage", "Dual camera system", "Fast charging"], image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=85", tone: "mint" },
  { id: 8, name: "KeyBoard Air", category: "Accessories", price: 6990, rating: "4.8", reviews: 62, tag: "DESK ESSENTIAL", description: "A compact wireless keyboard with a satisfying feel and a clean, minimal footprint.", specs: ["Low-profile keys", "Multi-device pairing", "USB-C rechargeable", "Compact layout"], image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=85", tone: "peach" },
];

const categories: { name: Category; icon: typeof Smartphone; count: string }[] = [
  { name: "All products", icon: Sparkles, count: "08" },
  { name: "Phones", icon: Smartphone, count: "02" },
  { name: "Laptops", icon: Laptop, count: "01" },
  { name: "Audio", icon: Headphones, count: "02" },
  { name: "Accessories", icon: Cpu, count: "03" },
];

const money = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function Home() {
  const [category, setCategory] = useState<Category>("All products");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [sort, setSort] = useState("featured");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [mobileSearch, setMobileSearch] = useState(false);

  const visibleProducts = useMemo(() => {
    let list = products.filter(p =>
      (category === "All products" || p.category === category) &&
      `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    return list;
  }, [category, search, sort]);

  const cartItems = products.filter(p => cart[p.id] > 0);
  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const subtotal = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  function addToCart(product: Product) {
    setCart(current => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }));
    setCartOpen(true);
  }
  function changeQuantity(id: number, amount: number) {
    setCart(current => {
      const next = { ...current, [id]: Math.max(0, (current[id] || 0) + amount) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }
  function toggleWish(id: number) {
    setWishlist(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  }
  function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrderPlaced(true);
    setCart({});
    setCheckoutOpen(false);
    setCartOpen(false);
  }

  return (
    <main>
      <div className="announcement"><span><Zap size={13} fill="currentColor" /> THE SMARTER WAY TO SHOP TECH</span><span>Complimentary delivery on orders over ₹5,000</span><a href="#shop">Explore offers <ArrowUpRight size={13}/></a></div>
      <header className="header">
        <a href="#" className="logo"><span className="logo-mark"><span>e</span><i>.</i></span><span className="logo-type">electro<span>hub</span><small>TECH, THOUGHTFULLY SELECTED</small></span></a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop all</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>Support</a>
        </nav>
        <div className="header-actions">
          <button className="icon-btn search-toggle" aria-label="Search products" onClick={() => { setMobileSearch(v => !v); document.getElementById("search-input")?.focus(); }}><Search size={19}/></button>
          <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Shopping cart with ${cartCount} items`}><ShoppingBag size={18}/><span>Bag</span><b>{cartCount}</b></button>
          <button className="mobile-menu icon-btn" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> CURATED TECHNOLOGY · MADE FOR YOU</div>
          <h1>Good tech.<br/><em>Better living.</em></h1>
          <p>Discover the devices that make everyday feel a little more extraordinary. Thoughtfully selected, ready for what’s next.</p>
          <div className="hero-buttons"><a className="button button-dark" href="#shop">Explore collection <ArrowUpRight size={16}/></a><a className="text-button" href="#categories">Browse categories <ArrowRight size={16}/></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>R</span><span>A</span><span>K</span></div><div><strong>Loved by tech enthusiasts</strong><small>Thoughtful picks. Happy customers.</small></div><div className="proof-stars">★★★★★ <small>4.9/5</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1400&q=90" alt="Curated modern electronics on a clean desk"/></div>
          <div className="floating-note note-top"><span className="note-icon"><Sparkles size={16}/></span><span><b>Curated with care</b><small>Only the good stuff</small></span></div>
          <div className="floating-note note-bottom"><span className="note-icon dark-icon"><ShieldCheck size={17}/></span><span><b>Quality, considered.</b><small>Confidence in every pick</small></span></div>
          <span className="visual-index">01 / THE COLLECTION</span>
        </div>
        <div className="hero-side-label">TECHNOLOGY, REIMAGINED</div>
      </section>

      <section className="benefits">
        <div><Truck/><span><b>Thoughtful delivery</b><small>Free over ₹5,000</small></span></div>
        <div><ShieldCheck/><span><b>Secure shopping</b><small>Checkout demo experience</small></span></div>
        <div><AudioLines/><span><b>Curated selection</b><small>Quality over quantity</small></span></div>
        <div><Headphones/><span><b>Here to help</b><small>Support when you need it</small></span></div>
      </section>

      <section className="category-section section" id="categories">
        <div className="section-top"><div><div className="eyebrow">FIND YOUR NEXT FAVOURITE</div><h2>Shop by <em>category.</em></h2></div><p>Good things, thoughtfully grouped.<br/>Find exactly what fits your world.</p></div>
        <div className="category-grid">
          {categories.slice(1).map(({name, icon: Icon, count}, i) => <button className={`category-tile category-${i}`} key={name} onClick={() => {setCategory(name); setSearch(""); document.getElementById("shop")?.scrollIntoView({behavior:"smooth"});}}>
            <span className="category-count">{count} ITEMS <ArrowUpRight size={14}/></span><span className="category-icon"><Icon size={27}/></span><span className="category-title">{name}</span><span className="category-link">Explore collection <ArrowRight size={14}/></span>
          </button>)}
        </div>
      </section>

      <section className="shop-section section" id="shop">
        <div className="section-top shop-heading"><div><div className="eyebrow">THE ELECTROHUB EDIT</div><h2>Good things, <em>found.</em></h2></div><p>Everyday essentials to next-level upgrades.<br/>Meet your next favourite piece of tech.</p></div>
        <div className="shop-toolbar">
          <div className="filter-tabs">{categories.map(({name}) => <button key={name} className={category === name ? "tab active" : "tab"} onClick={() => setCategory(name)}>{name}</button>)}</div>
          <div className="shop-controls"><label className="search-box"><Search size={17}/><input id="search-input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products"/></label><label className="sort-select"><span>Sort:</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select><ChevronDown size={14}/></label></div>
        </div>
        <div className="result-line"><span>{visibleProducts.length} products</span>{search && <button onClick={() => setSearch("")}>Clear search <X size={13}/></button>}</div>
        {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product, i) => <article className="product-card" key={product.id} style={{animationDelay:`${i * 55}ms`}}>
          <div className={`product-photo ${product.tone}`} onClick={() => setSelected(product)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && setSelected(product)}>
            {product.tag && <span className="product-tag">{product.tag}</span>}
            <button className={wishlist.includes(product.id) ? "wish-button wished" : "wish-button"} aria-label="Add to wishlist" onClick={e => {e.stopPropagation(); toggleWish(product.id);}}><Heart size={17} fill={wishlist.includes(product.id) ? "currentColor" : "none"}/></button>
            <img src={product.image} alt={product.name}/>
            <button className="quick-view" onClick={e => {e.stopPropagation(); setSelected(product);}}>Quick view <ArrowUpRight size={14}/></button>
          </div>
          <div className="product-info"><div className="product-meta"><span>{product.category}</span><span className="rating">★ {product.rating} <small>({product.reviews})</small></span></div><button className="product-name" onClick={() => setSelected(product)}>{product.name}</button><div className="product-bottom"><div><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><button className="add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}><Plus size={18}/></button></div></div>
        </article>)}</div> : <div className="empty-results"><Search size={28}/><h3>No products found</h3><p>Try another search or choose a different category.</p><button className="button button-dark" onClick={() => {setSearch("");setCategory("All products");}}>View all products</button></div>}
        <div className="view-all-row"><span>THOUGHTFULLY SELECTED. ALWAYS.</span><span>01 — 08</span></div>
      </section>

      <section className="story-section" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85" alt="Minimal creative workspace with technology"/></div><div className="story-copy"><div className="eyebrow light-eyebrow">A LITTLE DIFFERENT BY DESIGN</div><h2>Less scrolling.<br/><em>More discovering.</em></h2><p>We believe choosing technology should feel exciting, not overwhelming. So we keep our collection considered, our experience simple and the details clear.</p><a href="#shop" className="button button-light">Find your next favourite <ArrowUpRight size={16}/></a><span className="story-index">ELECTROHUB / OUR APPROACH</span></div></section>

      <section className="newsletter section"><div><div className="eyebrow">A GOOD THING IN YOUR INBOX</div><h2>Stay in the <em>know.</em></h2><p>New finds, thoughtful guides and occasional good offers. No noise.</p></div><form className="newsletter-form" onSubmit={e => {e.preventDefault(); alert("Thanks for subscribing to the ElectroHub demo!"); e.currentTarget.reset();}}><input type="email" placeholder="Your email address" aria-label="Your email address" required/><button type="submit">Sign me up <ArrowUpRight size={16}/></button><small>By subscribing, you agree to receive demo updates.</small></form></section>

      <footer className="footer" id="footer"><div className="footer-main"><div><a href="#" className="logo footer-logo"><span className="logo-mark"><span>e</span><i>.</i></span><span className="logo-type">electro<span>hub</span><small>TECH, THOUGHTFULLY SELECTED</small></span></a><p>Good tech. Better living.<br/>A more thoughtful way to discover technology.</p></div><div className="footer-col"><b>EXPLORE</b><a href="#shop">Shop all</a><a href="#categories">Categories</a><a href="#story">Our approach</a></div><div className="footer-col"><b>HELP</b><a href="#footer">Contact us</a><a href="#footer">Delivery information</a><a href="#footer">Returns & support</a></div><div className="footer-col"><b>THE DETAILS</b><span>Secure demo checkout</span><span>Curated product selection</span><span>Made for curious minds</span></div></div><div className="footer-bottom"><span>© 2026 ELECTROHUB. DEMO STORE.</span><span>DESIGNED FOR BETTER DISCOVERY <ArrowUpRight size={13}/></span></div></footer>

      {cartOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCartOpen(false)}><aside className="cart-drawer">
        <div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag <small>({cartCount})</small></h2></div><button className="close-btn" onClick={() => setCartOpen(false)} aria-label="Close cart"><X/></button></div>
        {cartItems.length ? <><div className="cart-list">{cartItems.map(p => <div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-item-info"><span>{p.category}</span><b>{p.name}</b><strong>{money(p.price)}</strong><div className="quantity"><button onClick={() => changeQuantity(p.id,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{cart[p.id]}</span><button onClick={() => changeQuantity(p.id,1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><button className="remove-item" onClick={() => setCart(current => {const next={...current};delete next[p.id];return next;})} aria-label="Remove item"><X size={15}/></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><p>Shipping and taxes calculated at checkout.</p><button className="button button-dark checkout-button" onClick={() => {setCartOpen(false);setCheckoutOpen(true);}}>Continue to checkout <ArrowRight size={16}/></button><button className="continue-shopping" onClick={() => setCartOpen(false)}>Continue shopping</button></div></> : <div className="empty-cart"><ShoppingBag size={35}/><h3>Your bag is taking a breather.</h3><p>Find something thoughtful to bring home.</p><button className="button button-dark" onClick={() => {setCartOpen(false);document.getElementById("shop")?.scrollIntoView({behavior:"smooth"});}}>Explore products</button></div>}
      </aside></div>}

      {selected && <div className="overlay modal-overlay" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><div className="product-modal"><button className="close-btn modal-close" onClick={() => setSelected(null)} aria-label="Close product details"><X/></button><div className={`modal-image ${selected.tone}`}><img src={selected.image} alt={selected.name}/></div><div className="modal-details"><div className="eyebrow">{selected.category} · ELECTROHUB EDIT</div><h2>{selected.name}</h2><div className="modal-rating">★ {selected.rating} <span>({selected.reviews} considered reviews)</span></div><div className="modal-price">{money(selected.price)} {selected.oldPrice && <del>{money(selected.oldPrice)}</del>}</div><p>{selected.description}</p><h4>THE DETAILS</h4><ul>{selected.specs.map(spec => <li key={spec}><Check size={15}/>{spec}</li>)}</ul><button className="button button-dark modal-add" onClick={() => {addToCart(selected);setSelected(null);}}>Add to bag <Plus size={16}/></button><span className="modal-foot"><ShieldCheck size={15}/> Thoughtful picks, easy demo checkout</span></div></div></div>}

      {checkoutOpen && <div className="overlay modal-overlay"><div className="checkout-modal"><div className="drawer-head"><div><span className="eyebrow">ALMOST YOURS</span><h2>Checkout</h2></div><button className="close-btn" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout"><X/></button></div><div className="checkout-total"><span>Order total</span><strong>{money(subtotal)}</strong></div><form onSubmit={placeOrder} className="checkout-form"><label>Full name<input required placeholder="Your name" autoComplete="name"/></label><label>Email address<input type="email" required placeholder="you@example.com" autoComplete="email"/></label><label>Delivery address<textarea required rows={3} placeholder="House / street, area, city, PIN code" autoComplete="street-address"/></label><div className="demo-payment"><ShieldCheck size={18}/><span><b>Demo payment</b><small>No real payment will be collected.</small></span><span className="demo-pill">TEST MODE</span></div><button className="button button-dark checkout-button" type="submit">Place demo order <ArrowRight size={16}/></button><p className="checkout-disclaimer">This is a demonstration checkout. No payment or real order is processed.</p></form></div></div>}

      {orderPlaced && <div className="overlay modal-overlay"><div className="success-modal"><span className="success-icon"><Check size={30}/></span><div className="eyebrow">DEMO ORDER COMPLETE</div><h2>That’s a good choice.</h2><p>Your demo order has been placed successfully. No payment was taken and no real order was created.</p><button className="button button-dark" onClick={() => setOrderPlaced(false)}>Back to ElectroHub <ArrowRight size={16}/></button></div></div>}
    </main>
  );
}
