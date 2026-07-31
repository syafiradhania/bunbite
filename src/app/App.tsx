import { useState } from "react";
import { Home, UtensilsCrossed, Tag, ShoppingCart, ChevronLeft, Plus, Minus, Trash2, Star, MapPin, Phone, Mail, ArrowRight, CheckCircle2, Flame, Menu } from "lucide-react";

// ── Images ──────────────────────────────────────────────────────────────
import splashBg from "@/imports/SplashScreen/4c2766da93c4359bb3763a1186e149073663aafa.png";
import splashLogo from "@/imports/SplashScreen/32d849c6b7d93d480bbff0a963aff6d28a3fdf9e.png";
import imgHeroBg from "@/imports/HomePage/a8a5f62277c6c319f1fd5016d008fb1457c699ed.png";
import imgDoubleBlaze from "@/imports/HomePage/e7782777e5d6b8aeb1e40b8567254fecb0451130.png";
import imgRoyalKebab from "@/imports/HomePage/a684c6eb45c697d91cfe85d7b0922bdf5174e790.png";
import imgReview1 from "@/imports/HomePage/9bd423bfccba4a2ced199844dccce23867fb2ff8.png";
import imgReview2 from "@/imports/HomePage/253434296a4068432214ca66bc592e3bf4312bbf.png";
import imgMenu1 from "@/imports/MenuPage/dad317cc965ce92642372db0195a83e4a0252bc9.png";
import imgMenu2 from "@/imports/MenuPage/1a88d18f90dca3302901c7e05327c3658b838554.png";
import imgMenu3 from "@/imports/MenuPage/2dddf19d813cb4ab5f0621c170ff27e397dbb0aa.png";
import imgMenu4 from "@/imports/MenuPage/5ab2a2bba122196f1a36962c991df08a2a65e519.png";
import imgMenu5 from "@/imports/MenuPage/4e525e391c4c3d606005e158349a0e4f3fc62f9f.png";
import imgDetailHero from "@/imports/ProductDetail/29c7756367be1a0ecebf4ccb8d0e0e5c7fcf362f.png";
import imgDetail2 from "@/imports/ProductDetail/6b5552c1e8d41ec5323e3613f6ddc37a9b4abbd1.png";
import imgDetail3 from "@/imports/ProductDetail/3f3ccdd15f0c373a7a527eb6955475752abe4fbc.png";
import imgDetail4 from "@/imports/ProductDetail/67b749bbbb8e58128a4362e331bf6f1c3602ffde.png";
import imgPromo1 from "@/imports/PromoPage/9761b65d4b867a5817f2cd967bad79514efe5fb9.png";
import imgPromo2 from "@/imports/PromoPage/c8c14f39fa257b18c2b0258945325c676f1aeb3b.png";
import imgPromo3 from "@/imports/PromoPage/182ce9f526f27dfcf0711cf6b34247d2fe03210b.png";
import imgAbout1 from "@/imports/AboutUsPage/0d74253ca6c18fac1fb23812283cb0878b90f27b.png";
import imgAbout2 from "@/imports/AboutUsPage/93888d73654b89f4ca23c330dc4202bacadbd037.png";
import imgAbout3 from "@/imports/AboutUsPage/35589a1724547ed732ce004145a48c6ad36d1afb.png";
import imgAbout4 from "@/imports/AboutUsPage/e4f45c303637eedadf26c608aa30479b0734d1d3.png";
import imgAbout5 from "@/imports/AboutUsPage/a61b4b11cd03a46ea24fe2cc1b41c3105a6c03e8.png";
import imgAbout6 from "@/imports/AboutUsPage/64261bd55b21aa125995c22d46584fe6b8656220.png";
import imgAbout7 from "@/imports/AboutUsPage/5cc25c2fae78c9900fb8abada3b5fee40787b567.png";
import imgContact1 from "@/imports/ContactPage/e43654474b94dc9ffc3046596a74f5995a275871.png";
import imgContact2 from "@/imports/ContactPage/abaa40b7853a03ca1b7df4bfdf338044b81787c9.png";
import imgSuccessBg from "@/imports/OrderSuccess/3b939f7d32edb93eb8354ddd4e694cea0c82ecc1.png";

// ── Types ────────────────────────────────────────────────────────────────
type PageName = "splash" | "home" | "menu" | "product" | "promo" | "about" | "contact" | "cart" | "checkout" | "success";

interface Product {
  id: number;
  name: string;
  category: "Burgers" | "Kebabs" | "Sides" | "Drinks";
  price: number;
  rating: number;
  description: string;
  longDescription: string;
  image: string;
  detailImage: string;
  badge?: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface OrderInfo {
  name: string;
  phone: string;
  orderType: string;
  table: string;
  notes: string;
}

// ── Product Data ─────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Classic Smash Burger",
    category: "Burgers",
    price: 25000,
    rating: 4.7,
    description: "Hand-pressed patty with house sauce, pickles & American cheese on brioche.",
    longDescription: "Our signature Classic Smash Burger starts with a hand-pressed beef patty smashed on a searing hot griddle for maximum caramelization. Topped with our secret house sauce, crispy pickles, fresh onions, and perfectly melted American cheese, all served on a toasted brioche bun.",
    image: imgDetailHero,
    detailImage: imgDetailHero,
    badge: "Fan Fave",
  },
  {
    id: 2,
    name: "Double Blaze Burger",
    category: "Burgers",
    price: 52000,
    rating: 4.8,
    description: "Double beef patty with ghost pepper sauce and melted jack cheese.",
    longDescription: "Double the beef, double the heat. Two juicy smash patties stacked with ghost pepper sauce, caramelized onions, and pepper jack cheese that melts into every bite. Not for the faint-hearted.",
    image: imgDoubleBlaze,
    detailImage: imgMenu1,
    badge: "Bestseller",
  },
  {
    id: 3,
    name: "Ultimate Flame Burger",
    category: "Burgers",
    price: 55000,
    rating: 4.9,
    description: "Flame-grilled wagyu blend with truffle aioli and crispy shallots.",
    longDescription: "Premium wagyu beef blend, flame-grilled to perfection, dressed with house-made truffle aioli, crispy shallots, wild rocket, and aged cheddar on an artisan sesame bun. Our most indulgent burger.",
    image: imgMenu2,
    detailImage: imgDetail2,
  },
  {
    id: 4,
    name: "Royal Kebab Wrap",
    category: "Kebabs",
    price: 48000,
    rating: 4.9,
    description: "Authentic grilled lamb with fresh veggies and signature yogurt garlic dip.",
    longDescription: "Traditional slow-marinated lamb, charcoal grilled and wrapped in warm lavash with fresh tomatoes, crisp lettuce, red onions, and our signature yogurt-garlic sauce. A BunBite classic that keeps you coming back.",
    image: imgRoyalKebab,
    detailImage: imgDetail3,
  },
  {
    id: 5,
    name: "Original Beef Kebab",
    category: "Kebabs",
    price: 42000,
    rating: 4.6,
    description: "Seasoned ground beef kebab with tahini sauce and garden herbs.",
    longDescription: "Premium ground beef seasoned with traditional Middle Eastern spices, grilled on skewer and served in warm pita with tahini sauce, pickled turnips, fresh parsley, and a squeeze of lemon.",
    image: imgMenu3,
    detailImage: imgDetail4,
  },
  {
    id: 6,
    name: "Spicy Chicken Wrap",
    category: "Kebabs",
    price: 38000,
    rating: 4.5,
    description: "Crispy spiced chicken with sriracha mayo and crunchy slaw.",
    longDescription: "Crispy fried chicken tossed in BunBite's signature spice blend, wrapped with house-made sriracha mayo, crunchy Asian slaw, and fresh cucumber ribbons. A bold, satisfying bite every time.",
    image: imgMenu4,
    detailImage: imgMenu4,
  },
  {
    id: 7,
    name: "Loaded Fries",
    category: "Sides",
    price: 22000,
    rating: 4.4,
    description: "Golden fries loaded with cheese sauce, jalapeños & crispy bacon bits.",
    longDescription: "Thick-cut golden fries smothered in house cheese sauce, topped with fresh jalapeños, crispy bacon bits, and a drizzle of smoked aioli. The ultimate side dish.",
    image: imgMenu5,
    detailImage: imgMenu5,
  },
];

