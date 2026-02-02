import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer = () => {
  const { language, t } = useLanguage();

  const quickLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/services', label: t('nav.services') },
    { href: '/doctors', label: t('nav.doctors') },
    { href: '/locations', label: t('nav.locations') },
    { href: '/contact', label: t('nav.contact') },
  ];

  const services = [
    language === 'en' ? 'General Dentistry' : 'طب الأسنان العام',
    language === 'en' ? 'Cosmetic Dentistry' : 'تجميل الأسنان',
    language === 'en' ? 'Dental Implants' : 'زراعة الأسنان',
    language === 'en' ? 'Orthodontics' : 'تقويم الأسنان',
    language === 'en' ? 'Botox & Fillers' : 'البوتوكس والفيلر',
    language === 'en' ? 'OB/GYN Services' : 'خدمات النساء والتوليد',
  ];

  return (
    <footer className="bg-[#0F172A] text-white" data-testid="footer">
      {/* Main Footer */}
      <div className="container-medical py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0E7490] to-[#0EA5E9] flex items-center justify-center">
                <span className="text-white font-bold text-lg">AW</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">{language === 'en' ? 'Al Wehda' : 'الوحدة'}</h3>
                <p className="text-sm text-white/60">{language === 'en' ? 'Medical Center' : 'المركز الطبي'}</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {t('footer.description')}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/alwehda.medical/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0E7490] transition-colors"
                data-testid="footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0E7490] transition-colors"
                data-testid="footer-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0E7490] transition-colors"
                data-testid="footer-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-[#D4AF37]">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-[#0EA5E9] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-[#D4AF37]">{t('footer.services')}</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/services"
                    className="text-white/70 hover:text-[#0EA5E9] transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-[#D4AF37]">{t('footer.contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">{t('contact.address')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#0EA5E9] flex-shrink-0" />
                <a href="tel:+97444444072" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t('contact.mainPhone')}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#0EA5E9] flex-shrink-0" />
                <a href="mailto:info@al-wehda.com" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t('contact.mainEmail')}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">
                  {language === 'en' ? 'Sun - Thu: 9AM - 9PM' : 'الأحد - الخميس: 9ص - 9م'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-medical py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Al Wehda Medical Center. {t('footer.rights')}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
                {t('footer.privacy')}
              </a>
              <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
                {t('footer.terms')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
