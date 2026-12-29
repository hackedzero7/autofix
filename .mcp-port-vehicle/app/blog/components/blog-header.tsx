'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  Mail,
  Clock,
  Battery,
  Menu,
  X,
  MessageSquare,
} from 'lucide-react';

export function BlogHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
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

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-primary/95 backdrop-blur-md shadow-lg py-3.5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            aria-label="vehiclebatteriesreplacementautoacrepairs home"
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="bg-secondary p-2 rounded-xl text-primary transition-transform duration-300 group-hover:scale-110 shadow-md">
              <Battery className="w-6 h-6 fill-primary" />
            </div>
            <div>
              <span className="block font-display font-black text-xs tracking-tighter uppercase leading-none text-white">
                vehiclebatteries
              </span>
              <span className="text-[9px] font-bold tracking-wider sm:tracking-widest uppercase block break-all text-secondary">
                replacementautoacrepairs
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="font-display text-sm font-semibold capitalize transition-colors text-white/80 hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/#about"
              className="font-display text-sm font-semibold capitalize transition-colors text-white/80 hover:text-white"
            >
              About
            </Link>
            <Link
              href="/#services"
              className="font-display text-sm font-semibold capitalize transition-colors text-white/80 hover:text-white"
            >
              Services
            </Link>
            <Link
              href="/blog"
              className="font-display text-sm font-bold capitalize transition-colors text-secondary border-b-2 border-secondary pb-0.5"
            >
              Blog
            </Link>
            <Link
              href="/#contact"
              className="font-display text-sm font-semibold capitalize transition-colors text-white/80 hover:text-white"
            >
              Contact
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:0558436326"
              aria-label="Call 0558436326 for immediate assistance"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all bg-white/10 hover:bg-white/20 text-white border border-white/20"
            >
              <Phone className="w-3.5 h-3.5 text-secondary" />
              <span>0558436326</span>
            </a>
            <a
              href="https://wa.me/971558436326"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-accent text-primary px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-300 shadow-lg hover:shadow-secondary/20 hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Chat</span>
            </a>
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

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-x-0 top-[60px] z-30 bg-primary border-b border-white/10 py-6 px-4 shadow-xl md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-left font-display text-lg font-bold text-white/85"
            >
              Home
            </Link>
            <Link
              href="/#about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-left font-display text-lg font-bold text-white/85"
            >
              About
            </Link>
            <Link
              href="/#services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-left font-display text-lg font-bold text-white/85"
            >
              Services
            </Link>
            <Link
              href="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-left font-display text-lg font-bold text-secondary"
            >
              Blog
            </Link>
            <Link
              href="/#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-left font-display text-lg font-bold text-white/85"
            >
              Contact
            </Link>
            <hr className="border-white/10 my-2" />
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="tel:0558436326"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl text-sm border border-white/20"
              >
                <Phone className="w-4 h-4 text-secondary" />
                <span>Call 0558436326</span>
              </a>
              <a
                href="https://wa.me/971558436326"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba56] text-white font-bold py-3 rounded-xl text-sm"
              >
                <MessageSquare className="w-4 h-4 fill-white text-[#25D366]" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

