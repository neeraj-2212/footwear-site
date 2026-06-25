import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Threads from './components/Threads';
import BounceCards from './components/BounceCards';
import './App.css';

// ─── DATA ────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: 'Vortex Runner X1',
    category: 'PERFORMANCE',
    price: 189,
    tag: 'BESTSELLER',
    desc: 'Engineered for the road obsessed. Carbon-fibre plate with adaptive foam midsole delivers explosive energy return on every stride.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80',
      'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&q=80',
    ],
    specs: ['Carbon plate', 'ReactFoam™ midsole', '230g', 'Drop: 8mm'],
    colors: ['#1a1a2e', '#e94560', '#f5a623'],
  },
  {
    id: 2,
    name: 'Archform Court',
    category: 'LIFESTYLE',
    price: 149,
    tag: 'NEW DROP',
    desc: 'Court DNA meets street culture. Clean profile with buttery suede upper and gum sole — built to stand out while staying understated.',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
      'https://images.unsplash.com/photo-1584735175315-9d5df23be4f2?w=600&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3fcd9944?w=600&q=80',
    ],
    specs: ['Premium suede', 'Gum rubber sole', '280g', 'Unisex fit'],
    colors: ['#f5f0eb', '#8b7355', '#2c2c2c'],
  },
  {
    id: 3,
    name: 'TerraGrip Trail',
    category: 'OUTDOOR',
    price: 219,
    tag: 'LIMITED',
    desc: 'Built for those who run toward storms. Waterproof membrane, aggressive lug pattern, and a stabilising rock plate for unforgiving terrain.',
    images: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&q=80',
      'https://images.unsplash.com/photo-1578116922645-3976907a7671?w=600&q=80',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=600&q=80',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80',
    ],
    specs: ['GORE-TEX® lined', 'Rock plate', '340g', 'Lug depth: 5mm'],
    colors: ['#2d5016', '#8b4513', '#4a4a4a'],
  },
  {
    id: 4,
    name: 'Zenith Loafer',
    category: 'FORMAL',
    price: 275,
    tag: 'PREMIUM',
    desc: 'Italian-tanned leather, hand-stitched sole, and a silhouette refined over 40 prototypes. The only formal shoe you\'ll ever need.',
    images: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80',
      'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80',
      'https://images.unsplash.com/photo-1582897085656-c636d006a246?w=600&q=80',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80',
    ],
    specs: ['Italian leather', 'Hand-stitched', 'Leather sole', 'Goodyear welt'],
    colors: ['#3b1c0c', '#1a1a1a', '#8b7355'],
  },
  {
    id: 5,
    name: 'CloudStep Slide',
    category: 'RECOVERY',
    price: 89,
    tag: 'FAN FAV',
    desc: 'Your feet worked hard. Give them back. Contoured footbed with ultra-soft EVA foam that molds to your arch after the first wear.',
    images: [
      'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
      'https://images.unsplash.com/photo-1556906781-9a412961a9b3?w=600&q=80',
      'https://images.unsplash.com/photo-1540778374052-6eb4e2853c07?w=600&q=80',
      'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    ],
    specs: ['EVA foam', 'Contoured arch', '180g', 'Machine washable'],
    colors: ['#ffffff', '#ffdc50', '#4a90d9'],
  },
  {
    id: 6,
    name: 'Phantom Mid',
    category: 'BASKETBALL',
    price: 165,
    tag: 'HOT',
    desc: 'Traction that owns the hardwood. High-cut support with a herringbone grip pattern and responsive cushioning for high-impact play.',
    images: [
      'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=600&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&q=80',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
    ],
    specs: ['High-cut', 'Herringbone sole', '420g', 'Ankle strap'],
    colors: ['#0a0a0a', '#e94560', '#4a90d9'],
  },
];

// Transforms for the 5-card fan
const TRANSFORMS = [
  'rotate(8deg) translate(-170px)',
  'rotate(4deg) translate(-82px)',
  'rotate(-2deg)',
  'rotate(-7deg) translate(82px)',
  'rotate(4deg) translate(170px)',
];

