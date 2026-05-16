import { useState, useEffect, useCallback, createContext, useContext } from "react";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@400;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

// ─── Global Styles ────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --blue: #0A66C2;
      --blue-dark: #084f96;
      --blue-light: #e8f1fb;
      --blue-mid: #1a7fd4;
      --white: #ffffff;
      --gray-50: #f8fafc;
      --gray-100: #f1f5f9;
      --gray-200: #e2e8f0;
      --gray-300: #cbd5e1;
      --gray-400: #94a3b8;
      --gray-500: #64748b;
      --gray-700: #334155;
      --gray-900: #0f172a;
      --red: #e53e3e;
      --green: #22c55e;
      --orange: #f97316;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
      --shadow: 0 4px 16px rgba(10,102,194,0.10);
      --shadow-lg: 0 8px 32px rgba(10,102,194,0.15);
      --radius: 12px;
      --radius-sm: 8px;
      --radius-lg: 20px;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    body { background: var(--gray-50); color: var(--gray-900); }
    * { font-family: 'Plus Jakarta Sans', sans-serif; }
    a { text-decoration: none; color: inherit; }
    img { max-width: 100%; }
    button { cursor: pointer; border: none; background: none; font-family: inherit; }
    input, textarea, select { font-family: inherit; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--gray-100); }
    ::-webkit-scrollbar-thumb { background: var(--blue); border-radius: 3px; }

    /* Animations */
    @keyframes fadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
    @keyframes slideIn { from { transform:translateX(-100%); } to { transform:translateX(0); } }
    @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.05); } }
    @keyframes shimmer { 0% { background-position:-200% 0; } 100% { background-position:200% 0; } }
    @keyframes spin { to { transform:rotate(360deg); } }
    @keyframes bounceIn { 0%{transform:scale(0.5);opacity:0;} 70%{transform:scale(1.05);} 100%{transform:scale(1);opacity:1;} }

    .fade-in { animation: fadeIn 0.4s ease both; }
    .bounce-in { animation: bounceIn 0.5s cubic-bezier(.36,.07,.19,.97) both; }

    /* Buttons */
    .btn { display:inline-flex; align-items:center; gap:8px; padding:12px 24px; border-radius:var(--radius-sm); font-weight:600; font-size:15px; transition:all 0.2s; cursor:pointer; border:none; }
    .btn-primary { background:var(--blue); color:white; }
    .btn-primary:hover { background:var(--blue-dark); transform:translateY(-1px); box-shadow:var(--shadow); }
    .btn-secondary { background:white; color:var(--blue); border:2px solid var(--blue); }
    .btn-secondary:hover { background:var(--blue-light); }
    .btn-danger { background:var(--red); color:white; }
    .btn-danger:hover { background:#c53030; }
    .btn-sm { padding:8px 16px; font-size:13px; }
    .btn-lg { padding:16px 32px; font-size:17px; }
    .btn-full { width:100%; justify-content:center; }

    /* Cards */
    .card { background:white; border-radius:var(--radius); box-shadow:var(--shadow-sm); overflow:hidden; }

    /* Badge */
    .badge { display:inline-flex; align-items:center; gap:4px; padding:4px 10px; border-radius:20px; font-size:12px; font-weight:600; }
    .badge-blue { background:var(--blue-light); color:var(--blue); }
    .badge-red { background:#fff5f5; color:var(--red); }
    .badge-green { background:#f0fdf4; color:#16a34a; }
    .badge-orange { background:#fff7ed; color:var(--orange); }

    /* Inputs */
    .form-group { display:flex; flex-direction:column; gap:6px; }
    .form-label { font-size:14px; font-weight:600; color:var(--gray-700); }
    .form-input { padding:12px 16px; border:1.5px solid var(--gray-200); border-radius:var(--radius-sm); font-size:15px; outline:none; transition:border-color 0.2s; background:white; }
    .form-input:focus { border-color:var(--blue); box-shadow:0 0 0 3px rgba(10,102,194,0.1); }
    .form-input.error { border-color:var(--red); }

    /* Grid */
    .grid-2 { display:grid; grid-template-columns:repeat(2,1fr); gap:16px; }
    .grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
    .grid-4 { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
    .grid-5 { display:grid; grid-template-columns:repeat(5,1fr); gap:16px; }

    /* Toast */
    .toast-container { position:fixed; top:80px; right:20px; z-index:9999; display:flex; flex-direction:column; gap:8px; }
    .toast { padding:14px 20px; border-radius:var(--radius-sm); color:white; font-weight:600; font-size:14px; box-shadow:var(--shadow-lg); animation:bounceIn 0.3s ease; display:flex; align-items:center; gap:8px; min-width:260px; }
    .toast-success { background:var(--green); }
    .toast-error { background:var(--red); }
    .toast-info { background:var(--blue); }

    /* Responsive */
    @media(max-width:768px) {
      .grid-4,.grid-5 { grid-template-columns:repeat(2,1fr); }
      .grid-3 { grid-template-columns:repeat(2,1fr); }
      .grid-2 { grid-template-columns:1fr; }
      .hide-mobile { display:none !important; }
    }
    @media(max-width:480px) {
      .grid-3,.grid-4,.grid-5 { grid-template-columns:repeat(2,1fr); }
    }

    /* Product Card hover */
    .product-card { transition:transform 0.2s, box-shadow 0.2s; }
    .product-card:hover { transform:translateY(-4px); box-shadow:var(--shadow-lg); }

    /* Star rating */
    .stars { display:flex; gap:2px; }
    .star { color:#fbbf24; font-size:13px; }
    .star.empty { color:var(--gray-300); }

    /* Quantity controls */
    .qty-control { display:flex; align-items:center; border:1.5px solid var(--gray-200); border-radius:var(--radius-sm); overflow:hidden; }
    .qty-btn { width:36px; height:36px; display:flex; align-items:center; justify-content:center; background:var(--gray-100); font-size:18px; font-weight:700; color:var(--gray-700); transition:background 0.15s; border:none; cursor:pointer; }
    .qty-btn:hover { background:var(--blue-light); color:var(--blue); }
    .qty-num { width:44px; text-align:center; font-weight:700; font-size:15px; }

    /* Admin sidebar */
    .admin-layout { display:flex; min-height:100vh; }
    .admin-sidebar { width:240px; background:var(--gray-900); color:white; flex-shrink:0; }
    .admin-content { flex:1; background:var(--gray-50); overflow:auto; }
    @media(max-width:768px) { .admin-sidebar { display:none; } }

    /* Table */
    .table { width:100%; border-collapse:collapse; }
    .table th { background:var(--gray-100); padding:12px 16px; text-align:left; font-size:13px; font-weight:700; color:var(--gray-500); text-transform:uppercase; letter-spacing:0.5px; }
    .table td { padding:14px 16px; border-bottom:1px solid var(--gray-100); font-size:14px; vertical-align:middle; }
    .table tr:hover td { background:var(--gray-50); }

    /* Modal */
    .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.5); z-index:1000; display:flex; align-items:center; justify-content:center; padding:16px; animation:fadeIn 0.2s; }
    .modal { background:white; border-radius:var(--radius-lg); padding:32px; width:100%; max-width:560px; max-height:90vh; overflow-y:auto; animation:bounceIn 0.3s; }

    /* Status pills */
    .status-pending { background:#fff7ed; color:var(--orange); padding:4px 12px; border-radius:20px; font-size:12px; font-weight:700; }
    .status-confirmed { background:var(--blue-light); color:var(--blue); padding:4px 12px; border-radius:20px; font-size:12px; font-weight:700; }
    .status-delivered { background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:12px; font-weight:700; }
    .status-cancelled { background:#fff5f5; color:var(--red); padding:4px 12px; border-radius:20px; font-size:12px; font-weight:700; }

    /* COD badge */
    .cod-badge { display:inline-flex; align-items:center; gap:6px; background:#f0fdf4; color:#16a34a; border:1.5px solid #bbf7d0; border-radius:var(--radius-sm); padding:8px 14px; font-weight:700; font-size:13px; }
    
    /* Flash sale countdown */
    .countdown { display:flex; gap:8px; align-items:center; }
    .countdown-block { background:var(--gray-900); color:white; border-radius:6px; padding:6px 10px; text-align:center; min-width:44px; }
    .countdown-num { font-size:20px; font-weight:800; font-family:'Sora',sans-serif; }
    .countdown-label { font-size:10px; color:var(--gray-400); }
    .countdown-sep { font-size:20px; font-weight:800; color:var(--gray-700); }

    /* Admin login page */
    .admin-login-wrap { min-height:100vh; background:linear-gradient(135deg,#0A66C2 0%,#084f96 100%); display:flex; align-items:center; justify-content:center; padding:24px; }
    .admin-login-card { background:white; border-radius:24px; padding:48px 40px; width:100%; max-width:420px; box-shadow:0 24px 64px rgba(0,0,0,0.25); animation:bounceIn 0.4s ease; }

    /* Image upload area */
    .img-upload-area { border:2px dashed var(--gray-300); border-radius:var(--radius-sm); padding:24px; text-align:center; cursor:pointer; transition:all 0.2s; background:var(--gray-50); }
    .img-upload-area:hover { border-color:var(--blue); background:var(--blue-light); }
    .img-upload-area.has-img { border-style:solid; border-color:var(--blue); padding:8px; }

    /* Order detail modal */
    .order-detail-modal { background:white; border-radius:var(--radius-lg); padding:32px; width:100%; max-width:640px; max-height:90vh; overflow-y:auto; animation:bounceIn 0.3s; }
    .order-detail-row { display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--gray-100); font-size:14px; }
    .order-detail-row:last-child { border-bottom:none; }
  `}</style>
);

// ─── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

const useApp = () => useContext(AppContext);

// ─── Sample Data ──────────────────────────────────────────────────────────────
const SAMPLE_PRODUCTS = [
  { id: "p1", name: "Samsung Galaxy A55 5G", category: "Electronics", price: 42000, originalPrice: 50000, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop", rating: 4.5, reviews: 284, stock: 50, description: "Experience next-gen 5G speed with the Galaxy A55. Features a stunning 6.6-inch Super AMOLED display, 50MP triple camera system, and 5000mAh battery for all-day use.", featured: true, flashSale: true },
  { id: "p2", name: "Apple AirPods Pro Gen 2", category: "Electronics", price: 28000, originalPrice: 35000, image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&h=400&fit=crop", rating: 4.8, reviews: 512, stock: 30, description: "Industry-leading Active Noise Cancellation with Adaptive Audio. Personalized Spatial Audio with dynamic head tracking.", featured: true, flashSale: false },
  { id: "p3", name: "Nike Air Max 270", category: "Fashion", price: 12500, originalPrice: 16000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", rating: 4.3, reviews: 189, stock: 80, description: "The Nike Air Max 270 delivers a bold silhouette and maximum comfort. Features the tallest Air unit yet for superior cushioning.", featured: true, flashSale: true },
  { id: "p4", name: "Logitech MX Master 3S", category: "Electronics", price: 9800, originalPrice: 12000, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop", rating: 4.7, reviews: 341, stock: 25, description: "The ultimate mouse for power users. 8K DPI, ultrafast MagSpeed electromagnetic scrolling, ergonomic design.", featured: false, flashSale: true },
  { id: "p5", name: "Sony WH-1000XM5 Headphones", category: "Electronics", price: 35000, originalPrice: 42000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", rating: 4.9, reviews: 623, stock: 15, description: "Industry-leading noise canceling headphones with 30-hour battery life and crystal clear hands-free calling.", featured: true, flashSale: false },
  { id: "p6", name: "Casio G-Shock Watch", category: "Fashion", price: 8500, originalPrice: 11000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop", rating: 4.4, reviews: 156, stock: 40, description: "Shock-resistant, water-resistant to 200M. Solar powered with world time in 48 cities.", featured: false, flashSale: true },
  { id: "p7", name: "Levi's 511 Slim Jeans", category: "Fashion", price: 4500, originalPrice: 6000, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop", rating: 4.2, reviews: 298, stock: 100, description: "The iconic slim fit from Levi's. Made with stretch denim for all-day comfort and a tailored look.", featured: false, flashSale: false },
  { id: "p8", name: "Philips Air Fryer XXL", category: "Home", price: 18000, originalPrice: 22000, image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400&h=400&fit=crop", rating: 4.6, reviews: 445, stock: 20, description: "Cook healthier meals with up to 90% less fat. 7.3L capacity, digital interface, 7 presets.", featured: true, flashSale: false },
  { id: "p9", name: "Nikon Z50 Mirrorless Camera", category: "Electronics", price: 95000, originalPrice: 110000, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop", rating: 4.7, reviews: 87, stock: 8, description: "Compact APS-C mirrorless camera with 20.9MP DX sensor, 4K UHD video, and 11fps burst shooting.", featured: false, flashSale: false },
  { id: "p10", name: "IKEA BEKANT Desk", category: "Home", price: 22000, originalPrice: 26000, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop", rating: 4.1, reviews: 203, stock: 35, description: "Clean, modern desk with cable management. Available in multiple sizes and colors.", featured: false, flashSale: false },
  { id: "p11", name: "The Ordinary Skincare Set", category: "Beauty", price: 3200, originalPrice: 4500, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop", rating: 4.5, reviews: 512, stock: 60, description: "Complete skincare routine — Niacinamide, Hyaluronic Acid, AHA/BHA peeling solution.", featured: false, flashSale: true },
  { id: "p12", name: "Anker PowerBank 26800mAh", category: "Electronics", price: 5500, originalPrice: 7000, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop", rating: 4.6, reviews: 389, stock: 45, description: "Massive 26800mAh capacity, 65W PD fast charging, powers laptops and phones simultaneously.", featured: false, flashSale: false },
];

const CATEGORIES = [
  { name: "Electronics", icon: "💻", color: "#e8f1fb" },
  { name: "Fashion", icon: "👗", color: "#fdf4ff" },
  { name: "Home", icon: "🏠", color: "#fff7ed" },
  { name: "Beauty", icon: "✨", color: "#fdf2f8" },
  { name: "Sports", icon: "⚽", color: "#f0fdf4" },
  { name: "Books", icon: "📚", color: "#fffbeb" },
];

// ─── Admin Credentials (default — overridable from Settings) ─────────────────
const DEFAULT_ADMIN_EMAIL = "admin@clickandbuy.com";
const DEFAULT_ADMIN_PASSWORD = "Admin@1234";

// ─── Utilities ─────────────────────────────────────────────────────────────────
const formatPrice = (p) => `৳${p.toLocaleString()}`;
const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

const Stars = ({ rating }) => (
  <div className="stars">
    {[1,2,3,4,5].map(i => (
      <span key={i} className={`star ${i <= Math.round(rating) ? "" : "empty"}`}>★</span>
    ))}
  </div>
);

// ─── Toast System ─────────────────────────────────────────────────────────────
const ToastContainer = ({ toasts }) => (
  <div className="toast-container">
    {toasts.map(t => (
      <div key={t.id} className={`toast toast-${t.type}`}>
        <span>{t.type === "success" ? "✓" : t.type === "error" ? "✕" : "ℹ"}</span>
        {t.message}
      </div>
    ))}
  </div>
);

// ─── Header ───────────────────────────────────────────────────────────────────
const Header = ({ page, setPage, cartCount, searchQ, setSearchQ }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);

  useEffect(() => {
    if (cartCount > 0) { setCartBounce(true); setTimeout(() => setCartBounce(false), 400); }
  }, [cartCount]);

  return (
    <>
      <header style={{ background: "var(--blue)", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(10,102,194,0.3)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 16px" }}>
          {/* Top bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 0" }}>
            {/* Logo */}
            <div onClick={() => setPage("home")} style={{ cursor: "pointer", flexShrink: 0 }}>
              <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 24, color: "white", letterSpacing: -1 }}>
                Click<span style={{ color: "#7dd3fc" }}>&</span>Buy
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: 2, marginTop: -2 }}>SHOP SMART</div>
            </div>

            {/* Search */}
            <div style={{ flex: 1, position: "relative", maxWidth: 600 }}>
              <input
                className="form-input"
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                onKeyDown={e => e.key === "Enter" && setPage("search")}
                placeholder="Search products, brands and categories..."
                style={{ width: "100%", paddingRight: 48, borderRadius: 8, border: "none", height: 44 }}
              />
              <button onClick={() => setPage("search")} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", background: "var(--blue)", color: "white", border: "none", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 16 }}>🔍</button>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
              <button className="hide-mobile" onClick={() => setPage("contact")} style={{ color: "white", background: "rgba(255,255,255,0.15)", padding: "8px 16px", borderRadius: 8, fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer" }}>Contact</button>
              <button className="hide-mobile" onClick={() => setPage("admin")} style={{ color: "white", background: "rgba(255,255,255,0.15)", padding: "8px 16px", borderRadius: 8, fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer" }}>Admin</button>
              <button onClick={() => setPage("cart")} style={{ position: "relative", background: "rgba(255,255,255,0.15)", color: "white", padding: "8px 16px", borderRadius: 8, fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                🛒 <span className={cartBounce ? "bounce-in" : ""} style={{ background: "#ef4444", color: "white", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>{cartCount}</span>
              </button>
              <button className="hide-mobile" style={{ background: "rgba(255,255,255,0.15)", color: "white", padding: "8px 16px", borderRadius: 8, fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer" }}>👤 Login</button>
              <button onClick={() => setMobileMenu(!mobileMenu)} style={{ display: "none", background: "rgba(255,255,255,0.15)", color: "white", padding: "8px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 18 }} className="mobile-menu-btn">☰</button>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", gap: 4, paddingBottom: 8, borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: 8, overflowX: "auto" }}>
            {["All Categories", "Electronics", "Fashion", "Home", "Beauty", "Sports", "Flash Sale 🔥"].map(cat => (
              <button key={cat} onClick={() => { if (cat === "Flash Sale 🔥") setPage("flashsale"); else { setSearchQ(cat === "All Categories" ? "" : cat); setPage(cat === "All Categories" ? "home" : "search"); } }} style={{ color: "rgba(255,255,255,0.9)", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, padding: "4px 12px", borderRadius: 6, whiteSpace: "nowrap", flexShrink: 0, transition: "background 0.15s" }}
                onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={e => e.target.style.background = "none"}
              >{cat}</button>
            ))}
          </nav>
        </div>
      </header>
      <style>{`.mobile-menu-btn { display: block !important; } @media(min-width:769px){.mobile-menu-btn{display:none!important;}}`}</style>
    </>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = ({ setPage }) => (
  <footer style={{ background: "var(--gray-900)", color: "white", marginTop: 60 }}>
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px 24px" }}>
      <div className="grid-4" style={{ marginBottom: 40 }}>
        <div>
          <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 12, color: "white" }}>Click<span style={{ color: "#7dd3fc" }}>&</span>Buy</div>
          <p style={{ color: "var(--gray-400)", fontSize: 14, lineHeight: 1.6 }}>Bangladesh's trusted eCommerce platform. Shop smart, live better.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            {["📘","📷","🐦","▶️"].map((icon, i) => (
              <div key={i} style={{ width: 36, height: 36, background: "var(--gray-700)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>{icon}</div>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, color: "white" }}>Quick Links</h4>
          {["Home", "Shop", "Flash Sale", "Contact", "Admin Panel"].map(l => (
            <div key={l} onClick={() => setPage(l.toLowerCase().replace(" ", "").replace("panel", ""))} style={{ color: "var(--gray-400)", fontSize: 14, marginBottom: 8, cursor: "pointer" }}>{l}</div>
          ))}
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, color: "white" }}>Customer Service</h4>
          {["Track Order", "Returns", "FAQ", "Size Guide", "Privacy Policy"].map(l => (
            <div key={l} style={{ color: "var(--gray-400)", fontSize: 14, marginBottom: 8 }}>{l}</div>
          ))}
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, color: "white" }}>Contact Us</h4>
          <div style={{ color: "var(--gray-400)", fontSize: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <span>📍 Dhaka, Bangladesh</span>
            <span>📞 +880 1700-000000</span>
            <span>✉️ support@clickandbuy.com.bd</span>
            <span>🕐 Sat–Thu: 9AM–8PM</span>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--gray-700)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <span style={{ color: "var(--gray-500)", fontSize: 13 }}>© 2025 Click & Buy. All rights reserved.</span>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ color: "var(--gray-500)", fontSize: 13 }}>We accept:</span>
          {["💳 bKash", "💳 Nagad", "🏦 Bank Transfer", "💵 COD"].map(m => (
            <span key={m} style={{ background: "var(--gray-700)", color: "var(--gray-300)", padding: "4px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

// ─── Countdown Timer ──────────────────────────────────────────────────────────
const Countdown = () => {
  const [time, setTime] = useState({ h: 5, m: 32, s: 17 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = n => String(n).padStart(2, "0");
  return (
    <div className="countdown">
      {[["h", time.h], ["m", time.m], ["s", time.s]].map(([label, val], i) => (
        <span key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {i > 0 && <span className="countdown-sep">:</span>}
          <span className="countdown-block">
            <div className="countdown-num">{pad(val)}</div>
            <div className="countdown-label">{label.toUpperCase()}</div>
          </span>
        </span>
      ))}
    </div>
  );
};

// ─── Product Card ─────────────────────────────────────────────────────────────
const ProductCard = ({ product, setPage, setSelectedProduct, addToCart }) => {
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  return (
    <div className="card product-card" style={{ cursor: "pointer" }}>
      <div onClick={() => { setSelectedProduct(product); setPage("product"); }} style={{ position: "relative" }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: 200, objectFit: "cover" }} loading="lazy" />
        {discount > 0 && <span style={{ position: "absolute", top: 10, left: 10, background: "var(--red)", color: "white", padding: "3px 8px", borderRadius: 6, fontSize: 12, fontWeight: 800 }}>-{discount}%</span>}
        {product.flashSale && <span style={{ position: "absolute", top: 10, right: 10, background: "var(--orange)", color: "white", padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>⚡ Flash</span>}
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ fontSize: 12, color: "var(--blue)", fontWeight: 600, marginBottom: 4 }}>{product.category}</div>
        <h3 onClick={() => { setSelectedProduct(product); setPage("product"); }} style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, lineHeight: 1.4, color: "var(--gray-900)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{product.name}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 12, color: "var(--gray-400)" }}>({product.reviews})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: "var(--blue)", fontFamily: "'Sora',sans-serif" }}>{formatPrice(product.price)}</span>
          <span style={{ fontSize: 13, color: "var(--gray-400)", textDecoration: "line-through" }}>{formatPrice(product.originalPrice)}</span>
        </div>
        <button onClick={() => addToCart(product)} className="btn btn-primary btn-full btn-sm" style={{ borderRadius: 8 }}>🛒 Add to Cart</button>
      </div>
    </div>
  );
};

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
const HomePage = ({ products, setPage, setSelectedProduct, addToCart, setSearchQ }) => {
  const [heroSlide, setHeroSlide] = useState(0);
  const heroSlides = [
    { bg: "linear-gradient(135deg, #0A66C2 0%, #0d4f9e 100%)", title: "Next-Gen Electronics", sub: "Up to 40% off Samsung, Apple & More", badge: "NEW ARRIVALS", cta: "Shop Now", img: "💻" },
    { bg: "linear-gradient(135deg, #1a7fd4 0%, #0A66C2 100%)", title: "Flash Sale Today Only!", sub: "Limited stocks — Grab your deal now", badge: "⚡ FLASH SALE", cta: "See Deals", img: "🔥" },
    { bg: "linear-gradient(135deg, #0d4f9e 0%, #06357a 100%)", title: "Free Delivery Nationwide", sub: "Cash on Delivery available on all orders", badge: "🚚 FREE SHIPPING", cta: "Start Shopping", img: "📦" },
  ];

  useEffect(() => {
    const len = heroSlides.length;
    const t = setInterval(() => setHeroSlide(s => (s + 1) % len), 5000);
    return () => clearInterval(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const slide = heroSlides[heroSlide];
  const featured = products.filter(p => p.featured);
  const flashSale = products.filter(p => p.flashSale);

  return (
    <div className="fade-in">
      {/* Hero */}
      <div style={{ background: slide.bg, transition: "background 0.8s", padding: "60px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)", fontSize: 160, opacity: 0.08, userSelect: "none" }}>{slide.img}</div>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <span className="badge badge-blue" style={{ marginBottom: 16, background: "rgba(255,255,255,0.2)", color: "white" }}>{slide.badge}</span>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 800, color: "white", fontFamily: "'Sora',sans-serif", lineHeight: 1.15, marginBottom: 16, maxWidth: 600 }}>{slide.title}</h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.85)", marginBottom: 32, maxWidth: 480 }}>{slide.sub}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => setPage("search")} className="btn btn-lg" style={{ background: "white", color: "var(--blue)", fontWeight: 800 }}>{slide.cta} →</button>
            <button onClick={() => setPage("flashsale")} className="btn btn-lg" style={{ background: "rgba(255,255,255,0.15)", color: "white", border: "2px solid rgba(255,255,255,0.4)" }}>⚡ Flash Sale</button>
          </div>
          {/* Dots */}
          <div style={{ display: "flex", gap: 8, marginTop: 32 }}>
            {heroSlides.map((_, i) => (
              <div key={i} onClick={() => setHeroSlide(i)} style={{ width: i === heroSlide ? 28 : 8, height: 8, borderRadius: 4, background: i === heroSlide ? "white" : "rgba(255,255,255,0.4)", cursor: "pointer", transition: "all 0.3s" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div style={{ background: "var(--blue-dark)", padding: "12px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "center", gap: "clamp(16px,4vw,48px)", flexWrap: "wrap" }}>
          {["🚚 Free Delivery Nationwide", "💵 Cash on Delivery", "🔄 7-Day Easy Return", "🔒 Secure Payments", "⭐ 1M+ Happy Customers"].map(t => (
            <span key={t} style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 16px" }}>
        {/* Categories */}
        <section style={{ padding: "48px 0 24px" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24, color: "var(--gray-900)", fontFamily: "'Sora',sans-serif" }}>Shop by Category</h2>
          <div className="grid-6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 16 }}>
            {CATEGORIES.map(cat => (
              <div key={cat.name} onClick={() => { setSearchQ(cat.name); setPage("search"); }} style={{ background: cat.color, borderRadius: "var(--radius)", padding: "24px 16px", textAlign: "center", cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", border: "1.5px solid transparent" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; e.currentTarget.style.borderColor = "var(--blue)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; e.currentTarget.style.borderColor = "transparent"; }}
              >
                <div style={{ fontSize: 36, marginBottom: 8 }}>{cat.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "var(--gray-700)" }}>{cat.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Flash Sale */}
        <section style={{ padding: "24px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <h2 style={{ fontSize: 26, fontWeight: 800, color: "var(--gray-900)", fontFamily: "'Sora',sans-serif" }}>⚡ Flash Sale</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14, color: "var(--gray-500)", fontWeight: 600 }}>Ends in:</span>
                <Countdown />
              </div>
            </div>
            <button onClick={() => setPage("flashsale")} className="btn btn-secondary btn-sm">See All →</button>
          </div>
          <div className="grid-4">
            {flashSale.slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} />
            ))}
          </div>
        </section>

        {/* Banner */}
        <div style={{ background: "linear-gradient(135deg, var(--blue) 0%, var(--blue-dark) 100%)", borderRadius: "var(--radius-lg)", padding: "clamp(24px,4vw,48px)", margin: "24px 0", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", right: -20, top: -20, fontSize: 200, opacity: 0.05 }}>📦</div>
          <div>
            <div className="badge" style={{ background: "rgba(255,255,255,0.2)", color: "white", marginBottom: 12 }}>LIMITED TIME OFFER</div>
            <h3 style={{ fontSize: "clamp(20px,3vw,32px)", fontWeight: 800, color: "white", fontFamily: "'Sora',sans-serif", marginBottom: 8 }}>Get Extra 10% Off</h3>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 15 }}>On orders above ৳5,000 — Use code <strong style={{ color: "#7dd3fc" }}>CLICKBUY10</strong></p>
          </div>
          <button onClick={() => setPage("search")} className="btn btn-lg" style={{ background: "white", color: "var(--blue)", fontWeight: 800, flexShrink: 0 }}>Shop Now →</button>
        </div>

        {/* Featured Products */}
        <section style={{ padding: "24px 0 48px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: "var(--gray-900)", fontFamily: "'Sora',sans-serif" }}>Featured Products</h2>
            <button onClick={() => setPage("search")} className="btn btn-secondary btn-sm">View All →</button>
          </div>
          <div className="grid-4">
            {featured.map(p => (
              <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} />
            ))}
          </div>
        </section>

        {/* All Products */}
        <section style={{ paddingBottom: 48 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "var(--gray-900)", fontFamily: "'Sora',sans-serif", marginBottom: 20 }}>All Products</h2>
          <div className="grid-4">
            {products.map(p => (
              <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
const SearchPage = ({ products, setPage, setSelectedProduct, addToCart, searchQ, setSearchQ }) => {
  const [sortBy, setSortBy] = useState("default");
  const [filterCat, setFilterCat] = useState("All");

  let filtered = products.filter(p =>
    !searchQ || p.name.toLowerCase().includes(searchQ.toLowerCase()) || p.category.toLowerCase().includes(searchQ.toLowerCase())
  );
  if (filterCat !== "All") filtered = filtered.filter(p => p.category === filterCat);
  if (sortBy === "price_asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price_desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 16px" }} className="fade-in">
      <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <h2 style={{ fontSize: 22, fontWeight: 800 }}>{searchQ ? `Results for "${searchQ}"` : "All Products"}</h2>
        <span style={{ color: "var(--gray-400)", fontSize: 14 }}>({filtered.length} items)</span>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <select className="form-input" value={filterCat} onChange={e => setFilterCat(e.target.value)} style={{ width: "auto" }}>
          <option>All</option>
          {CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}
        </select>
        <select className="form-input" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: "auto" }}>
          <option value="default">Sort: Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
          <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>No products found</h3>
          <p style={{ color: "var(--gray-400)" }}>Try a different search term</p>
        </div>
      ) : (
        <div className="grid-4">
          {filtered.map(p => <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} />)}
        </div>
      )}
    </div>
  );
};

// ─── PRODUCT PAGE ─────────────────────────────────────────────────────────────
const ProductPage = ({ product, setPage, addToCart, products, setSelectedProduct }) => {
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  if (!product) return null;

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const images = [product.image, product.image, product.image]; // simulate gallery

  const handleBuyNow = () => {
    addToCart(product, qty);
    setPage("cart");
  };

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 16px" }} className="fade-in">
      {/* Breadcrumb */}
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 24, fontSize: 14, color: "var(--gray-400)", flexWrap: "wrap" }}>
        <span onClick={() => setPage("home")} style={{ cursor: "pointer", color: "var(--blue)" }}>Home</span>
        <span>›</span>
        <span onClick={() => { setPage("search"); }} style={{ cursor: "pointer", color: "var(--blue)" }}>{product.category}</span>
        <span>›</span>
        <span style={{ color: "var(--gray-700)" }}>{product.name}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 32, marginBottom: 48 }}>
        {/* Image Gallery */}
        <div>
          <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", marginBottom: 12, border: "1.5px solid var(--gray-200)", background: "white" }}>
            <img src={images[activeImg]} alt={product.name} style={{ width: "100%", height: 420, objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {images.map((img, i) => (
              <img key={i} src={img} alt="" onClick={() => setActiveImg(i)} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: "var(--radius-sm)", cursor: "pointer", border: `2px solid ${i === activeImg ? "var(--blue)" : "var(--gray-200)"}` }} />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="badge badge-blue" style={{ marginBottom: 12 }}>{product.category}</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12, lineHeight: 1.3, fontFamily: "'Sora',sans-serif" }}>{product.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <Stars rating={product.rating} />
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--blue)" }}>{product.rating}</span>
            <span style={{ fontSize: 14, color: "var(--gray-400)" }}>{product.reviews} reviews</span>
            <span style={{ fontSize: 14, color: product.stock > 0 ? "var(--green)" : "var(--red)", fontWeight: 700 }}>{product.stock > 0 ? `✓ In Stock (${product.stock})` : "✕ Out of Stock"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: "var(--blue)", fontFamily: "'Sora',sans-serif" }}>{formatPrice(product.price)}</span>
            <div>
              <span style={{ fontSize: 18, color: "var(--gray-400)", textDecoration: "line-through", display: "block" }}>{formatPrice(product.originalPrice)}</span>
              <span style={{ background: "var(--red)", color: "white", padding: "2px 8px", borderRadius: 6, fontSize: 13, fontWeight: 800 }}>-{discount}% OFF</span>
            </div>
          </div>
          <p style={{ fontSize: 15, color: "var(--gray-500)", lineHeight: 1.7, marginBottom: 24 }}>{product.description}</p>

          {/* COD Badge */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
            <div className="cod-badge">💵 Cash on Delivery Available</div>
            <div className="cod-badge">🚚 Free Delivery</div>
            <div className="cod-badge">🔄 7-Day Return</div>
          </div>

          {/* Quantity */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
            <span style={{ fontWeight: 700 }}>Quantity:</span>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => { addToCart(product, qty); }} className="btn btn-secondary btn-lg" style={{ flex: 1, minWidth: 160 }}>🛒 Add to Cart</button>
            <button onClick={handleBuyNow} className="btn btn-primary btn-lg" style={{ flex: 1, minWidth: 160 }}>⚡ Buy Now</button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20, fontFamily: "'Sora',sans-serif" }}>Related Products</h2>
          <div className="grid-4">
            {related.map(p => <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} />)}
          </div>
        </section>
      )}
    </div>
  );
};

// ─── CART PAGE ────────────────────────────────────────────────────────────────
const CartPage = ({ cart, setCart, setPage, addToCart }) => {
  const updateQty = (id, qty) => {
    if (qty < 1) return removeItem(id);
    setCart(c => c.map(i => i.id === id ? { ...i, qty } : i));
  };
  const removeItem = (id) => setCart(c => c.filter(i => i.id !== id));
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 5000 ? 0 : 80;
  const total = subtotal + shipping;

  if (cart.length === 0) return (
    <div style={{ textAlign: "center", padding: "100px 24px" }} className="fade-in">
      <div style={{ fontSize: 80, marginBottom: 20 }}>🛒</div>
      <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Your cart is empty</h2>
      <p style={{ color: "var(--gray-400)", marginBottom: 32 }}>Add some products and come back here!</p>
      <button onClick={() => setPage("home")} className="btn btn-primary btn-lg">Start Shopping</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }} className="fade-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 32, fontFamily: "'Sora',sans-serif" }}>Shopping Cart ({cart.length} items)</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>
        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {cart.map(item => (
            <div key={item.id} className="card" style={{ padding: 20, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              <img src={item.image} alt={item.name} style={{ width: 100, height: 100, objectFit: "cover", borderRadius: "var(--radius-sm)", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: 12, color: "var(--blue)", fontWeight: 600, marginBottom: 4 }}>{item.category}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{item.name}</h3>
                <div style={{ fontSize: 18, fontWeight: 800, color: "var(--blue)", fontFamily: "'Sora',sans-serif" }}>{formatPrice(item.price)}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "var(--gray-700)" }}>{formatPrice(item.price * item.qty)}</div>
                <button onClick={() => removeItem(item.id)} style={{ color: "var(--red)", fontSize: 13, fontWeight: 600, border: "none", background: "none", cursor: "pointer" }}>✕ Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="card" style={{ padding: 24, position: "sticky", top: 80 }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20 }}>Order Summary</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <span style={{ color: "var(--gray-500)" }}>Subtotal ({cart.reduce((s,i)=>s+i.qty,0)} items)</span>
              <span style={{ fontWeight: 700 }}>{formatPrice(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <span style={{ color: "var(--gray-500)" }}>Shipping</span>
              <span style={{ fontWeight: 700, color: shipping === 0 ? "var(--green)" : "inherit" }}>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
            </div>
            {shipping > 0 && <p style={{ fontSize: 12, color: "var(--gray-400)" }}>Add {formatPrice(5000 - subtotal)} more for free shipping</p>}
          </div>
          <div style={{ borderTop: "2px solid var(--gray-100)", paddingTop: 16, marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, fontWeight: 800 }}>
              <span>Total</span>
              <span style={{ color: "var(--blue)", fontFamily: "'Sora',sans-serif" }}>{formatPrice(total)}</span>
            </div>
          </div>
          <div className="cod-badge" style={{ marginBottom: 16, width: "100%", justifyContent: "center" }}>💵 Cash on Delivery</div>
          <button onClick={() => setPage("checkout")} className="btn btn-primary btn-full btn-lg">Proceed to Checkout →</button>
          <button onClick={() => setPage("home")} className="btn btn-secondary btn-full" style={{ marginTop: 10 }}>← Continue Shopping</button>
        </div>
      </div>
    </div>
  );
};

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
const CheckoutPage = ({ cart, setCart, setPage, addOrder }) => {
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", note: "" });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const [orderId, setOrderId] = useState("");

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 5000 ? 0 : 80;
  const total = subtotal + shipping;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim() || !/^01[3-9]\d{8}$/.test(form.phone.replace(/\s/g,""))) e.phone = "Enter a valid BD phone number";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setPlacing(true);
    setTimeout(() => {
      const id = "CB" + Date.now().toString().slice(-6);
      setOrderId(id);
      addOrder({ id, items: cart, customer: form, total, subtotal, shipping, status: "Pending", date: new Date().toISOString() });
      setCart([]);
      setPlacing(false);
      setDone(true);
    }, 1800);
  };

  if (cart.length === 0 && !done) return (
    <div style={{ textAlign: "center", padding: "80px 24px" }}>
      <h2>Your cart is empty!</h2>
      <button onClick={() => setPage("home")} className="btn btn-primary" style={{ marginTop: 20 }}>Go Shopping</button>
    </div>
  );

  if (done) return (
    <div style={{ maxWidth: 560, margin: "60px auto", padding: "0 16px", textAlign: "center" }} className="bounce-in">
      <div className="card" style={{ padding: 48 }}>
        <div style={{ width: 80, height: 80, background: "#f0fdf4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 40 }}>✅</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: "var(--green)", marginBottom: 8, fontFamily: "'Sora',sans-serif" }}>Order Placed!</h2>
        <p style={{ fontSize: 16, color: "var(--gray-500)", marginBottom: 20 }}>Thank you, <strong>{form.name}</strong>! Your order has been received.</p>
        <div style={{ background: "var(--gray-100)", borderRadius: "var(--radius-sm)", padding: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 13, color: "var(--gray-500)", marginBottom: 4 }}>Order ID</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "var(--blue)", fontFamily: "'Sora',sans-serif" }}>#{orderId}</div>
        </div>
        <div className="cod-badge" style={{ justifyContent: "center", marginBottom: 24, fontSize: 15 }}>💵 Payment: Cash on Delivery</div>
        <p style={{ color: "var(--gray-500)", fontSize: 14, marginBottom: 24 }}>Our team will contact you at <strong>{form.phone}</strong> to confirm your order. Estimated delivery: 2-4 business days.</p>
        <button onClick={() => setPage("home")} className="btn btn-primary btn-full btn-lg">Continue Shopping</button>
      </div>
    </div>
  );

  const Field = ({ name, label, placeholder, type = "text" }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {type === "textarea" ? (
        <textarea className={`form-input ${errors[name] ? "error" : ""}`} value={form[name]} onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))} placeholder={placeholder} rows={3} style={{ resize: "vertical" }} />
      ) : (
        <input className={`form-input ${errors[name] ? "error" : ""}`} type={type} value={form[name]} onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))} placeholder={placeholder} />
      )}
      {errors[name] && <span style={{ color: "var(--red)", fontSize: 12 }}>{errors[name]}</span>}
    </div>
  );

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 16px" }} className="fade-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 32, fontFamily: "'Sora',sans-serif" }}>Checkout</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>
        {/* Form */}
        <div className="card" style={{ padding: 32 }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 24 }}>📦 Delivery Information</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Field name="name" label="Full Name *" placeholder="Enter your full name" />
            <Field name="phone" label="Phone Number *" placeholder="01XXXXXXXXX" type="tel" />
            <Field name="address" label="Delivery Address *" placeholder="House/Flat, Road, Area" type="textarea" />
            <Field name="city" label="City / District *" placeholder="e.g. Dhaka, Chittagong, Sylhet" />
            <Field name="note" label="Order Note (Optional)" placeholder="Any special instructions?" type="textarea" />
          </div>

          <div style={{ marginTop: 32, padding: 20, background: "var(--gray-100)", borderRadius: "var(--radius-sm)" }}>
            <h4 style={{ fontWeight: 700, marginBottom: 12 }}>💵 Payment Method</h4>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "white", borderRadius: "var(--radius-sm)", border: "2px solid var(--blue)" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>Cash on Delivery</div>
                <div style={{ fontSize: 12, color: "var(--gray-400)" }}>Pay when your order arrives</div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div>
          <div className="card" style={{ padding: 24, marginBottom: 16 }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16, maxHeight: 240, overflowY: "auto" }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <img src={item.image} alt="" style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: "var(--gray-400)" }}>x{item.qty}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{formatPrice(item.price * item.qty)}</div>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid var(--gray-100)", paddingTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: "var(--gray-500)" }}>Subtotal</span><span style={{ fontWeight: 700 }}>{formatPrice(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: "var(--gray-500)" }}>Shipping</span><span style={{ fontWeight: 700, color: shipping === 0 ? "var(--green)" : "inherit" }}>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, fontWeight: 800, borderTop: "2px solid var(--gray-100)", paddingTop: 12, marginTop: 4 }}>
                <span>Total</span><span style={{ color: "var(--blue)", fontFamily: "'Sora',sans-serif" }}>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
          <button onClick={handleSubmit} disabled={placing} className="btn btn-primary btn-full btn-lg" style={{ opacity: placing ? 0.8 : 1 }}>
            {placing ? "⏳ Placing Order..." : "✅ Place Order (COD)"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── FLASH SALE PAGE ──────────────────────────────────────────────────────────
const FlashSalePage = ({ products, setPage, setSelectedProduct, addToCart }) => {
  const flashProducts = products.filter(p => p.flashSale);
  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 16px 48px" }} className="fade-in">
      <div style={{ background: "linear-gradient(135deg, #ff6b35 0%, #f7c59f 100%)", borderRadius: "0 0 var(--radius-lg) var(--radius-lg)", padding: "40px 32px", marginBottom: 32, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
        <div>
          <h1 style={{ fontSize: 40, fontWeight: 800, color: "white", fontFamily: "'Sora',sans-serif", marginBottom: 8 }}>⚡ Flash Sale</h1>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 16 }}>Huge discounts — limited time only!</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
          <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>Ends in:</span>
          <Countdown />
        </div>
      </div>
      <div className="grid-4">
        {flashProducts.map(p => <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} />)}
      </div>
    </div>
  );
};

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const { addToast } = useApp();

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) { addToast("Please fill in all required fields", "error"); return; }
    setSent(true);
    addToast("Message sent! We'll reply within 24 hours.", "success");
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 16px" }} className="fade-in">
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontSize: 40, fontWeight: 800, fontFamily: "'Sora',sans-serif", marginBottom: 12 }}>Contact Us</h1>
        <p style={{ fontSize: 17, color: "var(--gray-500)" }}>We're here to help you. Get in touch anytime!</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 32 }}>
        {/* Info */}
        <div>
          <div className="card" style={{ padding: 32, marginBottom: 20 }}>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, fontFamily: "'Sora',sans-serif" }}>Get in Touch</h3>
            {[
              { icon: "📍", label: "Address", val: "123 Gulshan Avenue, Dhaka 1212, Bangladesh" },
              { icon: "📞", label: "Phone", val: "+880 1700-000000" },
              { icon: "✉️", label: "Email", val: "support@clickandbuy.com.bd" },
              { icon: "🕐", label: "Hours", val: "Saturday–Thursday, 9AM–8PM" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: 16, marginBottom: 20, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, background: "var(--blue-light)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 2 }}>{item.label}</div>
                  <div style={{ color: "var(--gray-500)", fontSize: 14 }}>{item.val}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: 24, background: "var(--blue)", color: "white" }}>
            <h4 style={{ fontWeight: 800, marginBottom: 12 }}>Follow Us</h4>
            <div style={{ display: "flex", gap: 12 }}>
              {["📘 Facebook", "📷 Instagram", "🐦 Twitter"].map(s => (
                <span key={s} style={{ background: "rgba(255,255,255,0.2)", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="card" style={{ padding: 32 }}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8, color: "var(--green)" }}>Message Sent!</h3>
              <p style={{ color: "var(--gray-500)" }}>We'll get back to you within 24 hours.</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", message: "" }); }} className="btn btn-secondary" style={{ marginTop: 20 }}>Send Another</button>
            </div>
          ) : (
            <>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24, fontFamily: "'Sora',sans-serif" }}>Send a Message</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { name: "name", label: "Full Name *", placeholder: "Your name" },
                  { name: "email", label: "Email Address *", placeholder: "your@email.com", type: "email" },
                  { name: "phone", label: "Phone Number", placeholder: "01XXXXXXXXX" },
                ].map(f => (
                  <div key={f.name} className="form-group">
                    <label className="form-label">{f.label}</label>
                    <input className="form-input" type={f.type || "text"} value={form[f.name]} onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))} placeholder={f.placeholder} />
                  </div>
                ))}
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea className="form-input" value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="How can we help you?" rows={5} style={{ resize: "vertical" }} />
                </div>
                <button onClick={handleSubmit} className="btn btn-primary btn-full btn-lg">Send Message ✈️</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── SETTINGS TAB ────────────────────────────────────────────────────────────
const SettingsTab = ({ adminEmail, adminPassword, onSave }) => {
  const [form, setForm] = useState({ email: adminEmail, currentPassword: "", newPassword: "", confirmPassword: "" });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.currentPassword) e.currentPassword = "Enter your current password";
    else if (form.currentPassword !== adminPassword) e.currentPassword = "Current password is incorrect";
    if (!form.newPassword) e.newPassword = "Enter a new password";
    else if (form.newPassword.length < 6) e.newPassword = "Password must be at least 6 characters";
    if (!form.confirmPassword) e.confirmPassword = "Please confirm your new password";
    else if (form.newPassword !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    setSuccess(true);
    onSave(form.email.trim().toLowerCase(), form.newPassword);
  };

  const PassInput = ({ field, label, show, toggle, placeholder }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div style={{ position: "relative" }}>
        <input
          className={`form-input ${errors[field] ? "error" : ""}`}
          type={show ? "text" : "password"}
          value={form[field]}
          onChange={e => { setForm(p => ({ ...p, [field]: e.target.value })); setErrors(p => ({ ...p, [field]: "" })); }}
          placeholder={placeholder}
          style={{ width: "100%", paddingRight: 48 }}
        />
        <button onClick={toggle} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "var(--gray-400)" }}>
          {show ? "🙈" : "👁️"}
        </button>
      </div>
      {errors[field] && <span style={{ color: "var(--red)", fontSize: 12, fontWeight: 600 }}>{errors[field]}</span>}
    </div>
  );

  return (
    <div className="fade-in" style={{ maxWidth: 560 }}>
      {success && (
        <div style={{ background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: "var(--radius-sm)", padding: "14px 18px", marginBottom: 20, color: "#16a34a", fontWeight: 600, display: "flex", gap: 8, alignItems: "center", fontSize: 14 }}>
          ✅ Credentials updated! Redirecting to login...
        </div>
      )}

      {/* Change Email */}
      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>📧 Admin Email</h3>
        <p style={{ fontSize: 13, color: "var(--gray-400)", marginBottom: 20 }}>Change the email address used to login to the admin panel.</p>
        <div className="form-group">
          <label className="form-label">New Email Address</label>
          <input
            className={`form-input ${errors.email ? "error" : ""}`}
            type="email"
            value={form.email}
            onChange={e => { setForm(p => ({ ...p, email: e.target.value })); setErrors(p => ({ ...p, email: "" })); }}
            placeholder="admin@clickandbuy.com"
          />
          {errors.email && <span style={{ color: "var(--red)", fontSize: 12, fontWeight: 600 }}>{errors.email}</span>}
        </div>
        <div style={{ marginTop: 12, padding: "10px 14px", background: "var(--blue-light)", borderRadius: "var(--radius-sm)", fontSize: 13 }}>
          <span style={{ color: "var(--gray-500)" }}>Current email: </span>
          <strong style={{ color: "var(--blue)" }}>{adminEmail}</strong>
        </div>
      </div>

      {/* Change Password */}
      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>🔑 Change Password</h3>
        <p style={{ fontSize: 13, color: "var(--gray-400)", marginBottom: 20 }}>You must enter your current password to set a new one.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PassInput field="currentPassword" label="Current Password *" show={showCurrent} toggle={() => setShowCurrent(s => !s)} placeholder="Enter current password" />
          <PassInput field="newPassword" label="New Password *" show={showNew} toggle={() => setShowNew(s => !s)} placeholder="Min. 6 characters" />
          <PassInput field="confirmPassword" label="Confirm New Password *" show={showConfirm} toggle={() => setShowConfirm(s => !s)} placeholder="Repeat new password" />

          {/* Strength indicator */}
          {form.newPassword && (() => {
            const p = form.newPassword;
            const strength = [p.length >= 8, /[A-Z]/.test(p), /[0-9]/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length;
            const labels = ["", "Weak", "Fair", "Good", "Strong"];
            const colors = ["", "var(--red)", "var(--orange)", "#eab308", "var(--green)"];
            return (
              <div>
                <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= strength ? colors[strength] : "var(--gray-200)", transition: "background 0.3s" }} />
                  ))}
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: colors[strength] }}>Password Strength: {labels[strength]}</span>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Tips */}
      <div style={{ padding: "14px 18px", background: "#fffbeb", border: "1.5px solid #fde68a", borderRadius: "var(--radius-sm)", marginBottom: 24, fontSize: 13 }}>
        <div style={{ fontWeight: 700, marginBottom: 6, color: "#92400e" }}>💡 Password Tips</div>
        <div style={{ color: "#78350f", lineHeight: 1.8 }}>
          ✓ At least 8 characters &nbsp;|&nbsp; ✓ Include uppercase letters<br/>
          ✓ Include numbers &nbsp;|&nbsp; ✓ Include special characters (!@#$%)
        </div>
      </div>

      <button onClick={handleSave} disabled={success} className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center", opacity: success ? 0.7 : 1 }}>
        {success ? "✅ Saved!" : "💾 Save Changes & Re-login"}
      </button>
    </div>
  );
};

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
const AdminLogin = ({ onLogin, adminEmail, adminPassword }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError("");
    if (!email || !password) { setError("Please enter both email and password."); return; }
    setLoading(true);
    setTimeout(() => {
      if (email.trim().toLowerCase() === adminEmail.toLowerCase() && password === adminPassword) {
        onLogin();
      } else {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-card">
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 64, height: 64, background: "var(--blue)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 16px" }}>🔐</div>
          <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 26, color: "var(--gray-900)" }}>
            Click<span style={{ color: "var(--blue)" }}>&</span>Buy
          </div>
          <div style={{ fontSize: 14, color: "var(--gray-400)", marginTop: 4, fontWeight: 600 }}>Admin Panel — Secure Login</div>
        </div>

        {error && (
          <div style={{ background: "#fff5f5", border: "1.5px solid #fed7d7", borderRadius: "var(--radius-sm)", padding: "12px 16px", marginBottom: 20, color: "var(--red)", fontSize: 14, fontWeight: 600, display: "flex", gap: 8, alignItems: "center" }}>
            ⚠️ {error}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="admin@clickandbuy.com"
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                className="form-input"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                placeholder="Enter your password"
                style={{ width: "100%", paddingRight: 48 }}
                autoComplete="current-password"
              />
              <button onClick={() => setShowPass(s => !s)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "var(--gray-400)" }}>
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          <button onClick={handleLogin} disabled={loading} className="btn btn-primary btn-full btn-lg" style={{ marginTop: 8, opacity: loading ? 0.8 : 1 }}>
            {loading ? "⏳ Logging in..." : "🔓 Login to Admin Panel"}
          </button>
        </div>

        <div style={{ marginTop: 24, padding: 16, background: "var(--blue-light)", borderRadius: "var(--radius-sm)", fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: "var(--blue)", marginBottom: 6 }}>📋 Current Credentials</div>
          <div style={{ color: "var(--gray-700)" }}>Email: <strong>{adminEmail}</strong></div>
          <div style={{ color: "var(--gray-700)" }}>Password: <strong>{"•".repeat(adminPassword.length)}</strong></div>
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
const AdminPage = ({ products, setProducts, orders, setOrders, setPage }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState(DEFAULT_ADMIN_EMAIL);
  const [adminPassword, setAdminPassword] = useState(DEFAULT_ADMIN_PASSWORD);
  const [tab, setTab] = useState("dashboard");
  const [showProductModal, setShowProductModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { addToast } = useApp();

  // Show login wall if not authenticated
  if (!isLoggedIn) return <AdminLogin onLogin={() => setIsLoggedIn(true)} adminEmail={adminEmail} adminPassword={adminPassword} />;

  const tabs = [
    { id: "dashboard", label: "📊 Dashboard" },
    { id: "products", label: "📦 Products" },
    { id: "orders", label: "🧾 Orders" },
    { id: "settings", label: "⚙️ Settings" },
  ];

  const totalRevenue = orders.filter(o => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === "Pending").length;

  const updateOrderStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    if (selectedOrder?.id === id) setSelectedOrder(prev => ({ ...prev, status }));
    addToast(`Order status updated to ${status}`, "success");
  };

  const deleteProduct = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
      addToast("Product deleted", "success");
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className="admin-sidebar" style={{ padding: "0", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 20, color: "white" }}>Click<span style={{ color: "#7dd3fc" }}>&</span>Buy</div>
          <div style={{ fontSize: 11, color: "var(--gray-400)", marginTop: 2 }}>ADMIN PANEL</div>
        </div>
        <nav style={{ padding: "16px 12px", flex: 1 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "12px 16px", borderRadius: 10, marginBottom: 4, background: tab === t.id ? "var(--blue)" : "transparent", color: tab === t.id ? "white" : "var(--gray-400)", fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer", transition: "all 0.15s" }}>
              {t.label}
            </button>
          ))}
          <button onClick={() => setPage && setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "12px 16px", borderRadius: 10, marginBottom: 4, background: "transparent", color: "var(--gray-400)", fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer", marginTop: 8 }}>
            🏠 Back to Shop
          </button>
        </nav>
        <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ padding: "12px 16px", marginBottom: 8 }}>
            <div style={{ fontSize: 12, color: "var(--gray-500)", marginBottom: 2 }}>Logged in as</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "white", wordBreak: "break-all" }}>{adminEmail}</div>
          </div>
          <button onClick={() => setIsLoggedIn(false)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "12px 16px", borderRadius: 10, background: "rgba(229,62,62,0.15)", color: "#fc8181", fontWeight: 600, fontSize: 14, border: "1px solid rgba(229,62,62,0.3)", cursor: "pointer" }}>
            🔒 Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="admin-content" style={{ padding: "24px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, fontFamily: "'Sora',sans-serif" }}>
            {tab === "dashboard" ? "Dashboard" : tab === "products" ? "Products" : tab === "orders" ? "Orders" : "⚙️ Settings"}
          </h1>
          {tab === "products" && (
            <button onClick={() => { setEditProduct(null); setShowProductModal(true); }} className="btn btn-primary">+ Add Product</button>
          )}
        </div>

        {/* Dashboard */}
        {tab === "dashboard" && (
          <div className="fade-in">
            <div className="grid-4" style={{ marginBottom: 32 }}>
              {[
                { label: "Total Revenue", value: formatPrice(totalRevenue), icon: "💰", color: "var(--blue)", bg: "var(--blue-light)" },
                { label: "Total Orders", value: orders.length, icon: "📦", color: "var(--orange)", bg: "#fff7ed" },
                { label: "Pending Orders", value: pendingOrders, icon: "⏳", color: "var(--orange)", bg: "#fff7ed" },
                { label: "Total Products", value: products.length, icon: "🏷️", color: "var(--green)", bg: "#f0fdf4" },
              ].map(stat => (
                <div key={stat.label} className="card" style={{ padding: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 13, color: "var(--gray-400)", fontWeight: 600, marginBottom: 8 }}>{stat.label}</div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: stat.color, fontFamily: "'Sora',sans-serif" }}>{stat.value}</div>
                    </div>
                    <div style={{ width: 48, height: 48, background: stat.bg, borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{stat.icon}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20 }}>Recent Orders</h3>
              {orders.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px", color: "var(--gray-400)" }}>No orders yet</div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table className="table">
                    <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                    <tbody>
                      {orders.slice(0, 8).map(o => (
                        <tr key={o.id}>
                          <td><strong>#{o.id}</strong></td>
                          <td>{o.customer.name}</td>
                          <td>{o.items.reduce((s,i)=>s+i.qty,0)} items</td>
                          <td><strong>{formatPrice(o.total)}</strong></td>
                          <td><span className={`status-${o.status.toLowerCase()}`}>{o.status}</span></td>
                          <td>{new Date(o.date).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Products */}
        {tab === "products" && (
          <div className="fade-in card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table className="table">
                <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td><img src={p.image} alt="" style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }} /></td>
                      <td style={{ maxWidth: 220 }}><strong style={{ fontSize: 14 }}>{p.name}</strong></td>
                      <td><span className="badge badge-blue">{p.category}</span></td>
                      <td><strong style={{ color: "var(--blue)" }}>{formatPrice(p.price)}</strong></td>
                      <td><span style={{ color: p.stock < 10 ? "var(--red)" : "var(--green)", fontWeight: 700 }}>{p.stock}</span></td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button onClick={() => { setEditProduct(p); setShowProductModal(true); }} className="btn btn-secondary btn-sm">✏️ Edit</button>
                          <button onClick={() => deleteProduct(p.id)} className="btn btn-danger btn-sm">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders */}
        {tab === "orders" && (
          <div className="fade-in card" style={{ padding: 0, overflow: "hidden" }}>
            {orders.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px", color: "var(--gray-400)" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
                <p>No orders yet. Orders will appear here once customers place them.</p>
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Phone</th>
                      <th>City</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id}>
                        <td><strong style={{ color: "var(--blue)" }}>#{o.id}</strong></td>
                        <td style={{ fontWeight: 600 }}>{o.customer.name}</td>
                        <td>{o.customer.phone}</td>
                        <td>{o.customer.city}</td>
                        <td style={{ textAlign: "center" }}>{o.items.reduce((s,i)=>s+i.qty,0)}</td>
                        <td><strong style={{ color: "var(--blue)" }}>{formatPrice(o.total)}</strong></td>
                        <td><span className={`status-${o.status.toLowerCase()}`}>{o.status}</span></td>
                        <td>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            <button onClick={() => setSelectedOrder(o)} className="btn btn-secondary btn-sm" style={{ whiteSpace: "nowrap" }}>📋 Details</button>
                            <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)} className="form-input" style={{ padding: "6px 8px", fontSize: 12, width: "auto", minWidth: 110 }}>
                              <option>Pending</option>
                              <option>Confirmed</option>
                              <option>Delivered</option>
                              <option>Cancelled</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setSelectedOrder(null)}>
          <div className="order-detail-modal">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Order #{selectedOrder.id}</h2>
                <div style={{ fontSize: 13, color: "var(--gray-400)" }}>{new Date(selectedOrder.date).toLocaleString()}</div>
              </div>
              <button onClick={() => setSelectedOrder(null)} style={{ fontSize: 24, color: "var(--gray-400)", cursor: "pointer", background: "none", border: "none" }}>✕</button>
            </div>

            {/* Status */}
            <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span className={`status-${selectedOrder.status.toLowerCase()}`} style={{ fontSize: 14, padding: "6px 16px" }}>{selectedOrder.status}</span>
              <select value={selectedOrder.status} onChange={e => updateOrderStatus(selectedOrder.id, e.target.value)} className="form-input" style={{ padding: "6px 12px", fontSize: 14, width: "auto" }}>
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>
            </div>

            {/* Customer Info */}
            <div className="card" style={{ padding: 20, marginBottom: 16 }}>
              <h4 style={{ fontWeight: 800, marginBottom: 12, fontSize: 15 }}>👤 Customer Information</h4>
              <div className="order-detail-row">
                <span style={{ color: "var(--gray-500)" }}>Name</span>
                <strong>{selectedOrder.customer.name}</strong>
              </div>
              <div className="order-detail-row">
                <span style={{ color: "var(--gray-500)" }}>Phone</span>
                <strong>{selectedOrder.customer.phone}</strong>
              </div>
              <div className="order-detail-row">
                <span style={{ color: "var(--gray-500)" }}>City</span>
                <strong>{selectedOrder.customer.city}</strong>
              </div>
              <div style={{ paddingTop: 10 }}>
                <span style={{ color: "var(--gray-500)", fontSize: 14 }}>Delivery Address</span>
                <div style={{ marginTop: 6, background: "var(--gray-50)", border: "1.5px solid var(--gray-200)", borderRadius: "var(--radius-sm)", padding: "12px 16px", fontSize: 14, fontWeight: 600, lineHeight: 1.6 }}>
                  📍 {selectedOrder.customer.address}, {selectedOrder.customer.city}
                </div>
              </div>
              {selectedOrder.customer.note && (
                <div style={{ marginTop: 12 }}>
                  <span style={{ color: "var(--gray-500)", fontSize: 14 }}>Order Note</span>
                  <div style={{ marginTop: 6, background: "#fffbeb", border: "1.5px solid #fde68a", borderRadius: "var(--radius-sm)", padding: "10px 14px", fontSize: 14, lineHeight: 1.5 }}>
                    💬 {selectedOrder.customer.note}
                  </div>
                </div>
              )}
            </div>

            {/* Items */}
            <div className="card" style={{ padding: 20, marginBottom: 16 }}>
              <h4 style={{ fontWeight: 800, marginBottom: 12, fontSize: 15 }}>📦 Ordered Items</h4>
              {selectedOrder.items.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center", paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid var(--gray-100)" }}>
                  <img src={item.image} alt="" style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: "var(--gray-400)" }}>{item.category}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 13, color: "var(--gray-500)" }}>x{item.qty}</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "var(--blue)" }}>{formatPrice(item.price * item.qty)}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="card" style={{ padding: 20 }}>
              <h4 style={{ fontWeight: 800, marginBottom: 12, fontSize: 15 }}>💰 Order Summary</h4>
              <div className="order-detail-row">
                <span style={{ color: "var(--gray-500)" }}>Subtotal</span>
                <span>{formatPrice(selectedOrder.subtotal)}</span>
              </div>
              <div className="order-detail-row">
                <span style={{ color: "var(--gray-500)" }}>Shipping</span>
                <span style={{ color: selectedOrder.shipping === 0 ? "var(--green)" : "inherit", fontWeight: 700 }}>{selectedOrder.shipping === 0 ? "FREE" : formatPrice(selectedOrder.shipping)}</span>
              </div>
              <div className="order-detail-row" style={{ borderTop: "2px solid var(--gray-200)", marginTop: 4 }}>
                <span style={{ fontWeight: 800, fontSize: 16 }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: 18, color: "var(--blue)", fontFamily: "'Sora',sans-serif" }}>{formatPrice(selectedOrder.total)}</span>
              </div>
              <div style={{ marginTop: 12 }}>
                <div className="cod-badge" style={{ width: "100%", justifyContent: "center" }}>💵 Payment: Cash on Delivery</div>
              </div>
            </div>

            <button onClick={() => setSelectedOrder(null)} className="btn btn-primary btn-full" style={{ marginTop: 20 }}>Close</button>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {tab === "settings" && (
        <SettingsTab
          adminEmail={adminEmail}
          adminPassword={adminPassword}
          onSave={(newEmail, newPassword) => {
            setAdminEmail(newEmail);
            setAdminPassword(newPassword);
            addToast("Credentials updated! Please login again.", "success");
            setTimeout(() => setIsLoggedIn(false), 1500);
          }}
        />
      )}

      {/* Product Modal */}
      {showProductModal && (
        <ProductModal
          product={editProduct}
          onClose={() => setShowProductModal(false)}
          onSave={(data) => {
            if (editProduct) {
              setProducts(prev => prev.map(p => p.id === editProduct.id ? { ...p, ...data } : p));
              addToast("Product updated!", "success");
            } else {
              setProducts(prev => [...prev, { ...data, id: genId(), rating: 4.0, reviews: 0, featured: false, flashSale: false }]);
              addToast("Product added!", "success");
            }
            setShowProductModal(false);
          }}
        />
      )}
    </div>
  );
};

// ─── Product Modal (with direct photo upload) ─────────────────────────────────
const ProductModal = ({ product, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: product?.name || "",
    category: product?.category || "Electronics",
    price: product?.price || "",
    originalPrice: product?.originalPrice || "",
    stock: product?.stock || "",
    description: product?.description || "",
    image: product?.image || "",
    flashSale: product?.flashSale || false,
    featured: product?.featured || false,
  });
  const [imgPreview, setImgPreview] = useState(product?.image || "");
  const [imgMode, setImgMode] = useState("upload"); // "upload" | "url"


  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert("Image must be under 5MB"); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target.result;
      setImgPreview(base64);
      setForm(p => ({ ...p, image: base64 }));
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (url) => {
    setForm(p => ({ ...p, image: url }));
    setImgPreview(url);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const fakeEvent = { target: { files: [file] } };
      handleFileChange(fakeEvent);
    }
  };

  const handleSave = () => {
    if (!form.name || !form.price || !form.stock) return alert("Please fill Name, Price and Stock");
    onSave({ ...form, price: Number(form.price), originalPrice: Number(form.originalPrice) || Number(form.price), stock: Number(form.stock) });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>{product ? "✏️ Edit Product" : "➕ Add New Product"}</h2>
          <button onClick={onClose} style={{ fontSize: 24, color: "var(--gray-400)", border: "none", background: "none", cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Product Name */}
          <div className="form-group">
            <label className="form-label">Product Name *</label>
            <input className="form-input" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Samsung Galaxy A55" />
          </div>

          {/* Image Upload Section */}
          <div className="form-group">
            <label className="form-label">Product Image</label>
            {/* Toggle */}
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              {[["upload", "📁 Upload Photo"], ["url", "🔗 Image URL"]].map(([mode, label]) => (
                <button key={mode} onClick={() => setImgMode(mode)} style={{ flex: 1, padding: "8px", borderRadius: "var(--radius-sm)", border: `2px solid ${imgMode === mode ? "var(--blue)" : "var(--gray-200)"}`, background: imgMode === mode ? "var(--blue-light)" : "white", color: imgMode === mode ? "var(--blue)" : "var(--gray-500)", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                  {label}
                </button>
              ))}
            </div>

            {imgMode === "upload" ? (
              <div>
                <div
                  className={`img-upload-area ${imgPreview ? "has-img" : ""}`}
                  onDrop={handleDrop}
                  onDragOver={e => e.preventDefault()}
                  onClick={() => document.getElementById("product-img-input").click()}
                >
                  {imgPreview ? (
                    <img src={imgPreview} alt="Preview" style={{ width: "100%", maxHeight: 200, objectFit: "contain", borderRadius: "var(--radius-sm)" }} />
                  ) : (
                    <div>
                      <div style={{ fontSize: 40, marginBottom: 8 }}>📸</div>
                      <div style={{ fontWeight: 700, marginBottom: 4, color: "var(--gray-700)" }}>Click to upload or drag & drop</div>
                      <div style={{ fontSize: 12, color: "var(--gray-400)" }}>PNG, JPG, WEBP — max 5MB</div>
                    </div>
                  )}
                </div>
                <input id="product-img-input" type="file" accept="image/*" style={{ display: "none" }} onChange={handleFileChange} />
                {imgPreview && (
                  <button onClick={() => { setImgPreview(""); setForm(p => ({ ...p, image: "" })); }} style={{ marginTop: 8, fontSize: 13, color: "var(--red)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>✕ Remove image</button>
                )}
              </div>
            ) : (
              <div>
                <input className="form-input" value={form.image} onChange={e => handleUrlChange(e.target.value)} placeholder="https://example.com/image.jpg" />
                {imgPreview && (
                  <img src={imgPreview} alt="Preview" style={{ marginTop: 8, width: "100%", maxHeight: 160, objectFit: "contain", borderRadius: "var(--radius-sm)", border: "1.5px solid var(--gray-200)" }} onError={() => setImgPreview("")} />
                )}
              </div>
            )}
          </div>

          {/* Price & Stock */}
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Sale Price (৳) *</label>
              <input className="form-input" type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} placeholder="42000" />
            </div>
            <div className="form-group">
              <label className="form-label">Original Price (৳)</label>
              <input className="form-input" type="number" value={form.originalPrice} onChange={e => setForm(p => ({ ...p, originalPrice: e.target.value }))} placeholder="50000" />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Stock *</label>
              <input className="form-input" type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} placeholder="50" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} placeholder="Product description..." style={{ resize: "vertical" }} />
          </div>

          {/* Flags */}
          <div style={{ display: "flex", gap: 20 }}>
            {[["flashSale", "⚡ Flash Sale"], ["featured", "⭐ Featured"]].map(([key, label]) => (
              <label key={key} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
                <input type="checkbox" checked={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.checked }))} style={{ width: 16, height: 16, accentColor: "var(--blue)" }} />
                {label}
              </label>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <button onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
            <button onClick={handleSave} className="btn btn-primary" style={{ flex: 1 }}>{product ? "✅ Update Product" : "✅ Add Product"}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const id = genId();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  const addToCart = useCallback((product, qty = 1) => {
    setCart(c => {
      const existing = c.find(i => i.id === product.id);
      if (existing) return c.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...c, { ...product, qty }];
    });
    addToast(`${product.name.slice(0, 30)}... added to cart!`, "success");
  }, [addToast]);

  const addOrder = useCallback((order) => {
    setOrders(prev => [order, ...prev]);
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const ctx = { addToast };

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage products={products} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} setSearchQ={setSearchQ} />;
      case "search": return <SearchPage products={products} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} searchQ={searchQ} setSearchQ={setSearchQ} />;
      case "product": return <ProductPage product={selectedProduct} setPage={setPage} addToCart={addToCart} products={products} setSelectedProduct={setSelectedProduct} />;
      case "cart": return <CartPage cart={cart} setCart={setCart} setPage={setPage} addToCart={addToCart} />;
      case "checkout": return <CheckoutPage cart={cart} setCart={setCart} setPage={setPage} addOrder={addOrder} />;
      case "flashsale": return <FlashSalePage products={products} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} />;
      case "contact": return <ContactPage />;
      case "admin": return <AdminPage products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} setPage={setPage} />;
      default: return null;
    }
  };

  return (
    <AppContext.Provider value={ctx}>
      <FontLoader />
      <GlobalStyle />
      <ToastContainer toasts={toasts} />
      {page !== "admin" && (
        <Header page={page} setPage={setPage} cartCount={cartCount} searchQ={searchQ} setSearchQ={setSearchQ} />
      )}
      <main style={{ minHeight: "80vh" }}>
        {renderPage()}
      </main>
      {page !== "admin" && page !== "checkout" && (
        <Footer setPage={setPage} />
      )}
    </AppContext.Provider>
  );
}
