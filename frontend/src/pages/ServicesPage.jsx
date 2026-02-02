import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Calendar,
  Smile,
  Sparkles,
  Heart,
  Stethoscope,
  Baby,
  Syringe,
  ArrowRight,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ServicesPage() {
  const { language, t } = useLanguage();
  const [services, setServices] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const isRTL = language === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(`${API}/services`);
        setServices(response.data.services);
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };
    fetchServices();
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
    return <Icon className="w-8 h-8" />;
  };

  const categories = [
    { id: 'all', label: language === 'en' ? 'All Services' : 'جميع الخدمات' },
    { id: 'dental', label: t('services.dental') },
    { id: 'cosmetic', label: t('services.cosmetic') },
    { id: 'medical', label: t('services.medical') },
  ];

  const filteredServices = activeTab === 'all' 
    ? services 
    : services.filter(s => s.category === activeTab);

  const serviceDetails = {
    'dental-general': {
      features_en: ['Regular Check-ups', 'Professional Cleaning', 'Fillings & Restorations', 'Root Canal Treatment', 'Tooth Extractions'],
      features_ar: ['الفحوصات المنتظمة', 'التنظيف المهني', 'الحشوات والترميمات', 'علاج قناة الجذر', 'خلع الأسنان'],
    },
    'dental-cosmetic': {
      features_en: ['Teeth Whitening', 'Porcelain Veneers', 'Smile Makeovers', 'Tooth Bonding', 'Gum Contouring'],
      features_ar: ['تبييض الأسنان', 'القشور الخزفية', 'تجميل الابتسامة', 'ربط الأسنان', 'تحديد اللثة'],
    },
    'dental-implants': {
      features_en: ['Single Tooth Implants', 'Multiple Implants', 'All-on-4 Solutions', 'Bone Grafting', 'Implant Crowns'],
      features_ar: ['زراعة سن واحد', 'زراعات متعددة', 'حلول All-on-4', 'ترقيع العظام', 'تيجان الزراعة'],
    },
    'dental-orthodontics': {
      features_en: ['Traditional Braces', 'Invisalign Clear Aligners', 'Retainers', 'Child Orthodontics', 'Adult Orthodontics'],
      features_ar: ['التقويم التقليدي', 'مقومات إنفزلاين الشفافة', 'المثبتات', 'تقويم الأطفال', 'تقويم البالغين'],
    },
    'dental-pediatric': {
      features_en: ['Child-Friendly Environment', 'Preventive Care', 'Fluoride Treatments', 'Sealants', 'Pediatric Crowns'],
      features_ar: ['بيئة صديقة للأطفال', 'الرعاية الوقائية', 'علاجات الفلورايد', 'مواد السد', 'تيجان الأطفال'],
    },
    'cosmetic-botox': {
      features_en: ['Wrinkle Reduction', 'Facial Rejuvenation', 'Lip Enhancement', 'Jawline Contouring', 'Non-Surgical Facelift'],
      features_ar: ['تقليل التجاعيد', 'تجديد الوجه', 'تكبير الشفاه', 'تحديد خط الفك', 'شد الوجه غير الجراحي'],
    },
    'cosmetic-laser': {
      features_en: ['Laser Hair Removal', 'Skin Resurfacing', 'Pigmentation Treatment', 'Acne Scar Treatment', 'Skin Tightening'],
      features_ar: ['إزالة الشعر بالليزر', 'تجديد سطح البشرة', 'علاج التصبغات', 'علاج ندبات حب الشباب', 'شد البشرة'],
    },
    'medical-obgyn': {
      features_en: ['Prenatal Care', '3D/4D Ultrasound', 'High-Risk Pregnancy', 'Gynecological Exams', 'Family Planning'],
      features_ar: ['رعاية ما قبل الولادة', 'الموجات فوق الصوتية ثلاثية/رباعية الأبعاد', 'الحمل عالي الخطورة', 'الفحوصات النسائية', 'تنظيم الأسرة'],
    },
    'medical-general': {
      features_en: ['Health Check-ups', 'Chronic Disease Management', 'Vaccinations', 'Minor Procedures', 'Health Consultations'],
      features_ar: ['الفحوصات الصحية', 'إدارة الأمراض المزمنة', 'التطعيمات', 'الإجراءات البسيطة', 'الاستشارات الصحية'],
    },
  };

  return (
    <div className="min-h-screen" data-testid="services-page">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] hero-pattern">
        <div className="container-medical">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'Our Services' : 'خدماتنا'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
              {t('services.title')}
            </h1>
            <p className="text-lg text-[#64748B]">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-spacing bg-white">
        <div className="container-medical">
          {/* Category Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
            <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto p-0">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="px-6 py-3 rounded-full data-[state=active]:bg-[#0E7490] data-[state=active]:text-white border border-[#0E7490]/20 data-[state=active]:border-[#0E7490]"
                  data-testid={`tab-${category.id}`}
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <Card 
                key={service.id} 
                className="group border-0 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                data-testid={`service-detail-${service.id}`}
              >
                <CardContent className="p-0">
                  <div className="p-6 bg-gradient-to-br from-[#0E7490]/5 to-[#0EA5E9]/5">
                    <div className="w-16 h-16 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 text-[#0E7490] group-hover:scale-110 transition-transform">
                      {getServiceIcon(service.icon)}
                    </div>
                    <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                      {language === 'en' ? service.name_en : service.name_ar}
                    </h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      {language === 'en' ? service.description_en : service.description_ar}
                    </p>
                  </div>
                  
                  <div className="p-6 border-t border-[#E2E8F0]">
                    <h4 className="text-sm font-semibold text-[#0F172A] mb-3">
                      {language === 'en' ? 'What we offer:' : 'ما نقدمه:'}
                    </h4>
                    <ul className="space-y-2">
                      {(serviceDetails[service.id]?.[language === 'en' ? 'features_en' : 'features_ar'] || []).slice(0, 4).map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-[#64748B]">
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Link to="/book" className="block mt-6">
                      <Button 
                        className="w-full bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full"
                        data-testid={`book-service-${service.id}`}
                      >
                        <Calendar className="w-4 h-4 me-2" />
                        {t('nav.bookAppointment')}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0E7490]">
        <div className="container-medical text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Not Sure Which Service You Need?' : 'غير متأكد من الخدمة التي تحتاجها؟'}
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Book a consultation with our experts who will guide you to the right treatment.'
              : 'احجز استشارة مع خبرائنا الذين سيوجهونك إلى العلاج المناسب.'}
          </p>
          <Link to="/book">
            <Button 
              size="lg" 
              className="bg-white text-[#0E7490] hover:bg-white/90 rounded-full px-8"
              data-testid="services-cta-btn"
            >
              <Calendar className="w-5 h-5 me-2" />
              {language === 'en' ? 'Book Consultation' : 'احجز استشارة'}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
