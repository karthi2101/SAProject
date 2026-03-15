import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";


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
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-md group-hover:scale-105 transition-transform overflow-hidden">
              <img src="/auto-rickshaw.png" alt="SK Auto" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <div className={`text-xl font-bold tracking-tight leading-tight ${isScrolled || !isHome ? "text-secondary" : "text-white"}`}>SK Auto Service</div>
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
