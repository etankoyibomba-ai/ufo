import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  MapPin, Phone, Clock, Star, ShoppingBag, Menu as MenuIcon, X,
  Instagram, Facebook, Utensils, Flame, Truck, Sparkles, ChevronRight,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import burger from "@/assets/burger.jpg";
import fries from "@/assets/fries.jpg";
import corndog from "@/assets/corndog.jpg";
import bubbletea from "@/assets/bubbletea.jpg";
import kimchi from "@/assets/kimchi.jpg";
import interior from "@/assets/interior.jpg";
import chicken from "@/assets/chicken.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const ADDRESS = "20 Rue de l'Attaque du Courrier de Lyon, 77240 Vert-Saint-Denis";
const PHONE = "09 67 30 96 41";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const menuItems = [
  { cat: "Street Food", name: "Frites Bulgogi", desc: "Frites croustillantes, bœuf mariné bulgogi, cheddar fondu, oignons verts", price: "9,90 €", img: fries },
  { cat: "Street Food", name: "Corn Dog Coréen", desc: "Saucisse & mozzarella panées, panure croustillante, sauces maison", price: "6,50 €", img: corndog },
  { cat: "Street Food", name: "Kimchi Maison", desc: "Chou fermenté épicé, recette traditionnelle coréenne", price: "4,50 €", img: kimchi },
  { cat: "Burger Fusion", name: "UFO Burger", desc: "Steak, kimchi, sauce gochujang, oignons caramélisés, pain brioché", price: "12,90 €", img: burger },
  { cat: "Burger Fusion", name: "Seoul Chicken", desc: "Poulet frit coréen glacé au gochujang, sésame, salade croquante", price: "11,90 €", img: chicken },
  { cat: "Boissons", name: "Bubble Tea", desc: "Thé au lait, perles de tapioca — taro, mangue, fraise, matcha", price: "5,50 €", img: bubbletea },
];

const reviews = [
  { name: "Sarah M.", text: "Une très bonne adresse, des spécialités coréennes originales et une équipe très accueillante." },
  { name: "Kevin L.", text: "Super équipe, accueil chaleureux et plats délicieux. Je recommande le UFO Burger !" },
  { name: "Amélie R.", text: "Le décor manga est incroyable et les plats valent le détour. Une pépite en Seine-et-Marne." },
];

const gallery = [interior, burger, fries, corndog, bubbletea, chicken, kimchi, hero];

