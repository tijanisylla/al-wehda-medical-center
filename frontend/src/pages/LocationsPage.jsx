import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Calendar,
  Clock,
  MapPin,
  Phone,
  Navigation
} from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function LocationsPage() {
  const { language, t } = useLanguage();
  const [branches, setBranches] = useState([]);
  const [activeTab, setActiveTab] = useState('');

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await axios.get(`${API}/branches`);
        setBranches(response.data.branches);
        if (response.data.branches.length > 0) {
          setActiveTab(response.data.branches[0].id);
        }
      } catch (error) {
        console.error('Error fetching branches:', error);
      }
    };
    fetchBranches();
  }, []);

  const getGoogleMapsUrl = (branch) => {
    return `https://www.google.com/maps/search/?api=1&query=${branch.coordinates.lat},${branch.coordinates.lng}`;
  };

  return (
    <div className="min-h-screen" data-testid="locations-page">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] hero-pattern">
        <div className="container-medical">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'Find Us' : 'موقعنا'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
              {t('locations.title')}
            </h1>
            <p className="text-lg text-[#64748B]">
              {t('locations.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section-spacing bg-white">
        <div className="container-medical">
          {/* Branch Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto p-0 mb-8">
              {branches.map((branch) => (
                <TabsTrigger
                  key={branch.id}
                  value={branch.id}
                  className="px-6 py-3 rounded-full data-[state=active]:bg-[#0E7490] data-[state=active]:text-white border border-[#0E7490]/20 data-[state=active]:border-[#0E7490] text-sm"
                  data-testid={`location-tab-${branch.id}`}
                >
                  {language === 'en' ? branch.name_en.split(' ')[0] : branch.name_ar.split(' ')[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {branches.map((branch) => (
              <TabsContent key={branch.id} value={branch.id} className="mt-0">
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Map */}
                  <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
                    <iframe
                      src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.0!2d${branch.coordinates.lng}!3d${branch.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM!5e0!3m2!1sen!2sqt!4v0`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={language === 'en' ? branch.name_en : branch.name_ar}
                      className="absolute inset-0"
                    />
                    <div className="absolute inset-0 bg-[#0E7490]/10 pointer-events-none" />
                  </div>

                  {/* Branch Info */}
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-8">
                      <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
                        {language === 'en' ? branch.name_en : branch.name_ar}
                      </h2>

                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-6 h-6 text-[#0E7490]" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-[#0F172A] mb-1">
                              {language === 'en' ? 'Address' : 'العنوان'}
                            </h4>
                            <p className="text-[#64748B]">
                              {language === 'en' ? branch.address_en : branch.address_ar}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                            <Clock className="w-6 h-6 text-[#0E7490]" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-[#0F172A] mb-1">
                              {t('locations.hours')}
                            </h4>
                            <p className="text-[#64748B] whitespace-pre-line">
                              {language === 'en' ? branch.hours_en : branch.hours_ar}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                            <Phone className="w-6 h-6 text-[#0E7490]" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-[#0F172A] mb-1">
                              {language === 'en' ? 'Phone' : 'الهاتف'}
                            </h4>
                            <a 
                              href={`tel:${branch.phone}`}
                              className="text-[#0E7490] hover:underline font-medium"
                            >
                              {branch.phone}
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 mt-8">
                        <a 
                          href={getGoogleMapsUrl(branch)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-w-[140px]"
                        >
                          <Button 
                            variant="outline" 
                            className="w-full rounded-full border-[#0E7490] text-[#0E7490] hover:bg-[#0E7490]/10"
                            data-testid={`directions-${branch.id}`}
                          >
                            <Navigation className="w-4 h-4 me-2" />
                            {t('locations.getDirections')}
                          </Button>
                        </a>
                        <a 
                          href={`tel:${branch.phone}`}
                          className="flex-1 min-w-[140px]"
                        >
                          <Button 
                            className="w-full bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full"
                            data-testid={`call-${branch.id}`}
                          >
                            <Phone className="w-4 h-4 me-2" />
                            {t('locations.call')}
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* All Branches Overview */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-8 text-center">
              {language === 'en' ? 'All Branches' : 'جميع الفروع'}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {branches.map((branch) => (
                <Card 
                  key={branch.id} 
                  className="border-0 shadow-sm hover:shadow-lg transition-all card-hover cursor-pointer"
                  onClick={() => setActiveTab(branch.id)}
                  data-testid={`branch-card-${branch.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#0E7490]/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-[#0E7490]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#0F172A] mb-1">
                          {language === 'en' ? branch.name_en : branch.name_ar}
                        </h3>
                        <p className="text-sm text-[#64748B] mb-2">
                          {language === 'en' ? branch.address_en : branch.address_ar}
                        </p>
                        <a 
                          href={`tel:${branch.phone}`}
                          className="text-sm text-[#0E7490] hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {branch.phone}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0E7490]">
        <div className="container-medical text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Visit Us Today' : 'زرنا اليوم'}
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Find the branch nearest to you and book your appointment.'
              : 'اعثر على الفرع الأقرب إليك واحجز موعدك.'}
          </p>
          <Link to="/book">
            <Button 
              size="lg" 
              className="bg-white text-[#0E7490] hover:bg-white/90 rounded-full px-8"
              data-testid="locations-cta-btn"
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
