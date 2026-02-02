import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  Calendar,
  Clock,
  Users,
  MapPin,
  Heart,
  Target,
  Eye,
  Award,
  CheckCircle2,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

export default function AboutPage() {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const stats = [
    { value: '1996', label: t('about.founded'), icon: Calendar },
    { value: '80+', label: t('about.employees'), icon: Users },
    { value: '5', label: t('about.branches'), icon: MapPin },
    { value: '100K+', label: t('about.patients'), icon: Heart },
  ];

  const values = [
    {
      icon: Award,
      title: language === 'en' ? 'Excellence' : 'التميز',
      description: language === 'en' 
        ? 'We strive for excellence in every aspect of patient care and service delivery.'
        : 'نسعى للتميز في كل جانب من جوانب رعاية المرضى وتقديم الخدمات.',
    },
    {
      icon: Heart,
      title: language === 'en' ? 'Compassion' : 'الرحمة',
      description: language === 'en' 
        ? 'We treat every patient with kindness, empathy, and genuine care.'
        : 'نعامل كل مريض بلطف وتعاطف ورعاية حقيقية.',
    },
    {
      icon: Target,
      title: language === 'en' ? 'Innovation' : 'الابتكار',
      description: language === 'en' 
        ? 'We embrace the latest medical technologies and treatment methods.'
        : 'نتبنى أحدث التقنيات الطبية وأساليب العلاج.',
    },
    {
      icon: CheckCircle2,
      title: language === 'en' ? 'Integrity' : 'النزاهة',
      description: language === 'en' 
        ? 'We maintain the highest standards of ethical practice and transparency.'
        : 'نحافظ على أعلى معايير الممارسة الأخلاقية والشفافية.',
    },
  ];

  const milestones = [
    {
      year: '1996',
      title: language === 'en' ? 'Foundation' : 'التأسيس',
      description: language === 'en' 
        ? 'Started as a single dental clinic in Doha'
        : 'بدأنا كعيادة أسنان واحدة في الدوحة',
    },
    {
      year: '2005',
      title: language === 'en' ? 'Expansion' : 'التوسع',
      description: language === 'en' 
        ? 'Opened second branch and added medical services'
        : 'افتتحنا الفرع الثاني وأضفنا الخدمات الطبية',
    },
    {
      year: '2012',
      title: language === 'en' ? 'Cosmetic Services' : 'خدمات التجميل',
      description: language === 'en' 
        ? 'Introduced cosmetic dentistry and aesthetic treatments'
        : 'قدمنا تجميل الأسنان والعلاجات الجمالية',
    },
    {
      year: '2020',
      title: language === 'en' ? 'Digital Transformation' : 'التحول الرقمي',
      description: language === 'en' 
        ? 'Implemented advanced digital dentistry solutions'
        : 'طبقنا حلول طب الأسنان الرقمي المتقدمة',
    },
    {
      year: '2024',
      title: language === 'en' ? '5 Branches' : '5 فروع',
      description: language === 'en' 
        ? 'Serving patients across 5 locations in Qatar'
        : 'نخدم المرضى في 5 مواقع في قطر',
    },
  ];

  return (
    <div className="min-h-screen" data-testid="about-page">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] hero-pattern">
        <div className="container-medical">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'About Us' : 'من نحن'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
              {t('about.title')}
            </h1>
            <p className="text-lg text-[#64748B]">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-8 bg-[#0E7490]">
        <div className="container-medical">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-[#D4AF37]" />
                <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-spacing bg-white">
        <div className="container-medical">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=600&q=80"
                alt="Medical team"
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -end-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F172A]">29+</p>
                    <p className="text-sm text-[#64748B]">{t('about.experience')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#0F172A] mb-6">
                {language === 'en' ? 'Our Story' : 'قصتنا'}
              </h2>
              <p className="text-[#64748B] leading-relaxed mb-6">
                {t('about.description')}
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-[#0E7490]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A] mb-1">{t('about.mission')}</h4>
                    <p className="text-sm text-[#64748B]">{t('about.missionText')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                    <Eye className="w-5 h-5 text-[#0E7490]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A] mb-1">{t('about.vision')}</h4>
                    <p className="text-sm text-[#64748B]">{t('about.visionText')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-spacing bg-[#F8FAFC]">
        <div className="container-medical">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {t('about.values')}
            </span>
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">
              {language === 'en' ? 'What We Stand For' : 'ما ندافع عنه'}
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              {t('about.valuesText')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-sm hover:shadow-lg transition-all card-hover">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0E7490]/10 to-[#0EA5E9]/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-[#0E7490]" />
                  </div>
                  <h3 className="font-semibold text-[#0F172A] mb-2">{value.title}</h3>
                  <p className="text-sm text-[#64748B]">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-spacing bg-white">
        <div className="container-medical">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'Our Journey' : 'رحلتنا'}
            </span>
            <h2 className="text-3xl font-bold text-[#0F172A]">
              {language === 'en' ? 'Milestones' : 'المحطات الرئيسية'}
            </h2>
          </div>

          <div className="relative">
            <div className="absolute start-1/2 transform -translate-x-1/2 h-full w-0.5 bg-[#0E7490]/20 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-end' : 'md:text-start'}`}>
                    <Card className="inline-block border-0 shadow-sm hover:shadow-lg transition-all">
                      <CardContent className="p-6">
                        <span className="inline-block px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-bold mb-2">
                          {milestone.year}
                        </span>
                        <h3 className="font-semibold text-[#0F172A] mb-1">{milestone.title}</h3>
                        <p className="text-sm text-[#64748B]">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-[#0E7490] border-4 border-[#0E7490]/20 hidden md:block flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0E7490]">
        <div className="container-medical text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Experience Our Care' : 'جرب رعايتنا'}
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Join thousands of satisfied patients who trust Al Wehda Medical Center for their healthcare needs.'
              : 'انضم إلى آلاف المرضى الراضين الذين يثقون بمركز الوحدة الطبي لاحتياجاتهم الصحية.'}
          </p>
          <Link to="/book">
            <Button 
              size="lg" 
              className="bg-white text-[#0E7490] hover:bg-white/90 rounded-full px-8"
              data-testid="about-cta-btn"
            >
              <Calendar className="w-5 h-5 me-2" />
              {t('hero.cta')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
