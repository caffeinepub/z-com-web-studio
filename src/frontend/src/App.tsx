import {
  Briefcase,
  Building2,
  Check,
  ExternalLink,
  Facebook,
  Instagram,
  Layout,
  Menu,
  MessageCircle,
  Quote,
  RefreshCw,
  Smartphone,
  Sparkles,
  Star,
  Tag,
  Twitter,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const WA_LINK = "https://wa.me/917349675423";

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(7%_0.03_245/0.95)] backdrop-blur-md border-b border-[oklch(20%_0.06_245)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a
          href="#home"
          data-ocid="nav.link"
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-md bg-blue-primary flex items-center justify-center glow-blue-sm">
            <span className="text-white font-display font-bold text-sm">Z</span>
          </div>
          <span className="font-display font-bold text-lg text-white tracking-tight">
            Z Com <span className="text-blue-accent">Web Studio</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-ocid="nav.link"
                className="text-sm font-medium text-[oklch(70%_0.05_245)] hover:text-white transition-colors duration-200 hover:text-glow-blue"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex btn-wa text-sm"
          data-ocid="nav.primary_button"
        >
          <MessageCircle size={16} />
          Order Now
        </a>

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[oklch(9%_0.04_245)] border-b border-[oklch(20%_0.06_245)] px-4 py-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-[oklch(70%_0.05_245)] hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa mt-4 w-full justify-center text-sm"
          >
            <MessageCircle size={16} />
            Order Your Website Now
          </a>
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(5%_0.03_245/0.85)] via-[oklch(7%_0.03_245/0.75)] to-[oklch(7%_0.03_245)]" />
      {/* Blue tint grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(oklch(55% 0.22 255 / 0.15) 1px, transparent 1px), linear-gradient(90deg, oklch(55% 0.22 255 / 0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[oklch(55%_0.22_255/0.4)] bg-[oklch(55%_0.22_255/0.1)] mb-6">
          <div className="w-2 h-2 rounded-full bg-blue-accent animate-pulse-slow" />
          <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase">
            Web Design Agency
          </span>
        </div>

        <h1
          className="font-display font-extrabold text-white text-glow-blue mb-4 leading-tight"
          style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
        >
          Z Com <span className="gradient-text">Web Studio</span>
        </h1>

        <p className="text-[oklch(80%_0.05_245)] font-body text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Professional Websites at{" "}
          <span className="text-blue-accent font-semibold">
            Affordable Prices
          </span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa text-base px-8 py-4 text-lg"
            data-ocid="hero.primary_button"
          >
            <MessageCircle size={20} />
            Order Your Website Now
          </a>
          <a href="#services" className="btn-blue text-base px-8 py-4">
            View Services
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto">
          {[
            { val: "100+", label: "Websites Built" },
            { val: "3 Days", label: "Avg. Delivery" },
            { val: "₹499", label: "Starting Price" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display font-bold text-2xl sm:text-3xl text-blue-accent">
                {s.val}
              </div>
              <div className="text-[oklch(60%_0.04_245)] text-xs sm:text-sm mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[oklch(50%_0.04_245)]">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[oklch(50%_0.04_245)] to-transparent" />
      </div>
    </section>
  );
}

const services = [
  {
    icon: Building2,
    title: "Business Website",
    desc: "We create professional business websites that establish your online presence and attract customers to grow your brand.",
  },
  {
    icon: Briefcase,
    title: "Portfolio Website",
    desc: "Showcase your work beautifully with a stunning portfolio that highlights your skills and captivates potential clients.",
  },
  {
    icon: Layout,
    title: "Landing Page",
    desc: "High-converting landing pages designed to turn visitors into leads and drive measurable sales results.",
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    desc: "Transform your outdated website into a modern, fast, and user-friendly experience that stands out.",
  },
];

function ServicesSection() {
  return (
    <section id="services" className="bg-section py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase block mb-3">
            What We Do
          </span>
          <h2 className="section-heading">
            Our <span>Services</span>
          </h2>
          <p className="text-[oklch(65%_0.04_245)] mt-4 max-w-xl mx-auto">
            Everything you need to build a powerful web presence — delivered
            fast and affordably.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              data-ocid={`services.item.${i + 1}`}
              className="bg-card-dark card-border rounded-xl p-7 hover:card-border-blue hover:glow-blue-sm transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-[oklch(55%_0.22_255/0.12)] flex items-center justify-center mb-5 group-hover:bg-[oklch(55%_0.22_255/0.2)] transition-colors">
                <s.icon size={24} className="text-blue-accent" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                {s.title}
              </h3>
              <p className="text-[oklch(65%_0.04_245)] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Basic",
    price: "₹499",
    popular: false,
    features: [
      "1 Page Website",
      "Mobile Friendly",
      "Simple Design",
      "WhatsApp Order Button",
    ],
    ocid: "pricing.basic.primary_button",
  },
  {
    name: "Standard",
    price: "₹999",
    popular: true,
    features: [
      "3–5 Pages Website",
      "Contact Form",
      "Mobile Responsive",
      "WhatsApp Order Button",
    ],
    ocid: "pricing.standard.primary_button",
  },
  {
    name: "Premium",
    price: "₹1999",
    popular: false,
    features: [
      "5–8 Pages Website",
      "SEO Setup",
      "Image Gallery",
      "Blog Option",
      "WhatsApp Order Button",
    ],
    ocid: "pricing.premium.primary_button",
  },
];

function PricingSection() {
  return (
    <section id="pricing" className="bg-base py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase block mb-3">
            Pricing
          </span>
          <h2 className="section-heading">
            Affordable <span>Pricing Plans</span>
          </h2>
          <p className="text-[oklch(65%_0.04_245)] mt-4 max-w-xl mx-auto">
            No hidden charges. Simple, transparent pricing for every budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl p-8 transition-all duration-300 ${
                p.popular
                  ? "bg-[oklch(12%_0.06_245)] card-border-blue glow-blue scale-100 md:scale-105"
                  : "bg-card-dark card-border hover:card-border-blue hover:glow-blue-sm"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-primary text-white text-xs font-bold px-4 py-1.5 rounded-full glow-blue-sm">
                    ✦ Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display font-bold text-2xl text-white mb-2">
                  {p.name}
                </h3>
                <div className="flex items-end gap-1">
                  <span className="font-display font-extrabold text-4xl text-blue-accent">
                    {p.price}
                  </span>
                  <span className="text-[oklch(55%_0.04_245)] mb-1 text-sm">
                    / website
                  </span>
                </div>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-[oklch(75%_0.04_245)]"
                  >
                    <div className="w-5 h-5 rounded-full bg-[oklch(55%_0.22_255/0.15)] flex items-center justify-center flex-shrink-0">
                      <Check size={11} className="text-blue-accent" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa justify-center"
                data-ocid={p.ocid}
              >
                <MessageCircle size={16} />
                Order on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const portfolioItems = [
  {
    title: "Restaurant Website",
    img: "/assets/generated/portfolio-restaurant.dim_600x400.jpg",
    tag: "Food & Hospitality",
  },
  {
    title: "Gaming Website",
    img: "/assets/generated/portfolio-gaming.dim_600x400.jpg",
    tag: "Entertainment",
  },
  {
    title: "Personal Portfolio",
    img: "/assets/generated/portfolio-personal.dim_600x400.jpg",
    tag: "Creative",
  },
  {
    title: "Startup Business",
    img: "/assets/generated/portfolio-startup.dim_600x400.jpg",
    tag: "Business",
  },
];

function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-section py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase block mb-3">
            Portfolio
          </span>
          <h2 className="section-heading">
            Our <span>Work</span>
          </h2>
          <p className="text-[oklch(65%_0.04_245)] mt-4 max-w-xl mx-auto">
            A glimpse of websites we've crafted for clients across various
            industries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {portfolioItems.map((item, i) => (
            <div
              key={item.title}
              data-ocid={`portfolio.item.${i + 1}`}
              className="group relative overflow-hidden rounded-xl card-border aspect-video cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(5%_0.03_245/0.9)] via-[oklch(7%_0.03_245/0.4)] to-transparent opacity-70 group-hover:opacity-90 transition-all duration-300" />
              <div className="absolute inset-0 bg-[oklch(55%_0.22_255/0)] group-hover:bg-[oklch(55%_0.22_255/0.15)] transition-all duration-300" />

              {/* Text */}
              <div className="absolute bottom-0 left-0 p-5">
                <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase block mb-1">
                  {item.tag}
                </span>
                <h3 className="font-display font-bold text-xl text-white">
                  {item.title}
                </h3>
              </div>

              {/* Hover icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-9 h-9 rounded-full bg-blue-primary flex items-center justify-center">
                  <ExternalLink size={15} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyUs = [
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Most projects delivered within 2–4 business days so you're online fast.",
  },
  {
    icon: Tag,
    title: "Affordable Prices",
    desc: "Premium quality websites starting at just ₹499. No hidden charges, ever.",
  },
  {
    icon: Sparkles,
    title: "Modern Design",
    desc: "Clean, contemporary designs that look great and reflect your brand.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    desc: "Every website we build is fully responsive and works on all devices.",
  },
];

function WhyUsSection() {
  return (
    <section className="bg-base py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase block mb-3">
            Why Us
          </span>
          <h2 className="section-heading">
            Why Choose <span>Z Com Web Studio?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((w, i) => (
            <div
              key={w.title}
              data-ocid={`whyus.item.${i + 1}`}
              className="bg-card-dark card-border rounded-xl p-6 text-center hover:glow-blue-sm hover:card-border-blue transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[oklch(55%_0.22_255/0.12)] flex items-center justify-center mx-auto mb-5 group-hover:bg-[oklch(55%_0.22_255/0.22)] transition-colors">
                <w.icon size={26} className="text-blue-accent" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                {w.title}
              </h3>
              <p className="text-[oklch(62%_0.04_245)] text-sm leading-relaxed">
                {w.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const reviews = [
  {
    text: "Z Com Web Studio delivered an amazing website for my restaurant in just 3 days! Very professional and affordable. Highly recommended!",
    name: "Rahul Sharma",
    role: "Restaurant Owner",
    initials: "RS",
  },
  {
    text: "My portfolio website looks exactly how I imagined. Great work, fast response, and the team was very easy to communicate with!",
    name: "Priya Patel",
    role: "Freelance Designer",
    initials: "PP",
  },
  {
    text: "I got a complete business website at just ₹999. Totally worth every rupee! The design is clean and loads really fast.",
    name: "Amit Verma",
    role: "Business Owner",
    initials: "AV",
  },
];

function ReviewsSection() {
  return (
    <section className="bg-section py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase block mb-3">
            Testimonials
          </span>
          <h2 className="section-heading">
            What Our <span>Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              data-ocid={`reviews.item.${i + 1}`}
              className="bg-card-dark card-border rounded-2xl p-7 flex flex-col gap-5 hover:card-border-blue hover:glow-blue-sm transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote size={28} className="text-blue-subtle opacity-60" />

              {/* Stars */}
              <div className="flex gap-1">
                {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                  <Star
                    key={k}
                    size={16}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <p className="text-[oklch(72%_0.04_245)] leading-relaxed flex-1">
                "{r.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-[oklch(20%_0.06_245)]">
                <div className="w-10 h-10 rounded-full bg-blue-primary flex items-center justify-center text-white font-bold text-sm">
                  {r.initials}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">
                    {r.name}
                  </div>
                  <div className="text-[oklch(55%_0.04_245)] text-xs">
                    {r.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-base py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-xs font-semibold tracking-widest text-blue-accent uppercase block mb-3">
          Contact
        </span>
        <h2 className="section-heading mb-5">
          Get <span>In Touch</span>
        </h2>
        <p className="text-[oklch(65%_0.04_245)] text-lg mb-10 leading-relaxed">
          Have a project in mind? Let's build something amazing together.
          <br />
          We're ready to turn your vision into a stunning website.
        </p>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-wa text-lg px-10 py-4 mx-auto"
          data-ocid="contact.primary_button"
        >
          <MessageCircle size={22} />
          Chat on WhatsApp: +91 7349675423
        </a>

        <div className="mt-12 p-8 bg-card-dark card-border rounded-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: MessageCircle, label: "WhatsApp", val: "+91 7349675423" },
              { icon: Zap, label: "Response Time", val: "Within 2 Hours" },
              { icon: Sparkles, label: "Project Start", val: "Same Day" },
            ].map((c) => (
              <div key={c.label}>
                <c.icon size={24} className="text-blue-accent mx-auto mb-2" />
                <div className="text-[oklch(55%_0.04_245)] text-xs uppercase tracking-wider mb-1">
                  {c.label}
                </div>
                <div className="font-semibold text-white">{c.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-wa flex items-center justify-center text-white pulse-ring shadow-glow-green hover:scale-110 transition-transform duration-200"
      aria-label="Chat on WhatsApp"
      data-ocid="floating.primary_button"
    >
      <MessageCircle size={26} fill="white" strokeWidth={0} />
    </a>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[oklch(5%_0.03_245)] border-t border-[oklch(18%_0.06_245)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-blue-primary flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">
                  Z
                </span>
              </div>
              <span className="font-display font-bold text-lg text-white">
                Z Com <span className="text-blue-accent">Web Studio</span>
              </span>
            </div>
            <p className="text-[oklch(55%_0.04_245)] text-sm leading-relaxed">
              Professional Websites at Affordable Prices. We help businesses
              grow online with beautiful, fast, and responsive websites.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-green-wa hover:text-[oklch(60%_0.18_145)] transition-colors text-sm font-medium"
            >
              <MessageCircle size={16} />
              +91 7349675423
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "Pricing", href: "#pricing" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[oklch(55%_0.04_245)] hover:text-blue-accent transition-colors text-sm"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Follow Us
            </h4>
            <div className="flex gap-3 mb-6">
              {[
                { icon: Instagram, label: "Instagram", href: WA_LINK },
                { icon: Facebook, label: "Facebook", href: WA_LINK },
                { icon: Twitter, label: "Twitter", href: WA_LINK },
                { icon: Youtube, label: "YouTube", href: WA_LINK },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-[oklch(14%_0.05_245)] border border-[oklch(22%_0.07_245)] flex items-center justify-center text-[oklch(55%_0.04_245)] hover:text-blue-accent hover:border-blue-primary transition-all duration-200"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-[oklch(45%_0.04_245)] text-xs leading-relaxed">
              Get updates on our latest work and offers by following us on
              social media.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[oklch(15%_0.05_245)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[oklch(40%_0.04_245)] text-sm">
            © {year} Z Com Web Studio. All rights reserved.
          </p>
          <p className="text-[oklch(35%_0.04_245)] text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-subtle hover:text-blue-accent transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-base">
      <NavBar />
      <main>
        <HeroSection />
        <ServicesSection />
        <PricingSection />
        <PortfolioSection />
        <WhyUsSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
