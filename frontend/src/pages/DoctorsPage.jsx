import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  Calendar,
  Clock,
  MapPin,
  Award,
  Star
} from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function DoctorsPage() {
  const { language, t } = useLanguage();
  const [doctors, setDoctors] = useState([]);
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [doctorsRes, branchesRes] = await Promise.all([
          axios.get(`${API}/doctors`),
          axios.get(`${API}/branches`)
        ]);
        setDoctors(doctorsRes.data.doctors);
        setBranches(branchesRes.data.branches);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const getBranchName = (branchId) => {
    const branch = branches.find(b => b.id === branchId);
    return branch ? (language === 'en' ? branch.name_en : branch.name_ar) : '';
  };

  return (
    <div className="min-h-screen" data-testid="doctors-page">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] hero-pattern">
        <div className="container-medical">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'Our Team' : 'فريقنا'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
              {t('doctors.title')}
            </h1>
            <p className="text-lg text-[#64748B]">
              {t('doctors.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="section-spacing bg-white">
        <div className="container-medical">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <Card 
                key={doctor.id} 
                className="group border-0 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                data-testid={`doctor-profile-${doctor.id}`}
              >
                <CardContent className="p-0">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={doctor.image}
                      alt={language === 'en' ? doctor.name_en : doctor.name_ar}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/30 to-transparent" />
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 end-4 bg-white/95 backdrop-blur rounded-full px-3 py-1.5 flex items-center gap-1">
                      <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                      <span className="text-sm font-semibold text-[#0F172A]">4.9</span>
                    </div>

                    {/* Doctor Info */}
                    <div className="absolute bottom-0 start-0 end-0 p-6 text-white">
                      <h3 className="text-xl font-semibold mb-1">
                        {language === 'en' ? doctor.name_en : doctor.name_ar}
                      </h3>
                      <p className="text-[#0EA5E9] font-medium mb-3">
                        {language === 'en' ? doctor.specialty_en : doctor.specialty_ar}
                      </p>
                      
                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="flex items-center gap-1.5 text-white/80">
                          <Clock className="w-4 h-4" />
                          <span>{doctor.experience_years} {t('doctors.experience')}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-white/80">
                          <MapPin className="w-4 h-4" />
                          <span>{getBranchName(doctor.branch_id)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white">
                    <Link to={`/book?doctor=${doctor.id}`}>
                      <Button 
                        className="w-full bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full"
                        data-testid={`book-doctor-${doctor.id}`}
                      >
                        <Calendar className="w-4 h-4 me-2" />
                        {t('doctors.bookWith')} {language === 'en' ? doctor.name_en.split(' ')[0] : doctor.name_ar.split(' ')[0]}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Doctors */}
      <section className="section-spacing bg-[#F8FAFC]">
        <div className="container-medical">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">
              {language === 'en' ? 'Why Choose Our Doctors?' : 'لماذا تختار أطباءنا؟'}
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-[#0E7490]/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-[#0E7490]" />
                </div>
                <h3 className="font-semibold text-[#0F172A] mb-2">
                  {language === 'en' ? 'Board Certified' : 'معتمدون'}
                </h3>
                <p className="text-sm text-[#64748B]">
                  {language === 'en' 
                    ? 'All our doctors are board-certified with international credentials.'
                    : 'جميع أطبائنا معتمدون مع شهادات دولية.'}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-[#0E7490]/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-[#0E7490]" />
                </div>
                <h3 className="font-semibold text-[#0F172A] mb-2">
                  {language === 'en' ? 'Experienced' : 'ذوو خبرة'}
                </h3>
                <p className="text-sm text-[#64748B]">
                  {language === 'en' 
                    ? 'Average of 12+ years of experience in their specialties.'
                    : 'متوسط ​​12+ سنة من الخبرة في تخصصاتهم.'}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-[#0E7490]/10 flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-[#0E7490]" />
                </div>
                <h3 className="font-semibold text-[#0F172A] mb-2">
                  {language === 'en' ? 'Patient Focused' : 'التركيز على المريض'}
                </h3>
                <p className="text-sm text-[#64748B]">
                  {language === 'en' 
                    ? 'Committed to providing personalized care for every patient.'
                    : 'ملتزمون بتقديم رعاية شخصية لكل مريض.'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0E7490]">
        <div className="container-medical text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Ready to Meet Our Experts?' : 'هل أنت مستعد للقاء خبرائنا؟'}
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Schedule your appointment today and experience world-class healthcare.'
              : 'حدد موعدك اليوم واستمتع برعاية صحية عالمية.'}
          </p>
          <Link to="/book">
            <Button 
              size="lg" 
              className="bg-white text-[#0E7490] hover:bg-white/90 rounded-full px-8"
              data-testid="doctors-cta-btn"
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