// ── Utilities ─────────────────────────────────────────────────────────────
const fmt = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

// ── Shared Components ─────────────────────────────────────────────────────

function BunBiteLogo({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl tracking-[-1.2px] text-[#ffb596] uppercase">
      BUNBITE
    </button>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star size={12} fill="#feb700" className="text-[#feb700]" />
      <span className="text-[#feb700] text-sm font-semibold font-['Plus_Jakarta_Sans',sans-serif]">{rating}</span>
    </div>
  );
}

interface BottomNavProps {
  active: "home" | "menu" | "promo" | "cart";
  cartCount: number;
  navigate: (page: PageName) => void;
}

function BottomNav({ active, cartCount, navigate }: BottomNavProps) {
  const navItems = [
    { key: "home" as const, label: "Home", icon: <Home size={18} />, page: "home" as PageName },
    { key: "menu" as const, label: "Menu", icon: <UtensilsCrossed size={18} />, page: "menu" as PageName },
    { key: "promo" as const, label: "Promo", icon: <Tag size={18} />, page: "promo" as PageName },
    { key: "cart" as const, label: "Cart", icon: <ShoppingCart size={18} />, page: "cart" as PageName },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-[#201f1f] border-t border-white/10 flex items-center justify-around px-4 pb-2 pt-2 rounded-tl-xl rounded-tr-xl z-50 drop-shadow-[0px_-4px_6px_rgba(0,0,0,0.4)]">
      {navItems.map(({ key, label, icon, page }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => navigate(page)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-full transition-all relative ${isActive ? "bg-[#ff6b1a]" : ""}`}
          >
            <span className={isActive ? "text-[#591e00]" : "text-[#e2bfb2]"}>{icon}</span>
            <span className={`text-xs font-semibold font-['Plus_Jakarta_Sans',sans-serif] tracking-wide ${isActive ? "text-[#591e00]" : "text-[#e2bfb2]"}`}>
              {label}
            </span>
            {key === "cart" && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#ff6b1a] text-[#591e00] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface TopBarProps {
  onBack?: () => void;
  onCartClick?: () => void;
  cartCount?: number;
  onLogoClick?: () => void;
  title?: string;
}

function TopBar({ onBack, onCartClick, cartCount = 0, onLogoClick, title }: TopBarProps) {
  return (
    <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-[#131313] drop-shadow-[0px_4px_6px_rgba(0,0,0,0.4)] flex items-center justify-between px-5 h-11 z-50">
      {onBack ? (
        <button onClick={onBack} className="text-[#ffb596]">
          <ChevronLeft size={22} />
        </button>
      ) : (
        <div className="w-6" />
      )}
      {title ? (
        <span className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-xl tracking-[-0.6px] text-[#ffb596] uppercase">{title}</span>
      ) : (
        <BunBiteLogo onClick={onLogoClick} />
      )}
      {onCartClick ? (
        <button onClick={onCartClick} className="relative text-[#ffb596]">
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-[#ff6b1a] text-[#591e00] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      ) : (
        <div className="w-6" />
      )}
    </div>
  );
}

// ── Splash Screen ─────────────────────────────────────────────────────────
function SplashPage({ onExplore }: { onExplore: () => void }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={splashBg} alt="" className="absolute h-[110%] w-[110%] max-w-none object-cover top-[-5%] left-[-5%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(19,19,19,0)] via-[rgba(19,19,19,0.8)] to-[#131313]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-between px-5 py-12 h-full">
        {/* Logo section */}
        <div className="flex flex-col items-center pt-8">
          <div className="bg-[#201f1f] rounded-full p-1 size-32 border-[3px] border-[rgba(53,53,52,0.3)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.6)]">
            <img src={splashLogo} alt="BunBite Logo" className="w-full h-full object-contain" />
          </div>
          <div className="mt-6 text-[#ffb596] text-3xl font-extrabold uppercase tracking-[-1.6px]">BUNBITE</div>
          <div className="mt-2 w-12 h-1 bg-[#ff6b1a] rounded-full" />
        </div>

        {/* Value proposition */}
        <div className="flex flex-col items-center gap-3">
          <div className="text-[#e5e2e1] text-2xl font-bold text-center">Big Bite, Better Taste.</div>
          <div className="text-[#e2bfb2] text-lg text-center opacity-90">Premium Burgers &amp; Kebabs</div>
        </div>

        {/* CTA */}
        <div className="w-full flex flex-col items-center gap-6">
          <button
            onClick={onExplore}
            className="w-full bg-[#ff6b1a] rounded-xl h-11 flex items-center justify-center shadow-[0px_10px_15px_-3px_rgba(255,107,26,0.2)] active:opacity-90 transition-opacity"
          >
            <span className="text-[#360f00] font-bold text-lg">Explore BunBite</span>
          </button>
          <span className="text-[rgba(226,191,178,0.5)] text-xs font-semibold tracking-[2.8px] uppercase">OWNED BY VERAFIRA</span>
        </div>
      </div>
    </div>
  );
}

// ── Home Page ─────────────────────────────────────────────────────────────
interface HomePageProps {
  navigate: (page: PageName, product?: Product) => void;
  cartCount: number;
}

function HomePage({ navigate, cartCount }: HomePageProps) {
  const featured = PRODUCTS.filter(p => p.category === "Burgers" || p.category === "Kebabs").slice(0, 2);

  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <TopBar onLogoClick={() => navigate("home")} onCartClick={() => navigate("cart")} cartCount={cartCount} />

      {/* Scrollable content */}
      <div className="pt-11 pb-20 overflow-y-auto">
        {/* Hero Section */}
        <div className="relative min-h-[460px] overflow-hidden">
          <div className="absolute inset-0">
            <img src={imgHeroBg} alt="Hero" className="absolute h-[135%] w-[110%] max-w-none object-cover left-[-5%] top-[-35%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[rgba(19,19,19,0.4)] to-transparent" />
          </div>
          <div className="relative z-10 flex flex-col justify-end px-5 pb-10 pt-[220px]">
            <div className="bg-[#ff6b1a] self-start rounded-full px-3 py-1 flex items-center gap-2 mb-3">
              <Flame size={13} className="text-[#591e00]" />
              <span className="text-[#591e00] text-sm font-semibold tracking-wide">Freshly Made • Premium Ingredients</span>
            </div>
            <h1 className="text-[#e5e2e1] text-3xl font-extrabold tracking-[-0.64px] mb-2">Big Bite, Better Taste.</h1>
            <p className="text-[#e2bfb2] text-base mb-4">Juicy burgers and flavorful kebabs,<br />freshly prepared to make every bite worth it.</p>
            <div className="flex gap-4">
              <button onClick={() => navigate("menu")} className="bg-[#ff6b1a] rounded-xl px-8 py-3 text-[#591e00] text-sm font-semibold tracking-wide shadow-md active:opacity-90">
                Order Now
              </button>
              <button onClick={() => navigate("menu")} className="bg-[#201f1f] border border-[#a98a7e] rounded-xl px-6 py-3 text-[#e5e2e1] text-sm font-semibold tracking-wide active:opacity-90">
                Explore Menu
              </button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="px-5 mt-6 mb-2">
          <h2 className="text-[#e5e2e1] text-lg font-bold mb-3">What are you craving?</h2>
        </div>
        <div className="flex gap-4 px-5 overflow-x-auto pb-2 scrollbar-none">
          {[
            { label: "Burgers", icon: "🍔", active: true },
            { label: "Kebabs", icon: "🌯", active: false },
            { label: "Sides", icon: "🍟", active: false },
            { label: "Drinks", icon: "🥤", active: false },
          ].map(c => (
            <button
              key={c.label}
              onClick={() => navigate("menu")}
              className={`flex-none flex flex-col items-center gap-2`}
            >
              <div className={`size-16 rounded-2xl flex items-center justify-center text-2xl ${c.active ? "bg-[#ff6b1a]" : "bg-[#2a2a2a]"}`}>
                {c.icon}
              </div>
              <span className={`text-sm font-semibold tracking-wide ${c.active ? "text-[#ffb596]" : "text-[#e5e2e1]"}`}>{c.label}</span>
            </button>
          ))}
        </div>

        {/* Promo Banner */}
        <div
          className="mx-5 mt-6 bg-[#ff6b1a] rounded-2xl p-6 overflow-hidden relative cursor-pointer active:opacity-90"
          onClick={() => navigate("promo")}
        >
          <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20 flex items-center justify-center">
            <span className="text-8xl -rotate-12">🍔</span>
          </div>
          <div className="relative z-10">
            <div className="bg-[rgba(255,255,255,0.2)] self-start inline-block rounded px-2 py-0.5 mb-2">
              <span className="text-[#591e00] text-sm font-semibold uppercase tracking-wide">BUNBITE COMBO</span>
            </div>
            <h3 className="text-[#591e00] text-2xl font-bold mb-1">Burger + Fries + Drink</h3>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#591e00] text-2xl font-extrabold">Rp45.000</span>
              <span className="text-[rgba(89,30,0,0.7)] text-sm font-semibold line-through tracking-wide">SAVE 15%</span>
            </div>
            <button className="bg-[#360f00] text-[#ffb596] text-sm font-semibold px-4 py-2 rounded-lg">Get This Deal</button>
          </div>
        </div>

        {/* Featured Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between px-5 mb-3">
            <h2 className="text-[#e5e2e1] text-2xl font-bold">BunBite Favorites</h2>
            <button onClick={() => navigate("menu")} className="text-[#ffb596] text-sm font-semibold">See All</button>
          </div>
          <div className="flex flex-col gap-4 px-5">
            {featured.map(p => (
              <ProductCard key={p.id} product={p} onView={() => navigate("product", p)} onAdd={() => navigate("product", p)} />
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-[#1c1b1b] mt-6 py-6">
          <h2 className="text-[#e5e2e1] text-2xl font-bold px-5 mb-4">Real Bites, Real Reviews</h2>
          <div className="flex gap-4 px-5 overflow-x-auto pb-2 scrollbar-none">
            {[
              { name: "Budi Santoso", img: imgReview1, text: '"Best burger in the city! The patty is so juicy and the signature sauce is out of this world. Delivery was fast too."' },
              { name: "Sari Wijaya", img: imgReview2, text: '"Kebab wrap was packed with flavor! Fresh ingredients made all the difference. Definitely my new go-to place."' },
            ].map(r => (
              <div key={r.name} className="flex-none w-[280px] backdrop-blur-md bg-[rgba(31,31,31,0.7)] rounded-2xl p-6 border border-white/5 shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-full overflow-hidden bg-[#353534]">
                    <img src={r.img} alt={r.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[#e5e2e1] text-sm font-semibold">{r.name}</div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="#feb700" className="text-[#feb700]" />)}
                    </div>
                  </div>
                </div>
                <p className="text-[#e5e2e1] text-sm italic leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col items-center gap-6 px-5 py-10">
          <h2 className="text-[#e5e2e1] text-3xl font-extrabold tracking-[-0.64px] text-center">Hungry Yet?</h2>
          <button
            onClick={() => navigate("menu")}
            className="w-[300px] bg-[#ff6b1a] drop-shadow-[0px_0px_12px_rgba(255,107,26,0.3)] rounded-full py-4 text-[#591e00] text-sm font-semibold tracking-wide"
          >
            Order Now
          </button>
        </div>

        {/* Footer */}
        <div className="bg-[#0e0e0e] border-t border-white/5 flex flex-col items-center gap-2 px-5 py-6">
          <span className="text-[#ffb596] text-2xl font-extrabold tracking-[-1.2px]">BUNBITE</span>
          <div className="flex gap-4">
            <button onClick={() => navigate("about")} className="text-[#e2bfb2] text-sm font-semibold">About Us</button>
            <button onClick={() => navigate("contact")} className="text-[#e2bfb2] text-sm font-semibold">Contact Us</button>
            <button onClick={() => navigate("promo")} className="text-[#e2bfb2] text-sm font-semibold">Promos</button>
          </div>
          <span className="text-[#e2bfb2] text-xs text-center">© 2024 BunBite Premium. All rights reserved.</span>
        </div>
      </div>

      <BottomNav active="home" cartCount={cartCount} navigate={navigate} />
    </div>
  );
}

// ── Product Card (shared) ─────────────────────────────────────────────────
function ProductCard({ product, onView, onAdd }: { product: Product; onView: () => void; onAdd: () => void }) {
  return (
    <div className="bg-[#201f1f] rounded-2xl overflow-hidden shadow-md cursor-pointer" onClick={onView}>
      <div className="relative h-48 overflow-hidden">
        <img src={product.image} alt={product.name} className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] to-transparent opacity-40" />
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#ff6b1a] rounded-full px-3 py-0.5 text-[#360f00] text-xs font-semibold tracking-wide">
            {product.badge}
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <span className="text-[#e5e2e1] text-lg font-medium flex-1">{product.name}</span>
          <Stars rating={product.rating} />
        </div>
        <p className="text-[#e2bfb2] text-sm leading-relaxed mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-[#ffb596] text-xl font-normal">{fmt(product.price)}</span>
          <button
            onClick={e => { e.stopPropagation(); onAdd(); }}
            className="bg-[#ff6b1a] size-10 rounded-xl flex items-center justify-center active:opacity-80"
          >
            <Plus size={14} className="text-[#591e00]" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Menu Page ─────────────────────────────────────────────────────────────
interface MenuPageProps {
  navigate: (page: PageName, product?: Product) => void;
  cartCount: number;
  addToCart: (product: Product) => void;
}

function MenuPage({ navigate, cartCount, addToCart }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const categories = ["All", "Burgers", "Kebabs", "Sides", "Drinks"];
  const filtered = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <TopBar
        title="BUNBITE"
        onBack={() => navigate("home")}
        onCartClick={() => navigate("cart")}
        cartCount={cartCount}
      />

      <div className="pt-11 pb-20 overflow-y-auto">
        {/* Header */}
        <div className="px-5 pt-6 pb-4">
          <h1 className="text-[#ff6b1a] text-3xl font-extrabold tracking-[-0.64px] text-shadow-[0px_0px_20px_rgba(255,107,26,0.4)]">Our Menu</h1>
          <p className="text-[#e2bfb2] text-base mt-1">Crafted fresh, served with love.</p>
        </div>

        {/* Categories */}
        <div className="flex gap-2 px-5 overflow-x-auto pb-2 scrollbar-none mb-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-none px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-all ${
                activeCategory === cat
                  ? "bg-[#ff6b1a] text-[#591e00]"
                  : "bg-[#2a2a2a] text-[#e2bfb2]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex flex-col gap-4 px-5">
          {filtered.map(product => (
            <MenuProductCard
              key={product.id}
              product={product}
              onView={() => navigate("product", product)}
              onAdd={() => addToCart(product)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="bg-[#0e0e0e] border-t border-white/5 flex flex-col items-center gap-2 px-5 py-6 mt-8">
          <span className="text-[#ffb596] text-2xl font-extrabold tracking-[-1.2px]">BUNBITE</span>
          <span className="text-[#e2bfb2] text-xs text-center">© 2024 BunBite Premium. All rights reserved.</span>
        </div>
      </div>

      <BottomNav active="menu" cartCount={cartCount} navigate={navigate} />
    </div>
  );
}

function MenuProductCard({ product, onView, onAdd }: { product: Product; onView: () => void; onAdd: () => void }) {
  return (
    <div className="bg-[rgba(31,31,31,0.7)] backdrop-blur-md rounded-xl border border-white/5 shadow-lg flex h-[132px] overflow-hidden cursor-pointer" onClick={onView}>
      <div className="relative w-[116px] flex-none overflow-hidden">
        <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div className="flex flex-col justify-between p-4 flex-1 min-w-0">
        <div>
          <div className="text-[#e5e2e1] text-lg leading-tight font-normal">{product.name}</div>
          <div className="text-[#e2bfb2] text-sm font-semibold tracking-wide mt-0.5 capitalize">{product.category}</div>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-[#ffdb9d] text-xl">{fmt(product.price)}</span>
          <button
            onClick={e => { e.stopPropagation(); onAdd(); }}
            className="bg-[#feb700] size-10 rounded-full flex items-center justify-center active:opacity-80"
          >
            <Plus size={14} className="text-[#6b4b00]" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Product Detail Page ───────────────────────────────────────────────────
interface ProductDetailProps {
  product: Product;
  navigate: (page: PageName, product?: Product) => void;
  addToCart: (product: Product) => void;
  cartCount: number;
}

function ProductDetailPage({ product, navigate, addToCart, cartCount }: ProductDetailProps) {
  const [qty, setQty] = useState(1);
  const thumbs = [imgDetailHero, imgDetail2, imgDetail3, imgDetail4];
  const [activeThumb, setActiveThumb] = useState(0);

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) addToCart(product);
    navigate("cart");
  }

  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Hero Image */}
      <div className="relative h-[400px] mb-[-64px]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={thumbs[activeThumb] || product.detailImage}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] to-transparent" />
        </div>
        {/* Overlay nav */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-12">
          <button
            onClick={() => navigate("menu")}
            className="backdrop-blur-md bg-[rgba(31,31,31,0.6)] size-11 rounded-full flex items-center justify-center text-[#e5e2e1]"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => navigate("cart")}
            className="backdrop-blur-md bg-[rgba(31,31,31,0.6)] size-11 rounded-full flex items-center justify-center text-[#e5e2e1] relative"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#ff6b1a] text-[#591e00] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Content card */}
      <div className="relative bg-[#131313] rounded-t-3xl z-10 px-5 pt-8 pb-32">
        {/* Name & Price */}
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-[#e5e2e1] text-3xl font-extrabold tracking-[-0.64px] flex-1 pr-4">{product.name}</h1>
          <span className="text-[#ff6b1a] text-2xl font-extrabold whitespace-nowrap">{fmt(product.price)}</span>
        </div>

        {/* Category & rating */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[#e2bfb2] text-base">{product.category}</span>
          <Stars rating={product.rating} />
          <span className="text-[#e2bfb2] text-sm">(128 reviews)</span>
        </div>

        {/* Thumbnail strip */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-none">
          {thumbs.map((t, i) => (
            <button
              key={i}
              onClick={() => setActiveThumb(i)}
              className={`flex-none size-16 rounded-xl overflow-hidden border-2 transition-all ${activeThumb === i ? "border-[#ff6b1a]" : "border-transparent"}`}
            >
              <img src={t} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Description */}
        <h3 className="text-[#e5e2e1] text-lg font-bold mb-2">Description</h3>
        <p className="text-[#e2bfb2] text-base leading-relaxed mb-6">{product.longDescription}</p>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap mb-6">
          {["Freshly Made", "Premium Ingredients", "Halal Certified"].map(t => (
            <span key={t} className="bg-[#2a2a2a] text-[#e2bfb2] text-xs font-semibold px-3 py-1 rounded-full">{t}</span>
          ))}
        </div>
      </div>

      {/* Bottom sticky bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] backdrop-blur-xl bg-[rgba(19,19,19,0.95)] border-t border-white/5 px-5 py-4 z-50">
        <div className="flex items-center gap-4 mb-3">
          <span className="text-[#e2bfb2] text-base font-semibold flex-1">Quantity</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              className="bg-[#2a2a2a] size-9 rounded-full flex items-center justify-center text-[#e5e2e1] active:opacity-80"
            >
              <Minus size={14} />
            </button>
            <span className="text-[#e5e2e1] text-lg font-bold w-6 text-center">{qty}</span>
            <button
              onClick={() => setQty(q => q + 1)}
              className="bg-[#ff6b1a] size-9 rounded-full flex items-center justify-center text-[#591e00] active:opacity-80"
            >
              <Plus size={14} />
            </button>
          </div>
          <span className="text-[#ffb596] text-xl font-extrabold">{fmt(product.price * qty)}</span>
        </div>
        <button
          onClick={handleAddToCart}
          className="w-full bg-[#ff6b1a] rounded-xl py-4 flex items-center justify-center gap-2 shadow-[0px_10px_15px_-3px_rgba(255,107,26,0.3)] active:opacity-90"
        >
          <ShoppingCart size={20} className="text-[#591e00]" />
          <span className="text-[#591e00] text-lg font-semibold">Add to Cart</span>
        </button>
      </div>
    </div>
  );
}

// ── Promo Page ────────────────────────────────────────────────────────────
interface PromoPageProps {
  navigate: (page: PageName, product?: Product) => void;
  cartCount: number;
  addToCart: (product: Product) => void;
}

function PromoPage({ navigate, cartCount, addToCart }: PromoPageProps) {
  function handleClaim() {
    addToCart(PRODUCTS[0]);
    navigate("cart");
  }

  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <TopBar title="BUNBITE" onBack={() => navigate("home")} onCartClick={() => navigate("cart")} cartCount={cartCount} />

      <div className="pt-11 pb-20 overflow-y-auto">
        {/* Header */}
        <div className="px-5 pt-6 pb-4">
          <h1 className="text-[#ff6b1a] text-3xl font-extrabold tracking-[-0.64px] text-shadow-[0px_0px_20px_rgba(255,107,26,0.4)]">Deals Worth Biting Into</h1>
          <p className="text-[#e2bfb2] text-base mt-2 max-w-[280px]">Satisfy your cravings with these exclusive BunBite combos at unbeatable prices.</p>
        </div>

        {/* Featured Promo Card */}
        <div className="mx-5 mb-6 backdrop-blur-md bg-[rgba(31,31,31,0.7)] rounded-xl border border-white/5 shadow-2xl overflow-hidden">
          <div className="absolute top-4 left-5 z-10">
            <div className="absolute top-0 left-0 bg-[#ff6b1a] rounded-full px-3 py-0.5">
              <span className="text-[#360f00] text-sm font-semibold uppercase tracking-[1.4px]">SAVE 15%</span>
            </div>
          </div>
          <div className="relative h-64 overflow-hidden">
            <img src={imgPromo1} alt="BunBite Combo" className="absolute inset-0 w-full h-full object-cover" style={{ left: "-17.5%", width: "135%" }} />
            <div className="absolute top-3 right-3 bg-[#ff6b1a] rounded-full px-3 py-0.5 z-10">
              <span className="text-[#360f00] text-sm font-semibold uppercase tracking-[1.4px]">SAVE 15%</span>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-end justify-between mb-4">
              <div>
                <h3 className="text-[#e5e2e1] text-2xl font-bold leading-tight">BunBite<br />Combo</h3>
                <p className="text-[#e2bfb2] text-base">Burger + Fries + Drink</p>
              </div>
              <div className="text-right">
                <div className="text-[#ffb4ab] text-sm font-semibold line-through opacity-60">Rp53.000</div>
                <div className="text-[#ffb596] text-3xl font-extrabold">Rp45.000</div>
              </div>
            </div>
            <button onClick={handleClaim} className="w-full bg-[#ff6b1a] rounded-lg py-3 flex items-center justify-center gap-2 active:opacity-90">
              <ShoppingCart size={20} className="text-[#360f00]" />
              <span className="text-[#360f00] text-sm font-semibold uppercase tracking-[0.7px]">CLAIM DEAL</span>
            </button>
          </div>
        </div>

        {/* Kebab Combo */}
        <div className="mx-5 mb-4 backdrop-blur-md bg-[rgba(31,31,31,0.7)] rounded-xl border border-white/5 shadow-lg h-[132px] flex overflow-hidden">
          <div className="relative w-[116px] flex-none overflow-hidden">
            <img src={imgPromo2} alt="Kebab Combo" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-between p-4 flex-1">
            <div>
              <div className="text-[#e5e2e1] text-lg">Kebab Combo</div>
              <div className="text-[#e2bfb2] text-sm font-semibold tracking-wide">Original Beef + Sides</div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#ffdb9d] text-xl">Rp38.000</span>
              <button onClick={() => { addToCart(PRODUCTS[4]); navigate("cart"); }} className="bg-[#feb700] size-10 rounded-full flex items-center justify-center active:opacity-80">
                <Plus size={14} className="text-[#6b4b00]" />
              </button>
            </div>
          </div>
        </div>

        {/* Couple Package */}
        <div className="mx-5 mb-6 backdrop-blur-md bg-[rgba(31,31,31,0.7)] rounded-xl border border-white/5 shadow-lg flex overflow-hidden" style={{ height: "152px" }}>
          <div className="relative w-[116px] flex-none overflow-hidden">
            <img src={imgPromo3} alt="Couple Package" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-between p-4 flex-1">
            <div>
              <div className="text-[#e5e2e1] text-lg">Couple Package</div>
              <div className="text-[#e2bfb2] text-sm font-semibold tracking-wide">2 Burgers + 2 Sides + 2 Drinks</div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#ffdb9d] text-xl">Rp85.000</span>
              <button onClick={handleClaim} className="bg-[#feb700] size-10 rounded-full flex items-center justify-center active:opacity-80">
                <Plus size={14} className="text-[#6b4b00]" />
              </button>
            </div>
          </div>
        </div>

        {/* Extra Offers */}
        <div className="px-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[#ffdbcd] text-sm font-semibold uppercase tracking-[1.4px]">MORE BITES</span>
            <button onClick={() => navigate("menu")} className="text-[#e2bfb2] text-sm font-semibold underline">View Menu</button>
          </div>
          <div className="flex gap-4">
            <div className="flex-1 bg-[#2a2a2a] rounded-xl p-4 flex flex-col items-center text-center">
              <span className="text-3xl mb-2">🍦</span>
              <div className="text-[#e5e2e1] text-sm font-semibold tracking-wide">Free Dessert</div>
              <div className="text-[#e2bfb2] text-xs">Min. Rp150k</div>
            </div>
            <div className="flex-1 bg-[#2a2a2a] rounded-xl p-4 flex flex-col items-center text-center">
              <span className="text-3xl mb-2">🚚</span>
              <div className="text-[#e5e2e1] text-sm font-semibold tracking-wide">Free Delivery</div>
              <div className="text-[#e2bfb2] text-xs">Promo Code: BITEFREE</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#0e0e0e] border-t border-white/5 flex flex-col items-center gap-2 px-5 py-6">
          <span className="text-[#ffb596] text-2xl font-extrabold tracking-[-1.2px]">BUNBITE</span>
          <span className="text-[#e2bfb2] text-sm text-center">© 2024 BunBite Premium. All rights reserved.</span>
        </div>
      </div>

      <BottomNav active="promo" cartCount={cartCount} navigate={navigate} />
    </div>
  );
}

// ── About Us Page ─────────────────────────────────────────────────────────
function AboutPage({ navigate, cartCount }: { navigate: (page: PageName) => void; cartCount: number }) {
  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <TopBar title="BUNBITE" onBack={() => navigate("home")} onCartClick={() => navigate("cart")} cartCount={cartCount} />

      <div className="pt-11 pb-20 overflow-y-auto">
        {/* Hero */}
        <div className="relative h-[300px] overflow-hidden mb-[-64px]">
          <img src={imgAbout1} alt="About Hero" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] to-transparent" />
          <div className="absolute bottom-16 left-5 right-5 text-center">
            <h1 className="text-[#e5e2e1] text-4xl font-extrabold tracking-[-0.64px] drop-shadow-lg mb-2">Good Food.<br /><span className="text-[#ff6b1a] font-normal">Good Mood.</span></h1>
          </div>
        </div>

        {/* Our Story */}
        <div className="relative bg-[#131313] rounded-t-3xl z-10 px-5 pt-10">
          <p className="text-[#e2bfb2] text-lg text-center mb-8">BunBite brings together juicy burgers and flavorful kebabs made from quality ingredients.</p>

          <h2 className="text-[#ff6b1a] text-2xl font-extrabold tracking-[-0.64px] mb-4">Our Story</h2>
          <p className="text-[#e2bfb2] text-base leading-relaxed mb-6">
            Founded by Verafira with a simple dream — to bring bold, authentic flavors to every table. BunBite started as a small food stall and grew into a beloved brand known for premium burgers and kebabs crafted with care.
          </p>

          {/* Photo grid */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[imgAbout2, imgAbout3, imgAbout4, imgAbout5].map((img, i) => (
              <div key={i} className="rounded-xl overflow-hidden h-36">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {/* Values */}
          <h2 className="text-[#ff6b1a] text-2xl font-extrabold tracking-[-0.64px] mb-4">Our Values</h2>
          <div className="flex flex-col gap-4 mb-8">
            {[
              { icon: "🥩", title: "Premium Ingredients", desc: "We source only the finest halal-certified beef and fresh produce for every item on our menu." },
              { icon: "🔥", title: "Freshly Prepared", desc: "Nothing is pre-made. Every order is cooked to order for maximum flavor and freshness." },
              { icon: "❤️", title: "Made With Love", desc: "Our team puts passion into every plate, ensuring you feel the care in every single bite." },
            ].map(v => (
              <div key={v.title} className="bg-[#2a2a2a] rounded-xl p-4 flex gap-4 items-start">
                <span className="text-3xl flex-none">{v.icon}</span>
                <div>
                  <div className="text-[#e5e2e1] text-base font-semibold mb-1">{v.title}</div>
                  <div className="text-[#e2bfb2] text-sm leading-relaxed">{v.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Team */}
          <h2 className="text-[#ff6b1a] text-2xl font-extrabold tracking-[-0.64px] mb-4">Meet The Team</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none mb-8">
            {[
              { name: "Verafira", role: "Founder & Owner", img: imgAbout6 },
              { name: "Chef Arif", role: "Head of Kitchen", img: imgAbout7 },
              { name: "Dewi", role: "Customer Experience", img: imgAbout2 },
            ].map(m => (
              <div key={m.name} className="flex-none w-36 flex flex-col items-center text-center">
                <div className="size-20 rounded-full overflow-hidden bg-[#2a2a2a] mb-2 border-2 border-[#ff6b1a]">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-[#e5e2e1] text-sm font-semibold">{m.name}</div>
                <div className="text-[#e2bfb2] text-xs">{m.role}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("menu")}
            className="w-full bg-[#ff6b1a] rounded-full py-4 text-[#591e00] text-base font-semibold mb-8 active:opacity-90"
          >
            Explore Our Menu
          </button>
        </div>

        {/* Footer */}
        <div className="bg-[#0e0e0e] border-t border-white/5 flex flex-col items-center gap-2 px-5 py-6">
          <span className="text-[#ffb596] text-2xl font-extrabold tracking-[-1.2px]">BUNBITE</span>
          <span className="text-[#e2bfb2] text-xs text-center">© 2024 BunBite Premium. All rights reserved.</span>
        </div>
      </div>

      <BottomNav active="home" cartCount={cartCount} navigate={navigate} />
    </div>
  );
}

// ── Contact Page ──────────────────────────────────────────────────────────
function ContactPage({ navigate, cartCount }: { navigate: (page: PageName) => void; cartCount: number }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <TopBar title="BUNBITE" onBack={() => navigate("home")} onCartClick={() => navigate("cart")} cartCount={cartCount} />

      <div className="pt-11 pb-20 overflow-y-auto">
        {/* Header */}
        <div className="px-5 pt-6 pb-4">
          <h1 className="text-[#e5e2e1] text-3xl font-extrabold tracking-[-0.64px]">Let's Talk</h1>
          <p className="text-[#e2bfb2] text-base mt-2">Have a question or a craving? Reach out to us anytime.</p>
        </div>

        {/* Contact info cards */}
        <div className="px-5 mb-6 flex flex-col gap-3">
          {[
            { icon: <MapPin size={20} className="text-[#ff6b1a]" />, label: "Location", value: "Jl. Burger Raya No. 12, Jakarta Selatan" },
            { icon: <Phone size={20} className="text-[#ff6b1a]" />, label: "Phone", value: "+62 812 3456 7890" },
            { icon: <Mail size={20} className="text-[#ff6b1a]" />, label: "Email", value: "hello@bunbite.id" },
          ].map(item => (
            <div key={item.label} className="bg-[#2a2a2a] rounded-xl p-4 flex items-center gap-4">
              <div className="size-10 bg-[#1c1b1b] rounded-xl flex items-center justify-center flex-none">{item.icon}</div>
              <div>
                <div className="text-[#e2bfb2] text-xs font-semibold uppercase tracking-wide">{item.label}</div>
                <div className="text-[#e5e2e1] text-sm font-medium">{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Map-like image */}
        <div className="mx-5 mb-6 rounded-xl overflow-hidden h-36">
          <img src={imgContact1} alt="Location" className="w-full h-full object-cover opacity-80" />
        </div>

        {/* Contact form */}
        <div className="px-5 mb-6">
          <h2 className="text-[#e5e2e1] text-xl font-bold mb-4">Send a Message</h2>
          {sent && (
            <div className="bg-[#2a2a2a] border border-[#ff6b1a]/30 rounded-xl p-4 mb-4 flex items-center gap-3">
              <CheckCircle2 size={20} className="text-[#ff6b1a]" />
              <span className="text-[#e5e2e1] text-sm">Message sent! We'll get back to you soon.</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              { key: "name", label: "Your Name", placeholder: "John Doe", type: "text" },
              { key: "email", label: "Email Address", placeholder: "john@example.com", type: "email" },
              { key: "subject", label: "Subject", placeholder: "How can we help?", type: "text" },
            ].map(f => (
              <div key={f.key}>
                <label className="text-[#e2bfb2] text-sm font-semibold mb-1 block tracking-wide">{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key as keyof typeof form]}
                  onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                  className="w-full bg-[#2a2a2a] border border-white/10 rounded-xl px-4 py-3 text-[#e5e2e1] text-base placeholder:text-[#e2bfb2]/40 outline-none focus:border-[#ff6b1a]/50 transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="text-[#e2bfb2] text-sm font-semibold mb-1 block tracking-wide">Message</label>
              <textarea
                rows={4}
                placeholder="Tell us anything..."
                value={form.message}
                onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                className="w-full bg-[#2a2a2a] border border-white/10 rounded-xl px-4 py-3 text-[#e5e2e1] text-base placeholder:text-[#e2bfb2]/40 outline-none focus:border-[#ff6b1a]/50 transition-colors resize-none"
              />
            </div>
            <button type="submit" className="w-full bg-[#ff6b1a] rounded-xl py-4 text-[#591e00] text-base font-semibold shadow-[0px_10px_15px_-3px_rgba(255,107,26,0.2)] active:opacity-90">
              Send Message
            </button>
          </form>
        </div>

        {/* Opening Hours */}
        <div className="mx-5 mb-6 bg-[#2a2a2a] rounded-xl p-5">
          <h3 className="text-[#e5e2e1] text-lg font-bold mb-3">Opening Hours</h3>
          {[
            { day: "Mon – Fri", time: "10:00 – 22:00" },
            { day: "Saturday", time: "10:00 – 23:00" },
            { day: "Sunday", time: "11:00 – 21:00" },
          ].map(h => (
            <div key={h.day} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
              <span className="text-[#e2bfb2] text-sm">{h.day}</span>
              <span className="text-[#e5e2e1] text-sm font-semibold">{h.time}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-[#0e0e0e] border-t border-white/5 flex flex-col items-center gap-2 px-5 py-6">
          <span className="text-[#ffb596] text-2xl font-extrabold tracking-[-1.2px]">BUNBITE</span>
          <span className="text-[#e2bfb2] text-xs text-center">© 2024 BunBite Premium. All rights reserved.</span>
        </div>
      </div>

      <BottomNav active="home" cartCount={cartCount} navigate={navigate} />
    </div>
  );
}

// ── Cart Page ─────────────────────────────────────────────────────────────
interface CartPageProps {
  cartItems: CartItem[];
  navigate: (page: PageName) => void;
  updateQty: (id: number, delta: number) => void;
  removeItem: (id: number) => void;
}

function CartPage({ cartItems, navigate, updateQty, removeItem }: CartPageProps) {
  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const deliveryFee = subtotal > 0 ? 8000 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <TopBar title="MY CART" onBack={() => navigate("menu")} />

      <div className="pt-11 pb-36 overflow-y-auto">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] px-5 text-center">
            <span className="text-7xl mb-6">🛒</span>
            <h2 className="text-[#e5e2e1] text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-[#e2bfb2] text-base mb-6">Add some items from our menu to get started.</p>
            <button onClick={() => navigate("menu")} className="bg-[#ff6b1a] rounded-xl px-8 py-3 text-[#591e00] font-semibold active:opacity-90">
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="px-5 pt-6 pb-4">
              <h1 className="text-[#e5e2e1] text-2xl font-bold">Your Order</h1>
              <p className="text-[#e2bfb2] text-sm">{cartItems.reduce((s, i) => s + i.quantity, 0)} items in cart</p>
            </div>

            {/* Cart Items */}
            <div className="flex flex-col gap-3 px-5 mb-6">
              {cartItems.map(item => (
                <div key={item.product.id} className="bg-[#201f1f] rounded-xl flex items-center gap-3 p-3 border border-white/5">
                  <div className="size-16 rounded-xl overflow-hidden flex-none">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[#e5e2e1] text-sm font-semibold truncate">{item.product.name}</div>
                    <div className="text-[#ffb596] text-base font-bold">{fmt(item.product.price)}</div>
                  </div>
                  <div className="flex items-center gap-2 flex-none">
                    <button onClick={() => updateQty(item.product.id, -1)} className="bg-[#2a2a2a] size-7 rounded-full flex items-center justify-center text-[#e5e2e1] active:opacity-80">
                      <Minus size={12} />
                    </button>
                    <span className="text-[#e5e2e1] text-sm font-bold w-5 text-center">{item.quantity}</span>
                    <button onClick={() => updateQty(item.product.id, 1)} className="bg-[#ff6b1a] size-7 rounded-full flex items-center justify-center text-[#591e00] active:opacity-80">
                      <Plus size={12} />
                    </button>
                  </div>
                  <button onClick={() => removeItem(item.product.id)} className="text-[#e2bfb2]/50 ml-1 active:text-red-400">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            {/* Promo code */}
            <div className="px-5 mb-6">
              <div className="bg-[#201f1f] rounded-xl border border-white/5 flex overflow-hidden">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="flex-1 bg-transparent px-4 py-3 text-[#e5e2e1] text-sm placeholder:text-[#e2bfb2]/40 outline-none"
                />
                <button className="bg-[#ff6b1a] px-4 text-[#591e00] text-sm font-semibold">Apply</button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="mx-5 bg-[#2a2a2a] rounded-xl p-5 border border-white/5 mb-6">
              <h3 className="text-[#e5e2e1] text-base font-bold mb-4">Order Summary</h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between">
                  <span className="text-[#e2bfb2] text-sm">Subtotal</span>
                  <span className="text-[#e5e2e1] text-sm font-semibold">{fmt(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#e2bfb2] text-sm">Delivery Fee</span>
                  <span className="text-[#e5e2e1] text-sm font-semibold">{fmt(deliveryFee)}</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="text-[#e5e2e1] text-base font-bold">Total</span>
                  <span className="text-[#ffb596] text-xl font-extrabold">{fmt(total)}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom CTA */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] backdrop-blur-xl bg-[rgba(19,19,19,0.95)] border-t border-white/5 px-5 py-4 z-50">
          <button
            onClick={() => navigate("checkout")}
            className="w-full bg-[#ff6b1a] rounded-xl py-4 flex items-center justify-center gap-2 shadow-[0px_10px_15px_-3px_rgba(255,107,26,0.3)] active:opacity-90"
          >
            <span className="text-[#591e00] text-lg font-semibold">Proceed to Checkout</span>
            <ArrowRight size={20} className="text-[#591e00]" />
          </button>
          <p className="text-[rgba(226,191,178,0.5)] text-[10px] text-center mt-2 uppercase tracking-wider">SECURE CHECKOUT POWERED BY BUNBITE EXPRESS</p>
        </div>
      )}
    </div>
  );
}

// ── Checkout Page ─────────────────────────────────────────────────────────
interface CheckoutPageProps {
  cartItems: CartItem[];
  navigate: (page: PageName) => void;
  onPlaceOrder: (info: OrderInfo) => void;
}

function CheckoutPage({ cartItems, navigate, onPlaceOrder }: CheckoutPageProps) {
  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const deliveryFee = 8000;
  const total = subtotal + deliveryFee;
  const [form, setForm] = useState<OrderInfo>({ name: "", phone: "", orderType: "Dine-in", table: "", notes: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onPlaceOrder(form);
    navigate("success");
  }

  return (
    <div className="w-full min-h-full bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <TopBar title="CHECKOUT" onBack={() => navigate("cart")} />

      <div className="pt-11 pb-36 overflow-y-auto">
        <div className="px-5 pt-6 pb-4">
          <h1 className="text-[#e5e2e1] text-2xl font-bold">Complete Your Order</h1>
          <p className="text-[#e2bfb2] text-sm mt-1">Fill in the details below to place your order.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Personal Info */}
          <div className="px-5 mb-6">
            <h2 className="text-[#ff6b1a] text-base font-semibold uppercase tracking-[1.4px] mb-3">Personal Info</h2>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[#e2bfb2] text-sm font-semibold mb-1 block tracking-wide">Full Name</label>
                <input
                  type="text" required placeholder="Your full name"
                  value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-[#2a2a2a] border border-white/10 rounded-xl px-4 py-3 text-[#e5e2e1] text-base placeholder:text-[#e2bfb2]/40 outline-none focus:border-[#ff6b1a]/50"
                />
              </div>
              <div>
                <label className="text-[#e2bfb2] text-sm font-semibold mb-1 block tracking-wide">Phone Number</label>
                <input
                  type="tel" required placeholder="+62 812 ..."
                  value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  className="w-full bg-[#2a2a2a] border border-white/10 rounded-xl px-4 py-3 text-[#e5e2e1] text-base placeholder:text-[#e2bfb2]/40 outline-none focus:border-[#ff6b1a]/50"
                />
              </div>
            </div>
          </div>

          {/* Order Type */}
          <div className="px-5 mb-6">
            <h2 className="text-[#ff6b1a] text-base font-semibold uppercase tracking-[1.4px] mb-3">Order Type</h2>
            <div className="flex gap-3">
              {["Dine-in", "Delivery", "Takeaway"].map(type => (
                <button
                  key={type} type="button"
                  onClick={() => setForm(p => ({ ...p, orderType: type }))}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold border transition-all ${
                    form.orderType === type
                      ? "bg-[#ff6b1a] text-[#591e00] border-[#ff6b1a]"
                      : "bg-[#2a2a2a] text-[#e2bfb2] border-white/10"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            {form.orderType === "Dine-in" && (
              <div className="mt-3">
                <label className="text-[#e2bfb2] text-sm font-semibold mb-1 block">Table Number</label>
                <input
                  type="text" placeholder="e.g. Table 4"
                  value={form.table} onChange={e => setForm(p => ({ ...p, table: e.target.value }))}
                  className="w-full bg-[#2a2a2a] border border-white/10 rounded-xl px-4 py-3 text-[#e5e2e1] text-base placeholder:text-[#e2bfb2]/40 outline-none focus:border-[#ff6b1a]/50"
                />
              </div>
            )}
          </div>

          {/* Special Notes */}
          <div className="px-5 mb-6">
            <h2 className="text-[#ff6b1a] text-base font-semibold uppercase tracking-[1.4px] mb-3">Special Notes</h2>
            <textarea
              rows={3} placeholder="Any special requests or allergies?"
              value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
              className="w-full bg-[#2a2a2a] border border-white/10 rounded-xl px-4 py-3 text-[#e5e2e1] text-base placeholder:text-[#e2bfb2]/40 outline-none focus:border-[#ff6b1a]/50 resize-none"
            />
          </div>

          {/* Order Items */}
          <div className="px-5 mb-6">
            <h2 className="text-[#ff6b1a] text-base font-semibold uppercase tracking-[1.4px] mb-3">Order Summary</h2>
            <div className="bg-[#2a2a2a] rounded-xl p-4 border border-white/5">
              {cartItems.map(item => (
                <div key={item.product.id} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                  <span className="text-[#e2bfb2] text-sm">{item.product.name} × {item.quantity}</span>
                  <span className="text-[#e5e2e1] text-sm font-semibold">{fmt(item.product.price * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-[#e2bfb2] text-sm">Delivery Fee</span>
                <span className="text-[#e5e2e1] text-sm font-semibold">{fmt(deliveryFee)}</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="text-[#e5e2e1] text-base font-bold">Total</span>
                <span className="text-[#ffb596] text-xl font-extrabold">{fmt(total)}</span>
              </div>
            </div>
          </div>

          {/* Payment method */}
          <div className="px-5 mb-6">
            <h2 className="text-[#ff6b1a] text-base font-semibold uppercase tracking-[1.4px] mb-3">Payment Method</h2>
            <div className="flex flex-col gap-2">
              {["Cash on Delivery", "Bank Transfer", "GoPay / OVO"].map(method => (
                <div key={method} className="bg-[#2a2a2a] rounded-xl px-4 py-3 flex items-center gap-3 border border-white/10">
                  <div className="size-5 rounded-full border-2 border-[#ff6b1a] flex items-center justify-center flex-none">
                    {method === "Cash on Delivery" && <div className="size-2.5 rounded-full bg-[#ff6b1a]" />}
                  </div>
                  <span className="text-[#e5e2e1] text-sm font-medium">{method}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Submit via fixed bar */}
          <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] backdrop-blur-xl bg-[rgba(19,19,19,0.95)] border-t border-white/5 px-4 py-4 z-50 flex flex-col gap-2">
            <button
              type="submit"
              className="w-full bg-[#ff6b1a] drop-shadow-[0px_4px_10px_rgba(255,107,26,0.3)] h-16 rounded-full flex items-center justify-center gap-3 active:opacity-90"
            >
              <span className="text-[#591e00] text-lg font-semibold">Place Order</span>
            </button>
            <p className="text-[rgba(226,191,178,0.5)] text-[10px] text-center uppercase tracking-wider">SECURE CHECKOUT POWERED BY BUNBITE EXPRESS</p>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Order Success Page ────────────────────────────────────────────────────
interface SuccessPageProps {
  navigate: (page: PageName) => void;
  orderInfo: OrderInfo | null;
  cartItems: CartItem[];
  orderNumber: string;
}

function SuccessPage({ navigate, orderInfo, cartItems, orderNumber }: SuccessPageProps) {
  const total = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0) + 8000;
  const firstItem = cartItems[0];

  return (
    <div className="w-full min-h-full bg-[#131313] flex flex-col" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div className="flex-1 overflow-y-auto pb-6">
        {/* Success Icon Area */}
        <div className="relative px-5 pt-12 pb-0 flex flex-col items-center">
          <div className="relative mb-6">
            <div className="bg-[#ff6b1a] drop-shadow-[0px_0px_10px_rgba(255,107,26,0.3)] size-32 rounded-full flex items-center justify-center">
              <CheckCircle2 size={64} className="text-[#591e00]" />
            </div>
            <div className="absolute -top-2 -right-2 bg-[#ffdb9d] size-4 rounded-full" />
            <div className="absolute top-1/2 -left-4 bg-[#ffb596] size-3 rounded-full" />
          </div>
          <h1 className="text-[#ff6b1a] text-3xl font-extrabold tracking-[-1.6px] text-center">Order Received!</h1>
          <p className="text-[#e2bfb2] text-lg text-center mt-2">
            Thank you for ordering from <span className="text-[#ffb596]">BunBite</span>.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="mx-5 mt-8 bg-[#2a2a2a] rounded-xl p-6 border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-[rgba(90,65,55,0.3)]">
            <span className="text-[#e2bfb2] text-sm font-semibold tracking-wide">Order Status</span>
            <div className="bg-[#feb700] rounded-full px-3 py-0.5">
              <span className="text-[#6b4b00] text-xs font-medium uppercase tracking-wide">PREPARING</span>
            </div>
          </div>
          <div className="pt-3 flex flex-col gap-3">
            <div className="flex justify-between">
              <span className="text-[#e2bfb2] text-base">Order Number</span>
              <span className="text-[#e5e2e1] text-base font-bold">#{orderNumber}</span>
            </div>
            {firstItem && (
              <div className="flex justify-between">
                <span className="text-[#e2bfb2] text-base">Item</span>
                <span className="text-[#e5e2e1] text-base font-bold text-right max-w-[180px]">
                  {firstItem.product.name}{cartItems.length > 1 ? ` +${cartItems.length - 1} more` : ""}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#e2bfb2] text-base">Type</span>
              <span className="text-[#e5e2e1] text-base font-bold">
                {orderInfo?.orderType}{orderInfo?.table ? ` (${orderInfo.table})` : ""}
              </span>
            </div>
            <div className="pt-3 border-t border-[rgba(90,65,55,0.3)] flex justify-between items-center">
              <span className="text-[#e5e2e1] text-2xl font-bold">Total Paid</span>
              <span className="text-[#ffb596] text-2xl font-extrabold">{fmt(total)}</span>
            </div>
          </div>
        </div>

        {/* Delivery Map */}
        <div className="mx-5 mt-6 rounded-xl overflow-hidden h-32 relative">
          <img src={imgSuccessBg} alt="Map" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.2)]" />
          <div className="absolute bottom-2 left-2 backdrop-blur-md bg-[rgba(19,19,19,0.8)] rounded-full flex items-center gap-2 px-3 py-1">
            <MapPin size={12} className="text-[#ffb596]" />
            <span className="text-[#e5e2e1] text-xs">Arriving in 15 mins</span>
          </div>
        </div>

        {/* Action */}
        <div className="mx-5 mt-8">
          <button
            onClick={() => navigate("home")}
            className="w-full bg-[#ff6b1a] rounded-full h-11 flex items-center justify-center gap-2 shadow-lg active:opacity-90"
          >
            <span className="text-[#591e00] text-lg">Back to Home</span>
            <ArrowRight size={16} className="text-[#591e00]" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#0e0e0e] border-t border-white/5 flex flex-col items-center gap-2 px-5 py-6">
        <span className="text-[#ffb596] text-2xl font-extrabold tracking-[-1.2px]">BUNBITE</span>
        <span className="text-[#e2bfb2] text-sm font-semibold text-center tracking-wide">Big Bite, Better Taste. Owned by Verafira</span>
        <div className="flex gap-3">
          <span className="text-[#e2bfb2] text-base">Support</span>
          <span className="text-[#e2bfb2] text-base">Receipt</span>
          <span className="text-[#e2bfb2] text-base">Share</span>
        </div>
        <span className="text-[rgba(226,191,178,0.5)] text-xs">© 2024 BunBite Premium. All rights reserved.</span>
      </div>
    </div>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<PageName>("splash");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderInfo, setOrderInfo] = useState<OrderInfo | null>(null);
  const [orderNumber, setOrderNumber] = useState("");

  function navigate(p: PageName, product?: Product) {
    if (product) setSelectedProduct(product);
    setPage(p);
    window.scrollTo(0, 0);
  }

  function addToCart(product: Product) {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function updateQty(id: number, delta: number) {
    setCartItems(prev => {
      const item = prev.find(i => i.product.id === id);
      if (!item) return prev;
      if (item.quantity + delta <= 0) return prev.filter(i => i.product.id !== id);
      return prev.map(i => i.product.id === id ? { ...i, quantity: i.quantity + delta } : i);
    });
  }

  function removeItem(id: number) {
    setCartItems(prev => prev.filter(i => i.product.id !== id));
  }

  const [lastOrderItems, setLastOrderItems] = useState<CartItem[]>([]);

  function onPlaceOrder(info: OrderInfo) {
    setOrderInfo(info);
    setOrderNumber(`BB-${Math.floor(10000 + Math.random() * 89999)}`);
    setLastOrderItems(cartItems);
    setCartItems([]);
  }

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0a0a0a]">
      <div className="relative w-full max-w-[390px] min-h-screen overflow-hidden bg-[#131313]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        {page === "splash" && <SplashPage onExplore={() => navigate("home")} />}
        {page === "home" && <HomePage navigate={navigate} cartCount={cartCount} />}
        {page === "menu" && (
          <MenuPage navigate={navigate} cartCount={cartCount} addToCart={addToCart} />
        )}
        {page === "product" && selectedProduct && (
          <ProductDetailPage product={selectedProduct} navigate={navigate} addToCart={addToCart} cartCount={cartCount} />
        )}
        {page === "promo" && <PromoPage navigate={navigate} cartCount={cartCount} addToCart={addToCart} />}
        {page === "about" && <AboutPage navigate={navigate} cartCount={cartCount} />}
        {page === "contact" && <ContactPage navigate={navigate} cartCount={cartCount} />}
        {page === "cart" && (
          <CartPage cartItems={cartItems} navigate={navigate} updateQty={updateQty} removeItem={removeItem} />
        )}
        {page === "checkout" && (
          <CheckoutPage cartItems={cartItems} navigate={navigate} onPlaceOrder={onPlaceOrder} />
        )}
        {page === "success" && (
          <SuccessPage navigate={navigate} orderInfo={orderInfo} cartItems={lastOrderItems} orderNumber={orderNumber} />
        )}
      </div>
    </div>
  );
}
