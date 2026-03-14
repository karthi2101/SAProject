import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

function AutoRickshawIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Body */}
      <rect x="6" y="16" width="30" height="18" rx="3" fill="#F5C518" />
      {/* Hood / roof */}
      <path d="M8 16 L14 8 L32 8 L36 16 Z" fill="#1B5E20" />
      {/* Windshield */}
      <rect x="14" y="10" width="16" height="5" rx="1" fill="#B2EBF2" opacity="0.8" />
      {/* Front wheel */}
      <circle cx="10" cy="36" r="4" fill="#1B5E20" />
      <circle cx="10" cy="36" r="2" fill="#F5C518" />
      {/* Rear wheel */}
      <circle cx="32" cy="36" r="4" fill="#1B5E20" />
      <circle cx="32" cy="36" r="2" fill="#F5C518" />
      {/* Handle bar */}
      <rect x="36" y="20" width="6" height="3" rx="1.5" fill="#1B5E20" />
      {/* Headlight */}
      <circle cx="36" cy="22" r="2.5" fill="#FFF176" />
    </svg>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  const navLinks = [
    { name: "Home", href: "/#hero" },
    { name: "About", href: "/#info" },
    { name: "Services", href: "/#services" },
    { name: "Our Owner", href: "/#founder" },
    { name: "Book a Ride", href: "/#bookings" },
    { name: "Feedback", href: "/#feedback" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled || !isHome ? "glass-nav py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <AutoRickshawIcon className="w-9 h-9" />
            </div>
            <div>
              <div className={`text-xl font-bold tracking-tight leading-tight ${isScrolled || !isHome ? "text-secondary" : "text-white"}`}>
                SK Auto Service
              </div>
              <div className={`text-xs font-medium tracking-wide ${isScrolled || !isHome ? "text-muted-foreground" : "text-white/70"}`}>
                Tiruvannamalai
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isScrolled || !isHome ? "text-foreground/70" : "text-white/85 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
            <Link
              href="/admin"
              className={`text-sm font-semibold px-4 py-2 rounded-full border-2 transition-all ${
                isScrolled || !isHome
                  ? "border-secondary text-secondary hover:bg-secondary hover:text-white"
                  : "border-white/40 text-white hover:bg-white/15"
              }`}
            >
              Admin
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled || !isHome ? "text-foreground" : "text-white"}`}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border absolute top-full left-0 w-full shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-foreground hover:text-primary hover:bg-primary/5"
                >
                  {link.name}
                </a>
              ))}
              <Link
                href="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-semibold text-secondary hover:bg-secondary/5"
              >
                Admin Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
