import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Leaf,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { mushrooms, products } from './data/products';

const formatPrice = (value) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);

function StarRating({ rating, reviews }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-sm">
      <div className="flex text-brand-orange" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className="h-4 w-4"
            fill={index < Math.round(rating) ? 'currentColor' : 'none'}
          />
        ))}
      </div>
      <span className="font-semibold text-gray-900">
        {rating.toFixed(1).replace('.', ',')}
      </span>
      <span className="text-gray-500">({reviews} avis)</span>
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div
        className="relative flex h-48 items-center justify-center"
        style={{ background: product.background }}
      >
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-brand-red px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
            {product.badge}
          </span>
        )}
        <span
          className="text-7xl drop-shadow-sm transition duration-300 group-hover:scale-110"
          role="img"
          aria-label={product.benefit}
        >
          {product.emoji}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="self-start rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-brand-orange">
          {product.benefit}
        </span>
        <h3 className="mt-4 text-xl font-bold tracking-tight text-gray-950">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-gray-500">
          {product.mushroom} · {product.dosage}
        </p>
        <p className="mt-4 flex-1 text-sm leading-6 text-gray-600">
          {product.description}
        </p>
        <div className="mt-5">
          <StarRating rating={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
          <span className="text-2xl font-extrabold tracking-tight text-gray-950">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange/90 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2"
          >
            <ShoppingBag className="h-4 w-4" />
            Ajouter au panier
          </button>
        </div>
      </div>
    </article>
  );
}

