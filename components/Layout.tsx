import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2, Phone, Mail, MapPin, ChevronRight, Star } from 'lucide-react';
import { NAVIGATION, WHATSAPP_NUMBER } from '../constants';
import { WhatsAppButton } from './WhatsAppButton';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Announcement Bar */}
      <div className="bg-slate-900 text-white text-xs font-medium py-2 text-center px-4 hidden sm:block">
        🚀 Special Offer: Get 20% OFF on your first Ecommerce Website order this week!
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 border-b ${scrolled ? 'bg-white/95 backdrop-blur-md border-gray-200 shadow-sm py-2' : 'bg-white border-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsMenuOpen(false)}>
              <div className="bg-brand-600 p-2.5 rounded-xl shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 leading-none">WebDev<span className="text-brand-600">Pro</span></span>
                <div className="flex items-center gap-1 mt-0.5">
                  <div className="flex">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-2 h-2 text-yellow-400 fill-current" />)}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Premium Agency</span>
                </div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    location.pathname === item.path 
                      ? 'text-brand-600 bg-brand-50' 
                      : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="ml-4 pl-4 border-l border-slate-200">
                 <WhatsAppButton text="Get Free Quote" size="sm" />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none"
              >
                {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-xl z-50">
            <div className="px-4 py-6 space-y-3">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-bold ${
                    location.pathname === item.path
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100 mt-2">
                <WhatsAppButton text="Get a Quote Now" className="w-full justify-center" size="lg" />
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Code2 className="h-8 w-8 text-brand-500" />
                <span className="text-2xl font-bold text-white">WebDev<span className="text-brand-500">Pro</span></span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                We don't just build websites; we build business assets that generate revenue. Trusted by 100+ businesses for design excellence.
              </p>
              <div className="flex gap-4">
                {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all duration-300" aria-label={social}>
                    <span className="text-xs font-bold">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-1 bg-brand-500 rounded-full"></span> Quick Links
              </h3>
              <ul className="space-y-3">
                {NAVIGATION.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="hover:text-brand-500 hover:pl-2 transition-all duration-300 flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-brand-500" /> {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-1 bg-brand-500 rounded-full"></span> Services
              </h3>
              <ul className="space-y-3">
                {['Ecommerce Website', 'Corporate Website', 'Landing Pages', 'SEO Optimization', 'App Development'].map((item) => (
                  <li key={item}>
                    <Link to="/services" className="hover:text-brand-500 hover:pl-2 transition-all duration-300 flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-brand-500" /> {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-1 bg-brand-500 rounded-full"></span> Contact
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group">
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-brand-600 transition-colors">
                    <Phone className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block">Call / WhatsApp</span>
                    <a href={`tel:${WHATSAPP_NUMBER}`} className="text-white font-bold hover:text-brand-500 transition-colors">+91 {WHATSAPP_NUMBER}</a>
                  </div>
                </li>
                <li className="flex items-center gap-3 group">
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-brand-600 transition-colors">
                    <Mail className="h-4 w-4 text-white" />
                  </div>
                  <a href="mailto:contact@webdevpro.com" className="hover:text-white transition-colors">contact@webdevpro.com</a>
                </li>
                <li className="flex items-start gap-3 group">
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-brand-600 transition-colors">
                    <MapPin className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm">123 Tech Park, Digital City,<br />Innovation State, 400001</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© {new Date().getFullYear()} WebDev Pro. Built for performance.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Button */}
      <WhatsAppButton variant="sticky" />
    </div>
  );
};