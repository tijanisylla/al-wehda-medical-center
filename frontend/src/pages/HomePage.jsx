import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  Calendar, 
  ArrowRight, 
  ArrowLeft,
  Sparkles, 
  Shield, 
  Users, 
  Clock, 
  MapPin,
  Phone,
  Star,
  Heart,
  Stethoscope,
  Smile,
  Syringe,
  Baby,
  CheckCircle2
} from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function HomePage() {
  const { language, t } = useLanguage();
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const isRTL = language === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, doctorsRes] = await Promise.all([
          axios.get(`${API}/services`),
          axios.get(`${API}/doctors`)
        ]);
        setServices(servicesRes.data.services.slice(0, 6));
        setDoctors(doctorsRes.data.doctors.slice(0, 4));
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const getServiceIcon = (iconName) => {
    const icons = {
      tooth: Smile,
      sparkles: Sparkles,
      implant: Smile,
      alignLeft: Smile,
      baby: Baby,
      syringe: Syringe,
      zap: Sparkles,
      heart: Heart,
      stethoscope: Stethoscope,
    };
    const Icon = icons[iconName] || Stethoscope;
    return <Icon className="w-6 h-6" />;
  };

  const stats = [
    { value: '29+', label: language === 'en' ? 'Years Experience' : 'سنة خبرة', icon: Clock },
    { value: '80+', label: language === 'en' ? 'Expert Staff' : 'موظف خبير', icon: Users },
    { value: '5', label: language === 'en' ? 'Branches' : 'فروع', icon: MapPin },
    { value: '100K+', label: language === 'en' ? 'Happy Patients' : 'مريض سعيد', icon: Heart },
  ];

  const features = [
    {
      icon: Shield,
      title: language === 'en' ? 'Latest Technology' : 'أحدث التقنيات',
      description: language === 'en' 
        ? 'State-of-the-art equipment and modern treatment methods' 
        : 'أحدث المعدات وأساليب العلاج الحديثة',
    },
    {
      icon: Users,
      title: language === 'en' ? 'Expert Team' : 'فريق خبير',
      description: language === 'en' 
        ? 'Highly qualified doctors and specialists' 
        : 'أطباء ومتخصصون مؤهلون تأهيلاً عالياً',
    },
    {
      icon: Clock,
      title: language === 'en' ? 'Convenient Hours' : 'ساعات مريحة',
      description: language === 'en' 
        ? 'Extended working hours to fit your schedule' 
        : 'ساعات عمل ممتدة لتناسب جدولك',
    },
    {
      icon: Heart,
      title: language === 'en' ? 'Patient Care' : 'رعاية المرضى',
      description: language === 'en' 
        ? 'Compassionate care in a comfortable environment' 
        : 'رعاية رحيمة في بيئة مريحة',
    },
  ];

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center hero-pattern bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 end-20 w-72 h-72 bg-[#0E7490]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 start-20 w-96 h-96 bg-[#0EA5E9]/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container-medical relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                {language === 'en' ? 'Since 1996' : 'منذ 1996'}
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] leading-tight mb-6">
                {t('hero.title')}
              </h1>
              
              <p className="text-lg text-[#64748B] mb-8 max-w-lg">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/book">
                  <Button 
                    size="lg" 
                    className="bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full px-8 h-14 text-base btn-shimmer"
                    data-testid="hero-book-btn"
                  >
                    <Calendar className="w-5 h-5 me-2" />
                    {t('hero.cta')}
                  </Button>
                </Link>
                <Link to="/services">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="rounded-full px-8 h-14 text-base border-[#0E7490] text-[#0E7490] hover:bg-[#0E7490]/10"
                    data-testid="hero-services-btn"
                  >
                    {t('hero.explorServices')}
                    <ArrowIcon className="w-5 h-5 ms-2" />
                  </Button>
                </Link>
              </div>

              {/* Quick Contact */}
              <div className="mt-10 flex items-center gap-4">
                <a href="tel:+97444444072" className="flex items-center gap-3 text-[#64748B] hover:text-[#0E7490] transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[#0E7490]/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#0E7490]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#94A3B8]">{language === 'en' ? 'Call Us' : 'اتصل بنا'}</p>
                    <p className="font-semibold text-[#0F172A]">+974 4444 4072</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative animate-fade-in-up stagger-2 hidden lg:block">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=600&q=80"
                  alt="Doctor consultation"
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -start-6 bg-white rounded-xl shadow-xl p-4 animate-pulse-slow">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#10B981]/10 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0F172A]">100,000+</p>
                      <p className="text-sm text-[#64748B]">{language === 'en' ? 'Patients Treated' : 'مريض تم علاجه'}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -end-4 bg-white rounded-xl shadow-xl p-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                    <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                    <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                    <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                    <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                  </div>
                  <p className="text-sm text-[#64748B] mt-1">{language === 'en' ? '4.9 Rating' : '4.9 تقييم'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#0E7490]">
        <div className="container-medical">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-[#D4AF37]" />
                <p className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-spacing bg-white" data-testid="services-section">
        <div className="container-medical">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'What We Offer' : 'ما نقدمه'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
              {t('services.title')}
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={service.id} 
                className="group border-0 shadow-sm hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
                data-testid={`service-card-${service.id}`}
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0E7490]/10 to-[#0EA5E9]/10 flex items-center justify-center mb-4 text-[#0E7490] group-hover:scale-110 transition-transform">
                    {getServiceIcon(service.icon)}
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-2">
                    {language === 'en' ? service.name_en : service.name_ar}
                  </h3>
                  <p className="text-[#64748B] text-sm leading-relaxed mb-4">
                    {language === 'en' ? service.description_en : service.description_ar}
                  </p>
                  <Link 
                    to="/services" 
                    className="inline-flex items-center text-[#0E7490] text-sm font-medium hover:gap-3 transition-all"
                  >
                    {t('services.learnMore')}
                    <ArrowIcon className="w-4 h-4 ms-2" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services">
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-8 border-[#0E7490] text-[#0E7490] hover:bg-[#0E7490]/10"
                data-testid="view-all-services-btn"
              >
                {t('services.viewAll')}
                <ArrowIcon className="w-5 h-5 ms-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-spacing bg-[#F8FAFC]">
        <div className="container-medical">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
                {language === 'en' ? 'Why Choose Us' : 'لماذا تختارنا'}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-6">
                {language === 'en' ? 'Your Health Is Our Priority' : 'صحتك أولويتنا'}
              </h2>
              <p className="text-[#64748B] mb-8">
                {language === 'en' 
                  ? 'With over 29 years of experience, Al Wehda Medical Center has been providing exceptional healthcare services to the people of Qatar. Our commitment to excellence and patient care sets us apart.'
                  : 'مع أكثر من 29 عاماً من الخبرة، يقدم مركز الوحدة الطبي خدمات رعاية صحية استثنائية لسكان قطر. التزامنا بالتميز ورعاية المرضى يميزنا.'}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-[#0E7490]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0F172A] mb-1">{feature.title}</h4>
                      <p className="text-sm text-[#64748B]">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1681939283065-011297ba26eb?w=600&q=80"
                alt="Dental care"
                className="rounded-2xl shadow-xl w-full object-cover aspect-square"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#0F172A]/50 to-transparent" />
              <div className="absolute bottom-6 start-6 end-6 bg-white/95 backdrop-blur rounded-xl p-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F172A] text-lg">
                      {language === 'en' ? 'Premium Care' : 'رعاية متميزة'}
                    </p>
                    <p className="text-sm text-[#64748B]">
                      {language === 'en' ? 'World-class dental & medical services' : 'خدمات طب أسنان وطبية عالمية'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="section-spacing bg-white" data-testid="doctors-section">
        <div className="container-medical">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'Our Team' : 'فريقنا'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
              {t('doctors.title')}
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              {t('doctors.subtitle')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor) => (
              <Card 
                key={doctor.id} 
                className="group border-0 shadow-sm hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
                data-testid={`doctor-card-${doctor.id}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={language === 'en' ? doctor.name_en : doctor.name_ar}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 start-0 end-0 p-4 text-white">
                    <h3 className="font-semibold text-lg">
                      {language === 'en' ? doctor.name_en : doctor.name_ar}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {language === 'en' ? doctor.specialty_en : doctor.specialty_ar}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-[#D4AF37]">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{doctor.experience_years} {t('doctors.experience')}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/doctors">
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-8 border-[#0E7490] text-[#0E7490] hover:bg-[#0E7490]/10"
                data-testid="view-all-doctors-btn"
              >
                {language === 'en' ? 'Meet All Doctors' : 'تعرف على جميع الأطباء'}
                <ArrowIcon className="w-5 h-5 ms-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0E7490] relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-10" />
        <div className="container-medical relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {language === 'en' ? 'Ready to Book Your Appointment?' : 'هل أنت مستعد لحجز موعدك؟'}
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Schedule your visit today and experience the best in dental and medical care.'
              : 'حدد موعد زيارتك اليوم واستمتع بأفضل رعاية طب الأسنان والطب.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/book">
              <Button 
                size="lg" 
                className="bg-white text-[#0E7490] hover:bg-white/90 rounded-full px-8 h-14 text-base"
                data-testid="cta-book-btn"
              >
                <Calendar className="w-5 h-5 me-2" />
                {t('hero.cta')}
              </Button>
            </Link>
            <a href="tel:+97444444072">
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-8 h-14 text-base border-white text-white hover:bg-white/10"
              >
                <Phone className="w-5 h-5 me-2" />
                {language === 'en' ? 'Call Us Now' : 'اتصل بنا الآن'}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