// ─── MODAL ───────────────────────────────────────────────────────────────────
function ProductModal({ product, onClose }) {
  const [activeImg, setActiveImg] = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [added, setAdded] = useState(false);
  const overlayRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
    gsap.fromTo(modalRef.current,
      { y: 60, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.4)' }
    );
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleClose = () => {
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.25, ease: 'power2.in' });
    gsap.to(modalRef.current, { y: 40, opacity: 0, scale: 0.96, duration: 0.25, ease: 'power2.in', onComplete: onClose });
  };

  const handleAdd = () => {
    setAdded(true);
    gsap.fromTo('.add-btn', { scale: 1 }, { scale: 1.08, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.inOut' });
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="modal-overlay" ref={overlayRef} onClick={e => e.target === overlayRef.current && handleClose()}>
      <div className="modal-card" ref={modalRef}>
        <button className="modal-close" onClick={handleClose}>✕</button>

        <div className="modal-body">
          {/* left: image */}
          <div className="modal-gallery">
            <div className="modal-main-img">
              <img src={product.images[activeImg]} alt={product.name} key={activeImg} />
            </div>
            <div className="modal-thumbs">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  className={`thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={src} alt={`view-${i}`} />
                </button>
              ))}
            </div>
          </div>

          {/* right: info */}
          <div className="modal-info">
            <span className="modal-tag">{product.tag}</span>
            <span className="modal-category">{product.category}</span>
            <h2 className="modal-name">{product.name}</h2>
            <p className="modal-price">${product.price} <span>USD</span></p>
            <p className="modal-desc">{product.desc}</p>

            <div className="modal-colors">
              <p className="section-label">COLORWAY</p>
              <div className="color-swatches">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    className={`swatch ${i === activeColor ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => setActiveColor(i)}
                  />
                ))}
              </div>
            </div>

            <div className="modal-specs">
              <p className="section-label">TECH SPECS</p>
              <div className="specs-grid">
                {product.specs.map((s, i) => <span key={i} className="spec-chip">{s}</span>)}
              </div>
            </div>

            <button className={`add-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
              {added ? '✓ ADDED TO CART' : 'ADD TO CART'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
function ProductCard({ product, onClick, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, delay: index * 0.1, ease: 'power3.out', scrollTrigger: cardRef.current }
    );
  }, []);

  const handleEnter = () => {
    gsap.to(cardRef.current, { y: -6, duration: 0.3, ease: 'power2.out' });
  };
  const handleLeave = () => {
    gsap.to(cardRef.current, { y: 0, duration: 0.3, ease: 'power2.out' });
  };

  return (
    <div
      className="product-card"
      ref={cardRef}
      onClick={() => onClick(product)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="product-card-img">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        <span className="product-tag">{product.tag}</span>
        <div className="product-card-overlay">
          <span>QUICK VIEW</span>
        </div>
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price}</p>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [navScrolled, setNavScrolled] = useState(false);
  const heroTextRef = useRef(null);

  const filters = ['ALL', 'PERFORMANCE', 'LIFESTYLE', 'OUTDOOR', 'FORMAL', 'RECOVERY', 'BASKETBALL'];

  const filtered = activeFilter === 'ALL'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  useEffect(() => {
    // Hero text entrance
    const els = heroTextRef.current?.querySelectorAll('.animate-in');
    if (els) {
      gsap.fromTo(els,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: 'power3.out', delay: 0.3 }
      );
    }

    // Scroll listener for nav
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hero bounce cards hero images (first image of first 5 products)
  const heroImages = PRODUCTS.slice(0, 5).map(p => p.images[0]);

  return (
    <div className="app">
      {/* ── NAV ── */}
      <nav className={`nav ${navScrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">SOLE<span>FORM</span></div>
        <div className="nav-links">
          <a href="#collection">Collection</a>
          <a href="#about">Craft</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="nav-cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <Threads
          color={[0.12, 0.78, 0.94]}
          amplitude={1.4}
          distance={0.3}
          enableMouseInteraction={true}
        />
        <div className="hero-inner" ref={heroTextRef}>
          <div className="hero-text">
            <span className="hero-eyebrow animate-in">NEW SEASON — 2026</span>
            <h1 className="hero-headline animate-in">
              BUILT<br />FOR THE<br /><em>RELENTLESS</em>
            </h1>
            <p className="hero-sub animate-in">
              Every sole engineered to push further,<br />last longer, and look unlike anything else.
            </p>
            <div className="hero-cta animate-in">
              <a href="#collection" className="btn-primary">SHOP NOW</a>
              <a href="#about" className="btn-ghost">OUR CRAFT</a>
            </div>
          </div>

          <div className="hero-cards animate-in">
            <BounceCards
              images={heroImages}
              containerWidth={520}
              containerHeight={280}
              animationDelay={0.8}
              animationStagger={0.1}
              easeType="elastic.out(1, 0.5)"
              transformStyles={TRANSFORMS}
              enableHover={true}
              onCardClick={(i) => setSelectedProduct(PRODUCTS[i])}
            />
            <p className="hero-cards-hint">Click any card to explore</p>
          </div>
        </div>

        <div className="hero-scroll-hint">
          <span>SCROLL</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {['PERFORMANCE', 'COMFORT', 'DURABILITY', 'STYLE', 'INNOVATION', 'CRAFT', 'PRECISION'].map((w, i) => (
            <span key={i}>{w} <span className="marquee-dot">◆</span></span>
          ))}
          {['PERFORMANCE', 'COMFORT', 'DURABILITY', 'STYLE', 'INNOVATION', 'CRAFT', 'PRECISION'].map((w, i) => (
            <span key={`b-${i}`}>{w} <span className="marquee-dot">◆</span></span>
          ))}
        </div>
      </div>

      {/* ── COLLECTION ── */}
      <section className="collection" id="collection">
        <div className="section-header">
          <span className="section-eyebrow">THE LINEUP</span>
          <h2 className="section-title">Every Run. Every Street. Every Occasion.</h2>
        </div>

        <div className="filter-bar">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${f === activeFilter ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} onClick={setSelectedProduct} index={i} />
          ))}
        </div>
      </section>

      {/* ── ABOUT / CRAFT ── */}
      <section className="about" id="about">
        <div className="about-threads-bg">
          <Threads color={[0.94, 0.86, 0.2]} amplitude={0.8} distance={0.5} />
        </div>
        <div className="about-content">
          <span className="section-eyebrow">THE PHILOSOPHY</span>
          <h2 className="about-title">Footwear is a<br /><em>precision instrument</em></h2>
          <p className="about-desc">
            We obsess over materials so you don't have to. Every compound, weave, and last
            is selected for a single purpose — to disappear underfoot and let you move without thinking.
          </p>
          <div className="about-stats">
            <div className="stat">
              <strong>40+</strong>
              <span>Prototypes per shoe</span>
            </div>
            <div className="stat">
              <strong>18</strong>
              <span>Material partners</span>
            </div>
            <div className="stat">
              <strong>3yr</strong>
              <span>Warranty, no questions</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer" id="contact">
        <div className="footer-logo">SOLE<span>FORM</span></div>
        <p className="footer-tagline">Move without limits.</p>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">TikTok</a>
          <a href="#">Size Guide</a>
          <a href="#">Returns</a>
          <a href="#">Press</a>
        </div>
        <p className="footer-copy">© 2026 SOLEFORM. All rights reserved.</p>
      </footer>

      {/* ── MODAL ── */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}