function Index() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { label: "Accueil", href: "#accueil" },
    { label: "Histoire", href: "#histoire" },
    { label: "Menu", href: "#menu" },
    { label: "Galerie", href: "#galerie" },
    { label: "Avis", href: "#avis" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#accueil" className="flex items-center gap-2 group">
            <span className="text-2xl font-display text-neon animate-flicker">UFO</span>
            <span className="text-xl font-display text-gold-glow">BEN'S</span>
          </a>
          <nav className="hidden md:flex items-center gap-7">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition"
          >
            <ShoppingBag className="w-4 h-4" /> Commander
          </a>
          <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="menu">
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
        {open && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
            <div className="px-4 py-4 flex flex-col gap-3">
              {nav.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-foreground py-2">
                  {n.label}
                </a>
              ))}
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="mt-2 inline-flex justify-center items-center gap-2 px-4 py-3 rounded-full bg-primary text-primary-foreground font-semibold">
                <ShoppingBag className="w-4 h-4" /> Commander
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="accueil" className="relative min-h-screen flex items-center pt-16">
        <img
          src={hero}
          alt="Rue de Séoul illuminée par des néons"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1200}
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-noise" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 grid lg:grid-cols-2 gap-10 items-center w-full">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Fusion Korean Street Food
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-display leading-[0.9]">
              <span className="block text-neon animate-flicker">UFO</span>
              <span className="block text-foreground">BEN'S</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl">
              Découvrez une fusion unique entre la <span className="text-gold-glow">street food coréenne</span> et la cuisine urbaine moderne.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#menu" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition shadow-neon">
                <ShoppingBag className="w-5 h-5" /> Commander maintenant
              </a>
              <a href="#menu" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card/60 backdrop-blur text-foreground font-semibold hover:bg-card transition">
                <Utensils className="w-5 h-5" /> Découvrir le menu
              </a>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card/60 backdrop-blur text-foreground font-semibold hover:bg-card transition">
                <MapPin className="w-5 h-5" /> Voir l'adresse
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < 4 ? "fill-current" : "fill-current opacity-50"}`} />
                  ))}
                </div>
                <span className="font-bold text-foreground">4,4/5</span>
                <span className="text-sm text-muted-foreground">· 499 avis Google</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" /> Vert-Saint-Denis (77)
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative animate-float">
            <div className="absolute -inset-8 rounded-full bg-primary/30 blur-3xl" />
            <img src={burger} alt="UFO Burger fusion coréen" className="relative rounded-3xl shadow-neon w-full max-w-md ml-auto" width={900} height={900} loading="lazy" />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-primary text-primary-foreground py-4 overflow-hidden border-y border-primary/50">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-10 pr-10 text-lg font-display tracking-widest">
              <span>🍔 UFO BURGER</span><span>·</span>
              <span>🍟 FRITES BULGOGI</span><span>·</span>
              <span>🌭 CORN DOG</span><span>·</span>
              <span>🧋 BUBBLE TEA</span><span>·</span>
              <span>🔥 GOCHUJANG</span><span>·</span>
              <span>🎌 SEOUL VIBES</span><span>·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Histoire */}
      <section id="histoire" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src={interior} alt="Intérieur du restaurant avec décoration manga et néons" className="rounded-3xl shadow-neon w-full" width={1400} height={900} loading="lazy" />
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-accent text-accent-foreground rounded-2xl px-6 py-4 font-display text-2xl shadow-gold">
              오신 것을 환영합니다
            </div>
          </div>
          <div>
            <p className="text-primary font-semibold uppercase tracking-widest text-sm">Notre histoire</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display">Une cuisine <span className="text-neon">venue d'ailleurs</span></h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              UFO BEN'S est un restaurant spécialisé dans la <strong className="text-foreground">Fusion Korean Street Food</strong>. Nous revisitons les grands classiques de la cuisine coréenne avec une touche moderne&nbsp;: burgers fusion, frites bulgogi, corn dogs, spécialités coréennes et créations originales.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { icon: Utensils, text: "Cuisine originale" },
                { icon: Flame, text: "Produits gourmands" },
                { icon: Sparkles, text: "Ambiance conviviale" },
                { icon: Truck, text: "Inspiration coréenne" },
              ].map((f) => (
                <li key={f.text} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                  <f.icon className="w-5 h-5 text-primary" />
                  <span className="font-medium">{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-24 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm">Notre menu</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display">Des saveurs <span className="text-gold-glow">venues de Séoul</span></h2>
            <p className="mt-4 text-muted-foreground">Street food coréenne, burgers fusion et boissons signature.</p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <article key={item.name} className="group relative overflow-hidden rounded-2xl bg-background border border-border hover:border-primary/60 transition-all hover:-translate-y-1">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" width={900} height={900} />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{item.cat}</span>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-display">{item.name}</h3>
                    <span className="text-lg font-bold text-gold-glow">{item.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition shadow-neon">
              Voir tout le menu <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Pourquoi */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm">Pourquoi UFO Ben's ?</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display">L'expérience <span className="text-neon">coréenne</span></h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              { icon: "🍜", title: "Cuisine authentique", desc: "Coréenne revisitée" },
              { icon: "🔥", title: "Saveurs uniques", desc: "Gourmandes & épicées" },
              { icon: "🎌", title: "Univers manga", desc: "Street culture" },
              { icon: "🚗", title: "3 modes", desc: "Sur place, à emporter, livraison" },
              { icon: "⭐", title: "499 avis", desc: "Clients satisfaits" },
            ].map((f) => (
              <div key={f.title} className="p-6 rounded-2xl bg-card border border-border text-center hover:border-primary/60 hover:shadow-neon transition-all">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-display text-lg">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section id="galerie" className="py-24 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm">Galerie</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display">Un aperçu <span className="text-gold-glow">gourmand</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {gallery.map((src, i) => (
              <div key={i} className={`overflow-hidden rounded-2xl group ${i === 0 || i === 5 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}>
                <img src={src} alt={`UFO Ben's plat ${i + 1}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avis */}
      <section id="avis" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm">Ils nous adorent</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display">
              <span className="text-gold-glow">4,4/5</span> · 499 avis
            </h2>
            <div className="mt-3 flex justify-center gap-1 text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-6 h-6 ${i < 4 ? "fill-current" : "fill-current opacity-50"}`} />
              ))}
            </div>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.name} className="p-6 rounded-2xl bg-card border border-border hover:border-primary/60 transition">
                <div className="flex gap-1 text-gold mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-foreground">"{r.text}"</p>
                <p className="mt-4 text-sm text-muted-foreground font-semibold">— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10">
          <div>
            <p className="text-primary font-semibold uppercase tracking-widest text-sm">Informations pratiques</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display">Venez nous <span className="text-neon">voir</span></h2>

            <div className="mt-8 space-y-4">
              <div className="flex gap-4 p-5 rounded-xl bg-background border border-border">
                <MapPin className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <p className="font-semibold">Adresse</p>
                  <p className="text-muted-foreground">20 Rue de l'Attaque du Courrier de Lyon<br />77240 Vert-Saint-Denis</p>
                </div>
              </div>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex gap-4 p-5 rounded-xl bg-background border border-border hover:border-primary/60 transition">
                <Phone className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <p className="font-semibold">Téléphone</p>
                  <p className="text-muted-foreground">{PHONE}</p>
                </div>
              </a>
              <div className="flex gap-4 p-5 rounded-xl bg-background border border-border">
                <Clock className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <p className="font-semibold">Horaires</p>
                  <p className="text-muted-foreground">Ouvert jusqu'à 23h</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {["✅ Sur place", "✅ À emporter", "✅ Livraison"].map((s) => (
                  <span key={s} className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/30 text-sm font-semibold">{s}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-border shadow-neon min-h-[400px]">
            <iframe
              title="Carte UFO Ben's"
              src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
              className="w-full h-full min-h-[400px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display text-neon">UFO</span>
              <span className="text-2xl font-display text-gold-glow">BEN'S</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Fusion Korean Street Food<br />Vert-Saint-Denis, 77</p>
            <div className="mt-4 flex gap-3">
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-card border border-border grid place-items-center hover:border-primary hover:text-primary transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-card border border-border grid place-items-center hover:border-primary hover:text-primary transition">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div>
            <p className="font-display text-lg mb-3">Navigation</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="hover:text-primary">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-lg mb-3">Commander</p>
            <p className="text-sm text-muted-foreground mb-3">Appelez-nous directement pour commander en click & collect ou en livraison.</p>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition shadow-neon">
              <Phone className="w-4 h-4" /> {PHONE}
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-border text-xs text-muted-foreground flex flex-wrap justify-between gap-2">
          <p>© {new Date().getFullYear()} UFO BEN'S – Fusion Korean Street Food.</p>
          <p>Restaurant coréen · Vert-Saint-Denis · Seine-et-Marne</p>
        </div>
      </footer>

      {/* Floating CTA */}
      <a
        href={`tel:${PHONE.replace(/\s/g, "")}`}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-neon hover:scale-105 transition animate-float"
      >
        <ShoppingBag className="w-4 h-4" /> Commander
      </a>
    </div>
  );
}
