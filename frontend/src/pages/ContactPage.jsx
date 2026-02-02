import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { 
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ContactPage() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await axios.post(`${API}/contact`, {
        ...formData,
        language
      });
      setIsSuccess(true);
      toast.success(t('contact.success'));
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error(language === 'en' ? 'Failed to send message. Please try again.' : 'فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: language === 'en' ? 'Address' : 'العنوان',
      content: t('contact.address'),
      link: 'https://www.google.com/maps/search/?api=1&query=Al+Wehda+Medical+Center+Doha+Qatar'
    },
    {
      icon: Phone,
      title: language === 'en' ? 'Phone' : 'الهاتف',
      content: t('contact.mainPhone'),
      link: 'tel:+97444444072'
    },
    {
      icon: Mail,
      title: language === 'en' ? 'Email' : 'البريد الإلكتروني',
      content: t('contact.mainEmail'),
      link: 'mailto:info@al-wehda.com'
    },
    {
      icon: Clock,
      title: language === 'en' ? 'Working Hours' : 'ساعات العمل',
      content: language === 'en' ? 'Sun - Thu: 9AM - 9PM' : 'الأحد - الخميس: 9ص - 9م',
      link: null
    }
  ];

  return (
    <div className="min-h-screen" data-testid="contact-page">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] hero-pattern">
        <div className="container-medical">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'Get in Touch' : 'تواصل معنا'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-lg text-[#64748B]">
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-spacing bg-white">
        <div className="container-medical">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
                {t('contact.info')}
              </h2>
              
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-all">
                  <CardContent className="p-4">
                    {info.link ? (
                      <a 
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-start gap-4 group"
                      >
                        <div className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0E7490]/20 transition-colors">
                          <info.icon className="w-6 h-6 text-[#0E7490]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0F172A] mb-1">{info.title}</h4>
                          <p className="text-[#64748B] text-sm group-hover:text-[#0E7490] transition-colors">
                            {info.content}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-[#0E7490]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0F172A] mb-1">{info.title}</h4>
                          <p className="text-[#64748B] text-sm">{info.content}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}

              {/* Social Links */}
              <div className="pt-6">
                <h4 className="font-semibold text-[#0F172A] mb-4">{t('contact.followUs')}</h4>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/alwehda.medical/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center hover:bg-[#0E7490] hover:text-white text-[#0E7490] transition-all"
                    data-testid="contact-instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center hover:bg-[#0E7490] hover:text-white text-[#0E7490] transition-all"
                    data-testid="contact-facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center hover:bg-[#0E7490] hover:text-white text-[#0E7490] transition-all"
                    data-testid="contact-twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  {isSuccess ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-[#10B981]" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#0F172A] mb-2">
                        {t('contact.success')}
                      </h3>
                      <p className="text-[#64748B] mb-6">
                        {t('contact.successMessage')}
                      </p>
                      <Button 
                        onClick={() => setIsSuccess(false)}
                        variant="outline"
                        className="rounded-full"
                      >
                        {language === 'en' ? 'Send Another Message' : 'إرسال رسالة أخرى'}
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">{t('contact.name')} *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                            data-testid="contact-name-input"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">{t('contact.email')} *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                            data-testid="contact-email-input"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone">{t('contact.phone')}</Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="rounded-lg"
                            data-testid="contact-phone-input"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">{t('contact.subject')} *</Label>
                          <Input
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                            data-testid="contact-subject-input"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">{t('contact.message')} *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="rounded-lg resize-none"
                          data-testid="contact-message-input"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full h-12"
                        data-testid="contact-submit-btn"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            {language === 'en' ? 'Sending...' : 'جاري الإرسال...'}
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send className="w-4 h-4" />
                            {t('contact.send')}
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115456.27248584772!2d51.42647449999999!3d25.2854473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffdce87f%3A0x1cfa88cf812b4032!2sDoha%2C%20Qatar!5e0!3m2!1sen!2s!4v1650000000000"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Al Wehda Medical Center Location"
        />
      </section>
    </div>
  );
}
