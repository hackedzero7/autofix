import React from 'react';
import Link from 'next/link';
import { Battery, MapPin, Phone, Mail } from 'lucide-react';

export function BlogFooter() {
  return (
    <footer aria-label="Blog Footer" className="bg-primary text-white pt-20 pb-8 relative border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2.5">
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
            </Link>
            <p className="text-xs text-white/70 leading-relaxed">
              Abu Dhabi&apos;s trusted mobile car battery replacement and auto AC repair specialist. Delivering 24/7 roadside assistance within 15–20 minutes.
            </p>
            <div className="space-y-2 text-xs text-white/60">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span>Main Highway Road, Abu Dhabi, UAE</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <a href="tel:0558436326" className="hover:text-secondary transition-colors">0558436326</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <a href="mailto:carbatteriesreplacementandauto@gmail.com" className="hover:text-secondary transition-colors">carbatteriesreplacementandauto@gmail.com</a>
              </p>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-base text-white tracking-wide border-l-2 border-secondary pl-3">
              Navigation
            </h3>
            <ul className="space-y-3 text-xs text-white/75 font-semibold">
              <li>
                <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-secondary transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-secondary transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="/blog" className="text-secondary font-bold hover:underline">Automotive Blog</Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-secondary transition-colors">Emergency Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Abu Dhabi Services */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-base text-white tracking-wide border-l-2 border-secondary pl-3">
              Our Services
            </h3>
            <ul className="space-y-3 text-xs text-white/75 font-semibold">
              <li>
                <Link href="/#services" className="hover:text-secondary transition-colors">Car Battery Replacement</Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-secondary transition-colors">Car AC Repair & Diagnostics</Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-secondary transition-colors">Emergency Jump Start</Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-secondary transition-colors">Window Tinting & Heat Shield</Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-secondary transition-colors">Engine Care & Fluid Check</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: 24/7 Roadside Hotline */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-base text-white tracking-wide border-l-2 border-secondary pl-3">
              Roadside Assistance
            </h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Stranded with a dead battery or warm AC? Our mobile dispatch units are stationed across Abu Dhabi for 15-minute response.
            </p>
            <div className="pt-2">
              <a
                href="tel:0558436326"
                className="bg-secondary hover:bg-accent text-primary font-extrabold px-6 py-3 rounded-xl text-xs inline-flex items-center gap-2 transition-all shadow-lg"
              >
                <Phone className="w-4 h-4 fill-primary" />
                <span>Call Hotline: 0558436326</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-center text-[11px] text-white/50 font-semibold">
        <p>© {new Date().getFullYear()} vehiclebatteriesreplacementautoacrepairs Abu Dhabi. All Rights Reserved.</p>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/" className="hover:text-white transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

