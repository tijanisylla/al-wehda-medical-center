import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, X, Globe, Phone, Calendar } from 'lucide-react';

export const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/services', label: t('nav.services') },
    { href: '/doctors', label: t('nav.doctors') },
    { href: '/locations', label: t('nav.locations') },
    { href: '/contact', label: t('nav.contact') },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#0E7490] text-white py-2 hidden md:block">
        <div className="container-medical flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+97444444072" className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
              <Phone className="w-4 h-4" />
              <span>+974 4444 4072</span>
            </a>
            <span className="text-white/60">|</span>
            <span>{language === 'en' ? 'Sun - Thu: 9AM - 9PM' : 'الأحد - الخميس: 9ص - 9م'}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/alwehda.medical/" target="_blank" rel="noopener noreferrer" 
               className="hover:text-[#D4AF37] transition-colors" data-testid="instagram-link">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white'
        }`}
        data-testid="navbar"
      >
        <div className="container-medical">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0E7490] to-[#0EA5E9] flex items-center justify-center">
                <span className="text-white font-bold text-lg">AW</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-[#0F172A] text-lg leading-tight">
                  {language === 'en' ? 'Al Wehda' : 'الوحدة'}
                </h1>
                <p className="text-xs text-[#64748B]">
                  {language === 'en' ? 'Medical Center' : 'المركز الطبي'}
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-[#0E7490] ${
                    isActive(link.href) ? 'text-[#0E7490]' : 'text-[#0F172A]'
                  }`}
                  data-testid={`nav-${link.href.replace('/', '') || 'home'}`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="block h-0.5 bg-[#0E7490] mt-1 rounded-full" />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                className="flex items-center gap-2 hover:bg-[#0E7490]/10"
                data-testid="language-toggle"
              >
                <Globe className="w-4 h-4" />
                <span className="font-medium">{language === 'en' ? 'عربي' : 'EN'}</span>
              </Button>

              {/* Book Appointment Button */}
              <Link to="/book" className="hidden sm:block">
                <Button
                  className="bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full px-6 btn-shimmer"
                  data-testid="book-appointment-btn"
                >
                  <Calendar className="w-4 h-4 me-2" />
                  {t('nav.bookAppointment')}
                </Button>
              </Link>

              {/* Mobile Menu */}
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon" data-testid="mobile-menu-btn">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side={language === 'ar' ? 'left' : 'right'} className="w-80">
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0E7490] to-[#0EA5E9] flex items-center justify-center">
                          <span className="text-white font-bold">AW</span>
                        </div>
                        <span className="font-bold text-[#0F172A]">
                          {language === 'en' ? 'Al Wehda' : 'الوحدة'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          to={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                            isActive(link.href)
                              ? 'bg-[#0E7490]/10 text-[#0E7490]'
                              : 'text-[#0F172A] hover:bg-[#F1F5F9]'
                          }`}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>

                    <div className="mt-auto pt-6 border-t">
                      <Link to="/book" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full">
                          <Calendar className="w-4 h-4 me-2" />
                          {t('nav.bookAppointment')}
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        className="w-full mt-3 rounded-full"
                        onClick={toggleLanguage}
                      >
                        <Globe className="w-4 h-4 me-2" />
                        {language === 'en' ? 'العربية' : 'English'}
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
