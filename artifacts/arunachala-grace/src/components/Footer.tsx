import { Instagram, Facebook, Twitter, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "wouter";

function AutoRickshawIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="6" y="16" width="30" height="18" rx="3" fill="#F5C518" />
      <path d="M8 16 L14 8 L32 8 L36 16 Z" fill="#1B5E20" />
      <rect x="14" y="10" width="16" height="5" rx="1" fill="#B2EBF2" opacity="0.8" />
      <circle cx="10" cy="36" r="4" fill="#1B5E20" />
      <circle cx="10" cy="36" r="2" fill="#F5C518" />
      <circle cx="32" cy="36" r="4" fill="#1B5E20" />
      <circle cx="32" cy="36" r="2" fill="#F5C518" />
      <rect x="36" y="20" width="6" height="3" rx="1.5" fill="#1B5E20" />
      <circle cx="36" cy="22" r="2.5" fill="#FFF176" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8 relative">
      {/* Yellow accent top strip */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-md">
                <AutoRickshawIcon className="w-9 h-9" />
              </div>
              <div>
                <div className="text-xl font-bold tracking-tight">SK Auto Service</div>
                <div className="text-xs text-white/60 tracking-wide">Tiruvannamalai, Tamil Nadu</div>
              </div>
            </div>
            <p className="text-white/60 max-w-sm mb-7 leading-relaxed text-sm">
              Your trusted auto-rickshaw partner in Tiruvannamalai. Quick rides, Girivalam circuits, scheduled pickups, and multi-day packages — all with digital payment support.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-base mb-5 text-primary">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/#info" className="text-white/60 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/#services" className="text-white/60 hover:text-primary transition-colors">Our Services</a></li>
              <li><a href="/#founder" className="text-white/60 hover:text-primary transition-colors">Know the Owner</a></li>
              <li><a href="/#bookings" className="text-white/60 hover:text-primary transition-colors">Book a Ride</a></li>
              <li><a href="/#feedback" className="text-white/60 hover:text-primary transition-colors">Feedback</a></li>
              <li><Link href="/admin" className="text-white/60 hover:text-primary transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-base mb-5 text-primary">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Chengam Road,<br />Tiruvannamalai, TN</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>9488436082 / 6382423366</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>skkarthi2131@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} SK Auto Service, Tiruvannamalai. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">Made with ❤️ for Tiruvannamalai</p>
        </div>
      </div>
    </footer>
  );
}