function Header({ cartCount, onCartOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: 'Thés', href: '#thes' },
    { label: 'À propos', href: '#a-propos' },
    { label: 'Champignons', href: '#champignons' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-orange text-white shadow-sm">
            <Leaf className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-xl font-extrabold tracking-tight text-gray-950">
              tea n go
            </span>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400 sm:block">
              Brew. Adapt. Thrive.
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-gray-600 transition hover:text-brand-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCartOpen}
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gray-50 text-gray-700 transition hover:bg-orange-50 hover:text-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange"
            aria-label={`Ouvrir le panier, ${cartCount} article${cartCount > 1 ? 's' : ''}`}
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-50 md:hidden"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-4 py-3 md:hidden" aria-label="Navigation mobile">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-orange-50 hover:text-brand-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function CartDrawer({ cart, isOpen, onClose, onQuantityChange, onRemove, total }) {
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const remaining = Math.max(0, 50 - total);
  const progress = Math.min(100, (total / 50) * 100);

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? 'visible' : 'invisible'}`}
      aria-hidden={!isOpen}
    >
      <div
        className={`absolute inset-0 bg-gray-950/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Panier"
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-gray-950">Votre panier</h2>
            <p className="mt-1 text-sm text-gray-500">
              {count} article{count > 1 ? 's' : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-600 transition hover:bg-gray-100"
            aria-label="Fermer le panier"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-50 text-brand-orange">
              <ShoppingBag className="h-9 w-9" />
            </span>
            <h3 className="mt-6 text-xl font-bold text-gray-950">Votre panier est vide</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Découvrez nos thés adaptogènes et trouvez votre prochain rituel.
            </p>
            <a
              href="#thes"
              onClick={onClose}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-orange/90"
            >
              Découvrir les thés
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-3xl border border-gray-100 p-4">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl"
                    style={{ background: item.background }}
                  >
                    <span role="img" aria-label={item.benefit}>
                      {item.emoji}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-gray-950">{item.name}</h3>
                        <p className="mt-1 text-xs text-gray-500">{formatPrice(item.price)} / portion</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-gray-400 transition hover:text-brand-red"
                        aria-label={`Supprimer ${item.name} du panier`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-gray-200">
                        <button
                          type="button"
                          onClick={() => onQuantityChange(item.id, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-50"
                          aria-label={`Diminuer la quantité de ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onQuantityChange(item.id, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-50"
                          aria-label={`Augmenter la quantité de ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-gray-950">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 border-t border-gray-100 bg-gray-50/60 px-6 py-6">
              <div>
                {remaining > 0 ? (
                  <p className="text-sm text-gray-600">
                    Plus que <strong className="text-gray-950">{formatPrice(remaining)}</strong> pour la livraison gratuite
                  </p>
                ) : (
                  <p className="flex items-center gap-2 text-sm font-semibold text-green-700">
                    <Check className="h-4 w-4" />
                    Livraison gratuite débloquée !
                  </p>
                )}
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-brand-orange transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-gray-600">Total</span>
                <span className="text-2xl font-extrabold tracking-tight text-gray-950">
                  {formatPrice(total)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutMessage('Bêta de démonstration : la commande est simulée et aucun paiement ne sera demandé.')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-orange/90 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2"
              >
                Passer commande
                <ArrowRight className="h-4 w-4" />
              </button>
              {checkoutMessage && (
                <p role="status" className="rounded-2xl bg-white p-3 text-center text-xs leading-5 text-gray-600 ring-1 ring-gray-200">
                  {checkoutMessage}
                </p>
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-full text-center text-sm font-semibold text-gray-500 transition hover:text-brand-orange"
              >
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="text-gray-400 transition hover:text-brand-orange">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  const columns = [
    {
      title: 'Boutique',
      links: [
        { label: 'Tous les thés', href: '#thes' },
        { label: 'The Complete Blend', href: '#thes' },
        { label: 'Nos adaptogènes', href: '#champignons' },
      ],
    },
    {
      title: 'Aide',
      links: [
        { label: 'Contact', href: 'mailto:bonjour@tea-n-go.fr' },
        { label: 'FAQ', href: '#a-propos' },
        { label: 'Livraison & retours', href: '#thes' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { label: 'Mentions légales', href: '#legal' },
        { label: 'CGV', href: '#legal' },
        { label: 'Confidentialité', href: '#legal' },
      ],
    },
  ];

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-orange text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">tea n go</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
              Des thés fonctionnels aux champignons adaptogènes pour des rituels simples et science-based.
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">
              Brew. Adapt. Thrive.
            </p>
          </div>
          {columns.map((column) => (
            <FooterColumn key={column.title} title={column.title} links={column.links} />
          ))}
        </div>
        <div
          id="legal"
          className="mt-12 flex flex-col gap-3 border-t border-gray-800 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>© {new Date().getFullYear()} tea n go. Tous droits réservés.</p>
          <p>Bêta de démonstration · Aucun paiement réel</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div id="top" className="min-h-screen bg-white">
      <div className="bg-gray-950 px-4 py-2.5 text-center text-xs font-semibold text-white sm:text-sm">
        Livraison gratuite dès 50€ · Échantillons offerts
      </div>
      <Header cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
      <main>
        <section className="overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-orange shadow-sm ring-1 ring-orange-100">
                <Sparkles className="h-4 w-4" />
                Thés fonctionnels · Approche science-based
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
                Le thé qui booste votre <span className="text-brand-orange">bien-être</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                Des thés fonctionnels aux champignons adaptogènes pour vous accompagner dans vos rituels de relaxation, d’énergie et de concentration.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#thes"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-brand-orange/90"
                >
                  Découvrir les thés
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#a-propos"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-bold text-gray-700 ring-1 ring-gray-200 transition hover:ring-brand-orange hover:text-brand-orange"
                >
                  Comprendre les adaptogènes
                </a>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <div className="flex text-brand-orange" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} className="h-5 w-5" fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm font-bold text-gray-800">
                  4.9/5 <span className="font-normal text-gray-500">· 750+ avis</span>
                </p>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg pb-6">
              <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-orange via-orange-400 to-brand-red shadow-2xl sm:h-96">
                <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
                <div className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
                <span
                  className="animate-float text-8xl drop-shadow-2xl sm:text-9xl"
                  role="img"
                  aria-label="Tasse de thé"
                >
                  🍵
                </span>
                <div className="absolute left-5 top-5 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:left-8 sm:top-8">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Notre signature</p>
                  <p className="mt-1 text-sm font-bold text-gray-900">5 champignons adaptogènes</p>
                </div>
                <div className="absolute bottom-5 right-5 rounded-2xl bg-gray-950/90 px-4 py-3 text-white shadow-lg backdrop-blur sm:bottom-8 sm:right-8">
                  <p className="text-xs text-gray-300">Le rituel</p>
                  <p className="mt-1 text-sm font-bold">Brew. Adapt. Thrive.</p>
                </div>
              </div>
              <div className="absolute -bottom-1 -left-4 hidden rounded-3xl bg-white p-4 shadow-xl ring-1 ring-gray-100 sm:block">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-xl">🍄</span>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Extraits standardisés</p>
                    <p className="text-xs text-gray-500">Qualité & traçabilité</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="thes" className="scroll-mt-24 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-orange">Notre sélection</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                Trouvez votre rituel
              </h2>
              <p className="mt-4 text-gray-600">
                Six blends pensés pour vos besoins du quotidien, du soir au matin.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </div>
          </div>
        </section>
        <section id="a-propos" className="scroll-mt-24 bg-gray-950 py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-orange">À propos</p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Les adaptogènes, c’est quoi ?
                </h2>
                <p className="mt-6 leading-8 text-gray-300">
                  Les adaptogènes sont des champignons et plantes utilisés depuis des siècles dans les rituels bien-être. Notre approche est science-based : des extraits standardisés, des dosages clairs et des blends pensés pour votre quotidien.
                </p>
                <p className="mt-4 leading-8 text-gray-300">
                  Choisissez votre champignon selon votre rituel : relaxation, immunité, énergie, concentration ou santé digestive.
                </p>
              </div>
              <div id="champignons" className="grid scroll-mt-24 gap-4 sm:grid-cols-2">
                {mushrooms.map((mushroom, index) => (
                  <div
                    key={mushroom.name}
                    className={`rounded-3xl bg-white/10 p-5 ring-1 ring-white/10 transition hover:bg-white/15 ${index === mushrooms.length - 1 ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl" role="img" aria-label={mushroom.name}>
                        {mushroom.emoji}
                      </span>
                      <div>
                        <h3 className="font-bold">{mushroom.name}</h3>
                        <p className="text-sm text-gray-400">{mushroom.benefit}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onQuantityChange={updateQuantity}
        onRemove={removeFromCart}
        total={cartTotal}
      />
    </div>
  );
}
