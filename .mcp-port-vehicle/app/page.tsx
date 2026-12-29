'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import type { BlogPost } from '@/lib/blog-types';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Check,
  Star,
  ArrowRight,
  Clock,
  Zap,
  Shield,
  Award,
  DollarSign,
  Wrench,
  Battery,
  Sparkles,
  Cpu,
  Send,
  MessageSquare,
  ThumbsUp,
  User,
  BookOpen,
} from 'lucide-react';

function AnimatedCounter({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  const elementRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    let animationFrameId: number;

    const startCounter = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 1500; // 1.5 seconds for count animation
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function: easeOutQuad
        const easeProgress = progress * (2 - progress);
        
        const currentCount = Math.floor(easeProgress * numericValue);
        setCount(currentCount);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate);
        } else {
          setCount(numericValue);
        }
      };

      animationFrameId = requestAnimationFrame(animate);
    };

    const currentElement = elementRef.current;

    if (currentElement && typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            startCounter();
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(currentElement);
      return () => {
        observer.disconnect();
        cancelAnimationFrame(animationFrameId);
      };
    } else {
      setCount(numericValue);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [numericValue]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
}

export default function Home() {
  const [latestBlogs, setLatestBlogs] = useState<BlogPost[]>([]);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [blogsError, setBlogsError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/blogs/latest', { signal: controller.signal, cache: 'no-store' })
      .then(response => { if (!response.ok) throw new Error('Blog unavailable'); return response.json(); })
      .then(posts => setLatestBlogs(posts))
      .catch(() => { if (!controller.signal.aborted) setBlogsError(true); })
      .finally(() => { if (!controller.signal.aborted) setBlogsLoading(false); });
    return () => controller.abort();
  }, []);

  // Navigation State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Quote / Appointment Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'quote' | 'appointment'>('quote');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carBrand: '',
    service: 'Car Battery Replacement',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterSubscribed, setIsNewsletterSubscribed] = useState(false);

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);

  // Track scroll for sticky header and active section
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 50) {
            setIsScrolled(true);
          } else {
            setIsScrolled(false);
          }

          const sections = ['home', 'about', 'services', 'contact'];
          const scrollPosition = window.scrollY + 120;

          for (const section of sections) {
            const el = document.getElementById(section);
            if (el) {
              const top = el.offsetTop;
              const height = el.offsetHeight;
              if (scrollPosition >= top && scrollPosition < top + height) {
                setActiveSection(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenModal = (type: 'quote' | 'appointment') => {
    setModalType(type);
    setIsModalOpen(true);
    setIsSubmitted(false);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        carBrand: '',
        service: 'Car Battery Replacement',
        message: '',
      });
    }, 800);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setTimeout(() => {
      setIsNewsletterSubscribed(true);
      setNewsletterEmail('');
    }, 600);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsContactSubmitted(true);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 800);
  };

  // Reusable smooth scroll function
  const scrollToId = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F0FDF4] text-primary antialiased overflow-x-hidden">
      {/* Top Bar (Info Strip) */}
      <div className="bg-primary text-white/90 text-xs py-2 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href="tel:0558436326"
              aria-label="Call customer service at 0558436326"
              className="flex items-center gap-2 hover:text-secondary transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-secondary" />
              <span>0558436326</span>
            </a>
            <a
              href="mailto:carbatteriesreplacementandauto@gmail.com"
              aria-label="Send email to carbatteriesreplacementandauto@gmail.com"
              className="flex items-center gap-2 hover:text-secondary transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-secondary" />
              <span>carbatteriesreplacementandauto@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-white/70">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-secondary" />
              <span>24/7 Roadside Assistance Abu Dhabi</span>
            </span>
          </div>
        </div>
      </div>

      {/* 1. Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-primary/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-primary/90 md:bg-transparent md:backdrop-blur-none py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => scrollToId('home')}
            aria-label="vehiclebatteriesreplacementautoacrepairs home"
            className="flex items-center gap-2.5 text-left focus:outline-none group"
          >
            <div className="bg-secondary p-2 rounded-xl text-primary transition-transform duration-300 group-hover:scale-110 shadow-md">
              <Battery className="w-6 h-6 fill-primary" />
            </div>
            <div>
              <span className={`block font-display font-black text-xs tracking-tighter uppercase leading-none ${isScrolled ? 'text-white' : 'text-white md:text-primary md:dark:text-white'}`}>
                vehiclebatteries
              </span>
              <span className={`text-[9px] font-bold tracking-wider sm:tracking-widest uppercase block break-all ${isScrolled ? 'text-secondary' : 'text-secondary md:text-secondary'}`}>
                replacementautoacrepairs
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-8">
            {['home', 'about', 'services', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToId(section)}
                className={`font-display text-sm font-semibold capitalize transition-all duration-300 relative py-1 focus:outline-none ${
                  activeSection === section
                    ? isScrolled ? 'text-secondary' : 'text-primary border-b-2 border-secondary'
                    : isScrolled ? 'text-white/80 hover:text-white' : 'text-primary/80 hover:text-primary'
                }`}
              >
                {section}
              </button>
            ))}
            <Link
              href="/blog"
              className={`font-display text-sm font-semibold capitalize transition-all duration-300 relative py-1 ${
                isScrolled ? 'text-white/80 hover:text-secondary' : 'text-primary/80 hover:text-secondary'
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:0558436326"
              aria-label="Call 0558436326 for immediate assistance"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isScrolled
                  ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  : 'bg-primary/5 hover:bg-primary/10 text-primary border border-primary/10'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-secondary" />
              <span>0558436326</span>
            </a>
            <button
              onClick={() => handleOpenModal('quote')}
              className="bg-secondary hover:bg-accent text-primary px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-300 shadow-lg hover:shadow-secondary/20 hover:-translate-y-0.5"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-30 bg-primary border-b border-white/10 py-6 px-4 shadow-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              {['home', 'about', 'services', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToId(section)}
                  className={`text-left font-display text-lg font-bold capitalize py-2 focus:outline-none ${
                    activeSection === section ? 'text-secondary' : 'text-white/85'
                  }`}
                >
                  {section}
                </button>
              ))}
              <Link
                href="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-left font-display text-lg font-bold capitalize py-2 text-secondary"
              >
                Automotive Blog
              </Link>
              <hr className="border-white/10 my-2" />
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href="tel:0558436326"
                  aria-label="Call our mobile mechanic now"
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl text-sm border border-white/20 transition-all"
                >
                  <Phone className="w-4 h-4 text-secondary" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/971558436326"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp with our Abu Dhabi dispatch team"
                  className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba56] text-white font-bold py-3 rounded-xl text-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-white text-[#25D366]" />
                  <span>WhatsApp Chat</span>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleOpenModal('quote');
                  }}
                  className="bg-secondary hover:bg-accent text-primary font-extrabold py-3.5 rounded-xl text-sm shadow-lg transition-all"
                >
                  Get Free Quote
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 2. Hero Section */}
        <section id="home" aria-label="Hero - 24/7 Car Battery Replacement Abu Dhabi" className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
          {/* Hero Background Image & Gradient Overlays */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1920&q=80"
              alt="24/7 Mobile Car Battery Replacement and Auto AC Service in Abu Dhabi"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center scale-105 filter brightness-40"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient mapping down to dark blue overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent md:block hidden" />
            <div className="absolute inset-0 bg-primary/90 md:hidden block" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F0FDF4] to-transparent" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="max-w-2xl text-left">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 text-secondary mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-bold tracking-wider uppercase">Abu Dhabi&apos;s #1 Battery Service</span>
              </div>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6 break-words"
              >
                Get Reliable Service with <span className="text-secondary text-2xl sm:text-3xl lg:text-4xl block mt-2 lowercase font-black break-all">vehiclebatteriesreplacementautoacrepairs</span>
              </h1>

              <p
                className="text-base sm:text-lg text-white/85 mb-8 max-w-xl leading-relaxed break-words"
              >
                Need a quick car battery solution in Abu Dhabi? <span className="break-all">vehiclebatteriesreplacementautoacrepairs</span> offers fast, reliable service to get you back on the road in no time. Trust us for hassle-free, top-quality battery replacement.
              </p>

              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <a
                  href="tel:0558436326"
                  aria-label="Call for emergency car battery replacement in Abu Dhabi"
                  className="bg-secondary hover:bg-accent text-primary text-center font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-secondary/10 hover:shadow-secondary/25 hover:-translate-y-1 group"
                >
                  <Phone className="w-5 h-5 fill-primary text-primary transition-transform group-hover:scale-110" />
                  <span className="text-base">Call Now</span>
                </a>
                <a
                  href="https://wa.me/971558436326"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact mobile roadside assistance team via WhatsApp"
                  className="bg-[#25D366] hover:bg-[#20ba56] text-white text-center font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-green-500/10 hover:shadow-green-500/25 hover:-translate-y-1 group"
                >
                  <MessageSquare className="w-5 h-5 fill-white text-[#25D366] transition-transform group-hover:scale-110" />
                  <span className="text-base">WhatsApp</span>
                </a>
              </div>

              {/* Floating trust badges in Hero */}
              <div
                className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/10 text-white/70 text-xs max-w-lg"
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-secondary shrink-0" />
                  <span>On the Spot Response on Call Service</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-secondary shrink-0" />
                  <span>1-3 Year Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-secondary shrink-0" />
                  <span>100% Certified Techs</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Feature Cards (3 Cards) */}
        <section aria-label="Service Highlights" className="relative z-20 -mt-16 px-4 max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                id: 'feat-1',
                title: 'Free 20 Point Inspection',
                desc: 'Get a free 20-point inspection with every battery replacement service.',
                icon: Wrench,
                badge: 'Complimentary',
              },
              {
                id: 'feat-2',
                title: 'Warranty for All Batteries',
                desc: 'All batteries include manufacturer warranty for complete peace of mind.',
                icon: Shield,
                badge: '100% Covered',
              },
              {
                id: 'feat-3',
                title: 'Most Competitive Price',
                desc: 'Premium quality batteries at affordable prices.',
                icon: DollarSign,
                badge: 'Best Rates',
              },
            ].map((card) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.id}
                  className="bg-white p-8 rounded-[16px] border border-gray-100 shadow-lg relative overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <div className="absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-primary/5 p-3.5 rounded-2xl text-primary group-hover:bg-secondary group-hover:text-primary transition-all duration-300">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider uppercase bg-secondary/15 text-accent px-2.5 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-primary mb-3 leading-snug group-hover:text-secondary transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. About Section */}
        <section id="about" aria-label="About vehiclebatteriesreplacementautoacrepairs" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Image Column */}
            <div
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-[24px] overflow-hidden aspect-[4/5] shadow-2xl z-10 border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=80"
                  alt="vehiclebatteriesreplacementautoacrepairs certified technician inspecting automotive battery in Abu Dhabi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 hover:bg-transparent transition-all duration-300" />
              </div>
              {/* Backing structural shape representing solid battery tech */}
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-secondary/10 rounded-[32px] -z-0" />
              <div className="absolute -top-6 -right-6 w-36 h-36 bg-primary/5 rounded-[24px] -z-0" />

              {/* Floating feedback badge */}
              <div className="absolute bottom-6 right-6 z-20 bg-primary text-white p-5 rounded-[16px] shadow-xl border border-white/10 flex items-center gap-3">
                <div className="bg-secondary p-2.5 rounded-xl text-primary">
                  <Star className="w-5 h-5 fill-primary" />
                </div>
                <div>
                  <span className="block font-display font-black text-lg text-secondary leading-none">4.9/5</span>
                  <span className="text-[10px] text-white/70 font-semibold tracking-wider uppercase">Google Rating</span>
                </div>
              </div>
            </div>

            {/* Right Text Column */}
            <div
              className="lg:col-span-7"
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-xs block mb-3 break-all">About vehiclebatteriesreplacementautoacrepairs</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-tight mb-6">
                Trusted battery solutions that work every time
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 break-words">
                <span className="break-all">vehiclebatteriesreplacementautoacrepairs</span> is Abu Dhabi&apos;s leading mobile car battery replacement specialist. We operate a highly responsive fleet of mechanics equipped to test, jumpstart, or replace car batteries on site, anywhere in the emirate. We stock premium, authentic battery brands to guarantee durability, offering unmatched response times and premium service standards.
              </p>

              {/* Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-10">
                {[
                  'Fast battery replacement',
                  'Warranty on all batteries',
                  'Trusted by Abu Dhabi drivers',
                  'Affordable pricing',
                  'Reliable payment methods',
                  'Free emergency support',
                  'Quality batteries',
                  'Mobile service available',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="bg-secondary/15 text-accent p-1 rounded-full shrink-0">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <span className="text-sm font-semibold text-primary/90">{item}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollToId('contact')}
                className="bg-primary hover:bg-primary/90 text-white font-extrabold px-8 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 shadow-xl shadow-primary/10 hover:shadow-primary/25 hover:-translate-y-0.5 group"
              >
                <span>More About Us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>

        {/* 5. Statistics Section */}
        <section aria-label="Key Performance Figures" className="bg-primary text-white py-20 relative overflow-hidden">
          {/* Subtle design elements in the background */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-0 right-10 w-[200px] h-[200px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
              {[
                { number: '879+', label: 'Successful Projects', sub: 'Completed roadside saves' },
                { number: '1000+', label: 'Satisfied Customers', sub: 'Abu Dhabi drivers helped' },
                { number: '20+', label: 'Expert Battery Team', sub: 'Certified automotive specialists' },
                { number: '100%', label: 'Quality Products', sub: 'Leading authentic brands' },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center"
                >
                  <span className="block font-display font-black text-4xl sm:text-5xl text-secondary mb-2.5 tracking-tight">
                    <AnimatedCounter value={stat.number} />
                  </span>
                  <span className="block font-bold text-base sm:text-lg text-white mb-1">
                    {stat.label}
                  </span>
                  <span className="block text-xs text-white/60">
                    {stat.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA Banner */}
        <section aria-label="On-Demand Car Battery Callout Banner" className="relative py-24 overflow-hidden">
          {/* Background and Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1920&q=80"
              alt="24/7 on-demand roadside car battery assistance van responding in Abu Dhabi"
              fill
              sizes="100vw"
              className="object-cover brightness-35"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          </div>

          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <div
              className="space-y-6"
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-xs inline-flex items-center gap-2 bg-secondary/15 px-3 py-1.5 rounded-full border border-secondary/20">
                <Zap className="w-3.5 h-3.5 fill-secondary" />
                <span>On-Demand Support</span>
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                For All Your Car Battery Needs,<br />We&apos;ve Got You Covered!
              </h2>
              <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                Serving Abu Dhabi with reliable battery replacement, installation, and roadside assistance. We are available round the clock.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => handleOpenModal('quote')}
                  className="bg-secondary hover:bg-accent text-primary font-extrabold px-8 py-4 rounded-xl text-base transition-all duration-300 shadow-xl shadow-secondary/10 hover:shadow-secondary/20 hover:-translate-y-1 inline-flex items-center gap-2 group"
                >
                  <span>Discover More</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Services Section */}
        <section id="services" aria-label="Our Core Automotive & Battery Services" className="py-24 bg-[#E2F5E9] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-xs block mb-3">Our Core Expertise</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
                Car Battery Service Beyond Expectations
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm mt-4">
                While battery services are our specialty, we offer a comprehensive lineup of quick mechanical and beautification services to fulfill your automotive care needs.
              </p>
            </div>

            {/* Display 6 service cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Car Accessories Service',
                  image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
                  alt: 'Professional automotive accessories and electronics installation service in Abu Dhabi',
                  desc: 'Enhance your driving experience with premium quality car accessories, from audio upgrades to safety systems, expertly installed.',
                },
                {
                  title: 'Car Battery Replacement',
                  image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80',
                  alt: 'On-the-spot car battery diagnostics, delivery and replacement service in Abu Dhabi',
                  desc: 'On-the-spot battery diagnostics and high-quality replacement by expert technicians anywhere in Abu Dhabi with on-the-spot response on call service.',
                },
                {
                  title: 'Car AC Service',
                  image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80',
                  alt: 'Car AC repair, refrigerant freon recharge, and leak diagnostics in Abu Dhabi',
                  desc: 'Keep cool in the Abu Dhabi heat with comprehensive car AC diagnostics, refrigerant recharge, leak detection, and repair.',
                },
                {
                  title: 'Car Paint Service',
                  image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
                  alt: 'Professional car painting, scratch removal, and paint correction in Abu Dhabi',
                  desc: 'Restore your car&apos;s showroom shine with our flawless automotive painting, scratch removal, and paint correction services.',
                },
                {
                  title: 'Car Window Tinting',
                  image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80',
                  alt: 'High-grade car window tinting and thermal UV heat rejection in Abu Dhabi',
                  desc: 'Reduce interior heat, block dangerous UV rays, and enjoy premium styling and privacy with our high-grade window tinting.',
                },
                {
                  title: 'Car Engine Care',
                  image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=600&q=80',
                  alt: 'Car engine maintenance, oil change, electrical diagnostics, and care in Abu Dhabi',
                  desc: 'Expert oil changes, electrical system diagnostics, belt replacements, and general engine care to optimize performance.',
                },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[16px] overflow-hidden border border-gray-100 shadow-md flex flex-col h-full group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-display font-extrabold text-xl text-primary mb-3 leading-snug group-hover:text-secondary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                      {service.desc}
                    </p>
                    <button
                      onClick={() => handleOpenModal('quote')}
                      aria-label={`Get free quote for ${service.title}`}
                      className="text-left font-display text-xs font-bold uppercase tracking-wider text-primary group-hover:text-secondary inline-flex items-center gap-1.5 transition-colors self-start focus:outline-none"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Why Choose Us Process */}
        <section aria-label="How We Operate & Service Process" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-xs block mb-3">How We Operate</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
                We&apos;ll Get Your Car Battery Fixed Efficiently, Discreetly.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Connector Line for visual flow (desktop only) */}
              <div className="hidden md:block absolute top-[88px] left-[15%] right-[15%] h-0.5 bg-gray-100 z-0" />

              {[
                {
                  step: 'STEP 1',
                  title: '24/7 Service',
                  desc: 'Any time of day or night, our customer hotline and mechanics are standing by to respond to your location.',
                  icon: Clock,
                },
                {
                  step: 'STEP 2',
                  title: 'Fast',
                  desc: 'Using strategically stationed dynamic vans, we guarantee arrival at your Abu Dhabi spot within 15-20 minutes.',
                  icon: Zap,
                },
                {
                  step: 'STEP 3',
                  title: 'Reliable',
                  desc: 'Get highly durable batteries from verified distributors, with certified warranties and card payment terminals.',
                  icon: Shield,
                },
              ].map((proc, idx) => {
                const IconComp = proc.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center relative z-10"
                  >
                    <div className="relative mb-6">
                      <div className="bg-primary hover:bg-secondary hover:text-primary text-white w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-xl">
                        <IconComp className="w-8 h-8" />
                      </div>
                      <span className="absolute -top-3 -right-3 bg-secondary text-primary text-xs font-black px-2.5 py-1 rounded-full shadow-md border-2 border-white">
                        {proc.step}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-primary mb-3">
                      {proc.title}
                    </h3>
                    <p className="text-sm text-gray-600 max-w-xs leading-relaxed">
                      {proc.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. Why Choose Us Split Section */}
        <section aria-label="Why Drivers Call Us" className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left - Dark Blue Column */}
          <div
            className="lg:col-span-6 bg-primary text-white p-12 sm:p-20 flex flex-col justify-center relative"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(245,166,35,0.08),transparent_50%)] pointer-events-none" />
            <div className="max-w-xl">
              <span className="text-secondary font-bold tracking-widest uppercase text-xs block mb-3">Why Drivers Call Us</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-8">
                Reliable Car Battery Service One Call Solves All
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {[
                  { title: 'Affordable Price', desc: 'No hidden call-out fees or inflated charges.' },
                  { title: 'Expert Team', desc: 'Certified auto-electricians handling cars safely.' },
                  { title: 'Quality Improvement', desc: 'Sustained power diagnostics and post-install checks.' },
                  { title: '100% Certified', desc: 'Fully licensed and genuine distributor batteries.' },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2 border-l-2 border-secondary/40 pl-4">
                    <h3 className="font-display font-extrabold text-lg text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="tel:0558436326"
                aria-label="Call vehiclebatteriesreplacementautoacrepairs dispatch team"
                className="inline-flex items-center gap-3 bg-secondary hover:bg-accent text-primary font-extrabold px-8 py-4 rounded-xl text-base transition-all duration-300 shadow-xl shadow-secondary/10 hover:shadow-secondary/20"
              >
                <Phone className="w-5 h-5 fill-primary text-primary" />
                <span>Call Us Now</span>
              </a>
            </div>
          </div>

          {/* Right - Image with Badge Column */}
          <div
            className="lg:col-span-6 relative min-h-[400px] lg:min-h-full"
          >
            <Image
              src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1200&q=80"
              alt="Certified automotive electrical technician replacing car battery on site in Abu Dhabi"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/20" />

            {/* Bottom Right Orange Badge */}
            <div
              className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-8 lg:max-w-md bg-secondary text-primary p-6 sm:p-8 rounded-[16px] shadow-2xl border border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/15 p-2.5 rounded-xl text-primary shrink-0">
                  <Cpu className="w-6 h-6 fill-primary" />
                </div>
                <div>
                  <p className="font-display font-black text-lg sm:text-xl text-primary leading-tight break-words">
                    <span className="break-all">vehiclebatteriesreplacementautoacrepairs</span> Solves Your Car Battery Problems Quickly, Safely and Efficiently
                  </p>
                  <span className="block mt-3 text-xs text-primary/80 font-bold uppercase tracking-wider">
                    — Trusted Roadside Savior
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Brand Logos */}
        <section aria-label="Leading Authentic Battery Brands We Stock" className="py-16 bg-[#E2F5E9] border-y border-green-200/40 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="text-center mb-10"
            >
              <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                Stocking Only Leading Authentic Brands
              </span>
            </div>

            {/* Seamless Flex Grid of Premium Brand Logos with Continuous Slide Animation */}
            <div className="relative w-full overflow-hidden py-4">
              {/* Fade overlays on sides for a premium look */}
              <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#E2F5E9] to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#E2F5E9] to-transparent z-10 pointer-events-none" />

              <div className="animate-marquee flex gap-6 items-center">
                {[
                  { 
                    name: 'Amaron', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="5" y="10" width="150" height="30" fill="#84CC16" rx="2" />
                        <text x="16" y="31" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="18" fill="#1E3A1E" letterSpacing="0.5">AMARON</text>
                        <text x="16" y="37" fontFamily="var(--font-sans), sans-serif" fontWeight="700" fontSize="4" fill="#1E3A1E" opacity="0.8" letterSpacing="0.2">LASTS LONG. REALLY LONG.</text>
                      </svg>
                    )
                  },
                  { 
                    name: 'ACDelco', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g transform="skewX(-10)">
                          <text x="15" y="36" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="32" fill="#E11D48">AC</text>
                          <text x="62" y="36" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="26" fill="#1E3A8A" letterSpacing="-0.5">Delco</text>
                        </g>
                      </svg>
                    )
                  },
                  { 
                    name: 'Bosch', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20" cy="25" r="11" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
                        <circle cx="20" cy="25" r="5" fill="#94A3B8" />
                        <path d="M20 10 V40 M5 25 H35" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="2 2" />
                        <text x="42" y="34" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="24" fill="#E11D48" letterSpacing="0.5">BOSCH</text>
                      </svg>
                    )
                  },
                  { 
                    name: 'Varta', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 14 L24 14 L20 34 L16 34 Z" fill="#1E40AF" />
                        <path d="M15 17 L21 17 L19 27 L17 27 Z" fill="#FBBF24" />
                        <text x="32" y="33" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="22" fill="#1E40AF" letterSpacing="1">VARTA</text>
                      </svg>
                    )
                  },
                  { 
                    name: 'Super Gold X', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="156" height="46" rx="4" fill="#0A4E9B" />
                        <path d="M10 12 Q17 10 24 12 L24 24 C24 31 17 38 17 38 C17 38 10 31 10 24 Z" fill="url(#goldGrad)" stroke="#FBBF24" strokeWidth="1" />
                        <g fill="#FBBF24">
                          <circle cx="13" cy="15" r="0.6" />
                          <circle cx="15" cy="14.5" r="0.7" />
                          <circle cx="17" cy="14" r="0.9" />
                          <circle cx="19" cy="14.5" r="0.7" />
                          <circle cx="21" cy="15" r="0.6" />
                          <text x="11.5" y="21" fontFamily="sans-serif" fontWeight="900" fontSize="2.5" fill="#FFFFFF">SUPER</text>
                          <text x="12" y="25" fontFamily="sans-serif" fontWeight="900" fontSize="2.5" fill="#FFFFFF">GOLD</text>
                        </g>
                        <g transform="skewX(-10)">
                          <text x="32" y="22" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="15" fill="#FFFFFF" letterSpacing="0.2">SUPER</text>
                          <text x="38" y="38" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="15" fill="#FFFFFF" letterSpacing="0.2">GOLD</text>
                          <text x="88" y="38" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="20" fill="#92400E">X</text>
                          <text x="88" y="38" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="20" fill="#FBBF24" opacity="0.85">X</text>
                        </g>
                        <defs>
                          <linearGradient id="goldGrad" x1="10" y1="12" x2="24" y2="38" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#451A03" />
                            <stop offset="50%" stopColor="#F59E0B" />
                            <stop offset="100%" stopColor="#78350F" />
                          </linearGradient>
                        </defs>
                      </svg>
                    )
                  },
                  { 
                    name: 'Sebang Rocket', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g transform="skewX(-10)">
                          <text x="18" y="36" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="32" fill="#E11D48" letterSpacing="-1">SB</text>
                          <text x="62" y="36" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="32" fill="#1E3A8A" letterSpacing="-1">K</text>
                        </g>
                        <circle cx="88" cy="18" r="2" stroke="#1E3A8A" strokeWidth="0.5" fill="none" />
                        <text x="87" y="19.5" fontFamily="sans-serif" fontSize="2" fill="#1E3A8A">R</text>
                      </svg>
                    )
                  },
                  { 
                    name: 'Exide', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g transform="skewX(-5)">
                          <text x="10" y="32" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="28" fill="#0F52BA" letterSpacing="-0.5">EXIDE</text>
                          <path d="M11 22 H17 M14 19 V25" stroke="#0F52BA" strokeWidth="2.5" />
                          <text x="14" y="42" fontFamily="var(--font-sans), sans-serif" fontWeight="800" fontSize="7" fill="#0F52BA" letterSpacing="4">BATTERIES</text>
                        </g>
                      </svg>
                    )
                  },
                  { 
                    name: 'Chloride', 
                    logo: (
                      <svg className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="5" y="10" width="150" height="30" fill="#E11D48" rx="2" />
                        <text x="14" y="31" fontFamily="var(--font-sans), sans-serif" fontWeight="900" fontSize="18" fill="#FFFFFF" letterSpacing="1">CHLORIDE</text>
                      </svg>
                    )
                  }
                ].reduce((acc, current, _, arr) => {
                  // If we haven't reached the duplicate count, repeat the list sequence
                  if (acc.length === 0) {
                    return [...arr, ...arr, ...arr, ...arr]; // Duplicated 4 times sequentially
                  }
                  return acc;
                }, [] as any[]).map((brand, idx) => (
                  <div
                    key={idx}
                    className="bg-white px-6 py-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-center text-center hover:border-secondary transition-all duration-300 group min-h-[75px] w-[180px] sm:w-[220px] flex-shrink-0"
                  >
                    <div className="flex items-center justify-center h-12 w-full">
                      {brand.logo}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 11. Testimonials */}
        <section aria-label="Customer Reviews & Testimonials" className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-xs block mb-3">Client Reviews</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
                What Clients Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: 'I was stuck near Corniche at 2 AM on a Friday. vehiclebatteriesreplacementautoacrepairs arrived within 25 minutes, tested my old battery, and replaced it right there. High-class service and extremely fair pricing!',
                  author: 'Sameer Al Hosani',
                  location: 'Abu Dhabi Driver',
                  stars: 5,
                },
                {
                  quote: 'Outstanding work! Very professional team, they tested the alternator too and explained the warranty details clearly. Highly recommend them for anyone looking for battery replacement in Abu Dhabi.',
                  author: 'Jessica Martin',
                  location: 'Khalifa City',
                  stars: 5,
                },
                {
                  quote: 'The price for my Varta battery was the best compared to several shops I called. Best of all, they did not charge any call-out fee and came straight to my office parking lot. Prompt and polite.',
                  author: 'Youssef Al Mansoori',
                  location: 'Yas Island',
                  stars: 5,
                },
              ].map((test, idx) => (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-[16px] border border-green-100/50 shadow-md relative flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-1 text-secondary mb-5">
                      {[...Array(test.stars)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed italic mb-6 break-words">
                      &ldquo;{test.quote.split(' ').map((word, wIdx) => {
                        if (word.includes('vehiclebatteriesreplacementautoacrepairs')) {
                          return <span key={wIdx} className="break-all">{word} </span>;
                        }
                        return word + ' ';
                      })}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60">
                    <div className="bg-primary/5 w-10 h-10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-bold text-sm text-primary">
                        {test.author}
                      </span>
                      <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                        {test.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Latest Guides & Battery Advice Teaser Section (Internal Linking & SEO) */}
        <section aria-label="Latest Automotive Guides and Battery Advice" className="py-24 bg-[#F0FDF4] border-t border-green-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-secondary font-bold tracking-widest uppercase text-xs block mb-3">Expert Automotive Advice</span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
                  Latest Battery & Auto AC Guides
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-3 max-w-xl">
                  Essential maintenance tips, roadside survival guides, and diagnostics to protect your car from extreme Abu Dhabi heat.
                </p>
              </div>
              <Link
                href="/blog"
                className="bg-primary hover:bg-primary/90 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs inline-flex items-center gap-2 transition-all shadow-lg self-start md:self-auto shrink-0"
              >
                <BookOpen className="w-4 h-4 text-secondary" />
                <span>View All Articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogsLoading && <div role="status" aria-label="Loading latest articles" className="contents"><span className="sr-only">Loading latest articles...</span>{[0, 1, 2].map(i => <div key={i} aria-hidden="true" className="h-64 rounded-2xl bg-emerald-900/10 animate-pulse motion-reduce:animate-none" />)}</div>}
              {!blogsLoading && !latestBlogs.length && <p className="col-span-full text-gray-600">{blogsError ? 'Articles are temporarily unavailable. Please try the blog page again shortly.' : 'No articles published yet. Check back soon.'}</p>}
              {latestBlogs.map((post) => (
                <div
                  key={post.id}
                  className="bg-white p-7 rounded-[20px] border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-secondary transition-all duration-300 group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-secondary/15 text-accent px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        {post.readingTime}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-lg text-primary mb-3 leading-snug group-hover:text-secondary transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] text-gray-500 font-medium">By {post.author.name}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-display text-xs font-black uppercase tracking-wider text-primary group-hover:text-secondary inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. Contact CTA */}
        <section id="contact" aria-label="Contact Us & Roadside Dispatch" className="py-24 bg-[#E2F5E9] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
              {/* Left Column: Image and details */}
              <div
                className="lg:col-span-5 relative rounded-[24px] overflow-hidden min-h-[400px] lg:min-h-full flex flex-col justify-end p-8 text-white shadow-xl"
              >
                <Image
                  src="https://images.unsplash.com/photo-1562519819-016930ada31b?auto=format&fit=crop&w=800&q=80"
                  alt="Emergency 24/7 car battery roadside assistance vehicle dispatched in Abu Dhabi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover brightness-30"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />

                <div className="relative z-10 space-y-6">
                  <div className="bg-secondary text-primary p-2.5 rounded-xl inline-flex">
                    <Phone className="w-6 h-6 fill-primary text-primary" />
                  </div>
                  <h3 className="font-display font-black text-2xl tracking-tight text-white leading-tight">
                    Emergency Roadside Help Anywhere in Abu Dhabi
                  </h3>
                  <p className="text-white/80 text-xs sm:text-sm">
                    No matter where you are stranded — home, office, highway, or shopping mall — we have dispatch vehicles waiting nearby.
                  </p>
                  <div className="pt-4 border-t border-white/15 space-y-3 text-sm">
                    <a
                      href="tel:0558436326"
                      aria-label="Call emergency roadside dispatch at 0558436326"
                      className="flex items-center gap-3 hover:text-secondary transition-colors"
                    >
                      <Phone className="w-4 h-4 text-secondary" />
                      <span>0558436326</span>
                    </a>
                    <a
                      href="mailto:carbatteriesreplacementandauto@gmail.com"
                      aria-label="Email carbatteriesreplacementandauto@gmail.com"
                      className="flex items-center gap-3 hover:text-secondary transition-colors"
                    >
                      <Mail className="w-4 h-4 text-secondary" />
                      <span>carbatteriesreplacementandauto@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact form */}
              <div
                className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-[24px] shadow-xl border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <span className="text-secondary font-bold tracking-widest uppercase text-xs block mb-3">Connect Instantly</span>
                  <h2 className="font-display font-extrabold text-3xl text-primary tracking-tight mb-8 break-words">
                    Feel Free to Contact <span className="break-all">vehiclebatteriesreplacementautoacrepairs</span> First
                  </h2>

                  {isContactSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-2xl text-center space-y-4"
                    >
                      <div className="bg-green-100 text-green-600 p-3 rounded-full inline-flex">
                        <ThumbsUp className="w-8 h-8" />
                      </div>
                      <h3 className="font-display font-bold text-xl">Message Sent Successfully!</h3>
                      <p className="text-sm text-green-700 break-words">
                        Thank you for contacting <span className="break-all">vehiclebatteriesreplacementautoacrepairs</span>. Our customer support officer will call you back within 10 minutes to assist.
                      </p>
                      <button
                        onClick={() => setIsContactSubmitted(false)}
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            placeholder="John Doe"
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                            Phone Number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            placeholder="+971 XX XXX XXXX"
                            value={contactForm.phone}
                            onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                            className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="johndoe@example.com"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                          Message details
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          placeholder="I need roadside battery testing near Khalifa Park..."
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-4 rounded-xl transition-all duration-300 shadow-xl shadow-primary/10 hover:shadow-primary/20 flex items-center justify-center gap-2 group"
                      >
                        <span>Send Message</span>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 14. Final About Section */}
        <section aria-label="Official Battery Distributor and Shop" className="py-24 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content Column */}
            <div
              className="lg:col-span-7 space-y-6"
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-xs block">Official Distributor Shop</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-tight">
                Your Trusted Car Battery Shop in Abu Dhabi
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                As Abu Dhabi&apos;s premier car battery store, we provide a complete lineup of high-durability global battery brands (including FIAMM, Varta, Amaron, ACDelco). We specialize in on-site diagnostic inspections, computer coding for European vehicles, battery installation, and terminal protection. Our mission is to keep your vehicle starting reliably on the very first turn.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => handleOpenModal('quote')}
                  className="bg-secondary hover:bg-accent text-primary font-extrabold px-8 py-4 rounded-xl text-sm transition-all duration-300 shadow-lg text-center flex justify-center items-center"
                >
                  Get Free Quote
                </button>
                <a
                  href="tel:0558436326"
                  aria-label="Call battery shop hotline at 0558436326"
                  className="bg-primary hover:bg-primary/90 text-white font-extrabold px-8 py-4 rounded-xl text-sm transition-all duration-300 flex items-center justify-center gap-2 text-center"
                >
                  <Phone className="w-4 h-4 text-secondary fill-secondary" />
                  <span>Call Hotline</span>
                </a>
              </div>
            </div>

            {/* Right Image Column */}
            <div
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-[24px] overflow-hidden aspect-[4/3] shadow-2xl border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80"
                  alt="Official car battery shop and genuine distributor center in Abu Dhabi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/15 rounded-[16px] -z-0" />
            </div>
          </div>
        </section>

        {/* 15. Bottom CTA Strip */}
        <section aria-label="Immediate Roadside Callout" className="bg-secondary py-10 text-primary overflow-hidden">
          <div
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left"
          >
            <div className="space-y-1">
              <h2 className="font-display font-black text-xl sm:text-2xl tracking-tight">
                Car battery trouble? We are here to help!
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-primary/80">
                Contact our roadside dispatch team for instant arrival anywhere in Abu Dhabi.
              </p>
            </div>
            <div>
              <button
                onClick={() => handleOpenModal('appointment')}
                className="bg-primary hover:bg-primary/90 text-white font-black px-8 py-4 rounded-xl text-sm tracking-wide shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
              >
                Make an Appointment
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 16. Footer */}
      <footer aria-label="Site Footer" className="bg-primary text-white pt-20 pb-8 relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Column 1: Logo & Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="bg-secondary p-2 rounded-xl text-primary">
                  <Battery className="w-5 h-5 fill-primary" />
                </div>
                <div>
                  <span className="block font-display font-black text-sm tracking-tighter uppercase leading-none text-white">
                    vehiclebatteries
                  </span>
                  <span className="text-[8px] font-bold tracking-widest uppercase block text-secondary">
                    replacementautoacrepairs
                  </span>
                </div>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Premium battery supplier and emergency roadside assistance specialist in Abu Dhabi. Keeping drivers powered 24 hours a day, 7 days a week.
              </p>
              <div className="space-y-2 text-xs text-white/60">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-secondary shrink-0" />
                  <span>Main Highway Road, Abu Dhabi, UAE</span>
                </p>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-6">
              <h3 className="font-display font-bold text-base text-white tracking-wide border-l-2 border-secondary pl-3">
                Quick Links
              </h3>
              <ul className="space-y-3 text-xs text-white/75">
                {['home', 'about', 'services', 'contact'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToId(link)}
                      className="hover:text-secondary transition-colors focus:outline-none capitalize text-left font-semibold"
                    >
                      {link}
                    </button>
                  </li>
                ))}
                <li>
                  <Link href="/blog" className="hover:text-secondary transition-colors font-semibold text-left block">
                    Automotive Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="space-y-6">
              <h3 className="font-display font-bold text-base text-white tracking-wide border-l-2 border-secondary pl-3">
                Our Services
              </h3>
              <ul className="space-y-3 text-xs text-white/75 font-semibold">
                <li>
                  <button onClick={() => scrollToId('services')} className="hover:text-secondary transition-colors text-left focus:outline-none">
                    Battery Replacement
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToId('services')} className="hover:text-secondary transition-colors text-left focus:outline-none">
                    AC Diagnostics & Recharge
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToId('services')} className="hover:text-secondary transition-colors text-left focus:outline-none">
                    Premium Window Tinting
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToId('services')} className="hover:text-secondary transition-colors text-left focus:outline-none">
                    Engine Care & Fluids
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter Subscription */}
            <div className="space-y-6">
              <h3 className="font-display font-bold text-base text-white tracking-wide border-l-2 border-secondary pl-3">
                Newsletter
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Subscribe to get latest automotive news, battery health tips, and promotional offers.
              </p>

              {isNewsletterSubscribed ? (
                <div className="bg-white/10 text-secondary text-xs font-bold p-4 rounded-xl border border-secondary/20">
                  Subscribed successfully!
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    placeholder="Your Email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-white/10 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-secondary/50 w-full"
                  />
                  <button
                    type="submit"
                    className="bg-secondary hover:bg-accent text-primary font-bold px-4 py-2.5 rounded-xl text-xs transition-colors shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer bottom bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-center text-[11px] text-white/50 font-semibold">
          <p className="break-words">© {new Date().getFullYear()} <span className="break-all">vehiclebatteriesreplacementautoacrepairs</span> Abu Dhabi. All Rights Reserved.</p>
          <div className="flex gap-6">
            <button onClick={() => handleOpenModal('quote')} className="hover:text-white transition-colors focus:outline-none">Terms of Service</button>
            <button onClick={() => handleOpenModal('quote')} className="hover:text-white transition-colors focus:outline-none">Privacy Policy</button>
          </div>
        </div>
      </footer>

      {/* Interactive Form Modal (Quote / Appointment) */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* Modal Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[24px] shadow-2xl relative z-10 w-full max-w-lg overflow-hidden border border-gray-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                aria-label="Close dialog modal"
                className="absolute top-5 right-5 p-2 rounded-full bg-gray-50 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8">
                {isSubmitted ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="bg-secondary/20 text-accent p-4 rounded-full inline-flex">
                      <ThumbsUp className="w-10 h-10" />
                    </div>
                    <h3 id="modal-title" className="font-display font-black text-2xl text-primary">Request Received!</h3>
                    <p className="text-gray-600 text-sm max-w-xs mx-auto leading-relaxed">
                      Your request has been logged successfully. One of our dynamic response mechanics will contact you within 5-10 minutes to schedule assistance.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={() => setIsModalOpen(false)}
                        className="bg-primary hover:bg-primary/95 text-white font-extrabold px-8 py-3 rounded-xl text-sm"
                      >
                        Got it, Thanks!
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-secondary font-bold tracking-widest uppercase text-[10px] block mb-2">
                      {modalType === 'quote' ? 'Quick Quote Request' : 'Book Appointment'}
                    </span>
                    <h3 id="modal-title" className="font-display font-black text-2xl text-primary tracking-tight mb-6">
                      {modalType === 'quote'
                        ? 'Get Your Free Quote Instantly'
                        : 'Schedule Your Car Battery Check'}
                    </h3>

                    <form onSubmit={handleModalSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="modal-name" className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                            Name
                          </label>
                          <input
                            id="modal-name"
                            type="text"
                            required
                            placeholder="John"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                          />
                        </div>
                        <div>
                          <label htmlFor="modal-phone" className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                            Phone
                          </label>
                          <input
                            id="modal-phone"
                            type="tel"
                            required
                            placeholder="+971"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="modal-carbrand" className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                            Car Make/Model
                          </label>
                          <input
                            id="modal-carbrand"
                            type="text"
                            required
                            placeholder="Nissan Patrol, Camry, etc."
                            value={formData.carBrand}
                            onChange={(e) => setFormData({ ...formData, carBrand: e.target.value })}
                            className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                          />
                        </div>
                        <div>
                          <label htmlFor="modal-service" className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                            Required Service
                          </label>
                          <select
                            id="modal-service"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                          >
                            <option value="Car Battery Replacement">Battery Replacement</option>
                            <option value="Car Accessories Service">Accessories Installation</option>
                            <option value="Car AC Service">AC Diagnostics & Recharge</option>
                            <option value="Car Paint Service">Detailing & Paint</option>
                            <option value="Car Window Tinting">Window Tinting</option>
                            <option value="Car Engine Care">Engine Care / Tuning</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="modal-message" className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Additional message (optional)
                        </label>
                        <textarea
                          id="modal-message"
                          rows={3}
                          placeholder="My car is parked in Mushrif Mall underground floor B2..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-[#fafbfd] border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-secondary hover:bg-accent text-primary font-black py-3.5 rounded-xl text-xs transition-colors shadow-lg shadow-secondary/10"
                      >
                        Submit Request
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
