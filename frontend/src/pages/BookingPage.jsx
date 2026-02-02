import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Calendar } from '../components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  MapPin,
  Stethoscope,
  User,
  CalendarDays,
  Clock,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Phone,
  Mail
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { format } from 'date-fns';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function BookingPage() {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  const [step, setStep] = useState(1);
  const [branches, setBranches] = useState([]);
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    branch_id: '',
    service_id: '',
    doctor_id: '',
    appointment_date: null,
    appointment_time: '',
    patient_name: '',
    patient_email: '',
    patient_phone: '',
    notes: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [branchesRes, servicesRes] = await Promise.all([
          axios.get(`${API}/branches`),
          axios.get(`${API}/services`)
        ]);
        setBranches(branchesRes.data.branches);
        setServices(servicesRes.data.services);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (formData.branch_id) {
      const fetchDoctors = async () => {
        try {
          const response = await axios.get(`${API}/doctors/branch/${formData.branch_id}`);
          setDoctors(response.data.doctors);
        } catch (error) {
          console.error('Error fetching doctors:', error);
        }
      };
      fetchDoctors();
    }
  }, [formData.branch_id]);

  useEffect(() => {
    if (formData.appointment_date && formData.branch_id) {
      const fetchSlots = async () => {
        try {
          const dateStr = format(formData.appointment_date, 'yyyy-MM-dd');
          const response = await axios.get(`${API}/timeslots?date=${dateStr}&branch_id=${formData.branch_id}`);
          setAvailableSlots(response.data.available_slots);
        } catch (error) {
          console.error('Error fetching time slots:', error);
        }
      };
      fetchSlots();
    }
  }, [formData.appointment_date, formData.branch_id]);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      await axios.post(`${API}/appointments`, {
        ...formData,
        appointment_date: format(formData.appointment_date, 'yyyy-MM-dd'),
        language
      });
      setIsSuccess(true);
      toast.success(t('booking.success'));
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error(language === 'en' ? 'Failed to book appointment. Please try again.' : 'فشل في حجز الموعد. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, label: t('booking.step1'), icon: MapPin },
    { num: 2, label: t('booking.step2'), icon: Stethoscope },
    { num: 3, label: t('booking.step3'), icon: User },
    { num: 4, label: t('booking.step4'), icon: CalendarDays },
    { num: 5, label: t('booking.step5'), icon: FileText },
  ];

  const canProceed = () => {
    switch (step) {
      case 1: return formData.branch_id !== '';
      case 2: return formData.service_id !== '';
      case 3: return true; // Doctor is optional
      case 4: return formData.appointment_date && formData.appointment_time !== '';
      case 5: return formData.patient_name !== '' && formData.patient_email !== '' && formData.patient_phone !== '';
      default: return false;
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] flex items-center justify-center p-4">
        <Card className="max-w-lg w-full border-0 shadow-xl">
          <CardContent className="p-12 text-center">
            <div className="w-24 h-24 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-[#10B981]" />
            </div>
            <h2 className="text-2xl font-bold text-[#0F172A] mb-3">
              {t('booking.success')}
            </h2>
            <p className="text-[#64748B] mb-8">
              {t('booking.successMessage')}
            </p>
            <div className="bg-[#F8FAFC] rounded-xl p-6 mb-8 text-start">
              <h4 className="font-semibold text-[#0F172A] mb-4">
                {language === 'en' ? 'Appointment Details:' : 'تفاصيل الموعد:'}
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{language === 'en' ? 'Date:' : 'التاريخ:'}</span>
                  <span className="font-medium text-[#0F172A]">
                    {formData.appointment_date && format(formData.appointment_date, 'PPP')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{language === 'en' ? 'Time:' : 'الوقت:'}</span>
                  <span className="font-medium text-[#0F172A]">{formData.appointment_time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{language === 'en' ? 'Branch:' : 'الفرع:'}</span>
                  <span className="font-medium text-[#0F172A]">
                    {branches.find(b => b.id === formData.branch_id)?.[language === 'en' ? 'name_en' : 'name_ar']}
                  </span>
                </div>
              </div>
            </div>
            <Button
              onClick={() => {
                setIsSuccess(false);
                setStep(1);
                setFormData({
                  branch_id: '',
                  service_id: '',
                  doctor_id: '',
                  appointment_date: null,
                  appointment_time: '',
                  patient_name: '',
                  patient_email: '',
                  patient_phone: '',
                  notes: ''
                });
              }}
              className="w-full bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full"
              data-testid="book-another-btn"
            >
              {language === 'en' ? 'Book Another Appointment' : 'حجز موعد آخر'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0]" data-testid="booking-page">
      {/* Hero */}
      <section className="py-12 bg-[#0E7490]">
        <div className="container-medical text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {t('booking.title')}
          </h1>
          <p className="text-white/80">{t('booking.subtitle')}</p>
        </div>
      </section>

      {/* Progress Steps */}
      <div className="container-medical py-8">
        <div className="flex justify-between items-center max-w-3xl mx-auto">
          {steps.map((s, index) => (
            <React.Fragment key={s.num}>
              <div 
                className={`flex flex-col items-center ${step >= s.num ? 'text-[#0E7490]' : 'text-[#94A3B8]'}`}
                data-testid={`step-indicator-${s.num}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                  step >= s.num ? 'bg-[#0E7490] text-white' : 'bg-[#E2E8F0] text-[#94A3B8]'
                } ${step === s.num ? 'ring-4 ring-[#0E7490]/20' : ''}`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium hidden sm:block">{s.label}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${step > s.num ? 'bg-[#0E7490]' : 'bg-[#E2E8F0]'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="container-medical pb-12">
        <Card className="max-w-3xl mx-auto border-0 shadow-xl">
          <CardContent className="p-8">
            {/* Step 1: Select Branch */}
            {step === 1 && (
              <div className="space-y-6" data-testid="step-1-content">
                <h2 className="text-xl font-semibold text-[#0F172A]">{t('booking.step1')}</h2>
                <div className="grid gap-4">
                  {branches.map((branch) => (
                    <Card 
                      key={branch.id}
                      className={`cursor-pointer transition-all ${
                        formData.branch_id === branch.id 
                          ? 'border-[#0E7490] ring-2 ring-[#0E7490]/20' 
                          : 'border-[#E2E8F0] hover:border-[#0E7490]/50'
                      }`}
                      onClick={() => setFormData(prev => ({ ...prev, branch_id: branch.id }))}
                      data-testid={`branch-option-${branch.id}`}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          formData.branch_id === branch.id ? 'bg-[#0E7490] text-white' : 'bg-[#0E7490]/10 text-[#0E7490]'
                        }`}>
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#0F172A]">
                            {language === 'en' ? branch.name_en : branch.name_ar}
                          </h3>
                          <p className="text-sm text-[#64748B]">
                            {language === 'en' ? branch.address_en : branch.address_ar}
                          </p>
                        </div>
                        {formData.branch_id === branch.id && (
                          <CheckCircle2 className="w-6 h-6 text-[#0E7490]" />
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Service */}
            {step === 2 && (
              <div className="space-y-6" data-testid="step-2-content">
                <h2 className="text-xl font-semibold text-[#0F172A]">{t('booking.step2')}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <Card 
                      key={service.id}
                      className={`cursor-pointer transition-all ${
                        formData.service_id === service.id 
                          ? 'border-[#0E7490] ring-2 ring-[#0E7490]/20' 
                          : 'border-[#E2E8F0] hover:border-[#0E7490]/50'
                      }`}
                      onClick={() => setFormData(prev => ({ ...prev, service_id: service.id }))}
                      data-testid={`service-option-${service.id}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            formData.service_id === service.id ? 'bg-[#0E7490] text-white' : 'bg-[#0E7490]/10 text-[#0E7490]'
                          }`}>
                            <Stethoscope className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-[#0F172A] text-sm">
                              {language === 'en' ? service.name_en : service.name_ar}
                            </h3>
                            <p className="text-xs text-[#64748B] mt-1 line-clamp-2">
                              {language === 'en' ? service.description_en : service.description_ar}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Select Doctor (Optional) */}
            {step === 3 && (
              <div className="space-y-6" data-testid="step-3-content">
                <div>
                  <h2 className="text-xl font-semibold text-[#0F172A]">{t('booking.step3')}</h2>
                  <p className="text-sm text-[#64748B]">({t('common.optional')})</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {doctors.length > 0 ? doctors.map((doctor) => (
                    <Card 
                      key={doctor.id}
                      className={`cursor-pointer transition-all ${
                        formData.doctor_id === doctor.id 
                          ? 'border-[#0E7490] ring-2 ring-[#0E7490]/20' 
                          : 'border-[#E2E8F0] hover:border-[#0E7490]/50'
                      }`}
                      onClick={() => setFormData(prev => ({ 
                        ...prev, 
                        doctor_id: prev.doctor_id === doctor.id ? '' : doctor.id 
                      }))}
                      data-testid={`doctor-option-${doctor.id}`}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <img 
                          src={doctor.image} 
                          alt={language === 'en' ? doctor.name_en : doctor.name_ar}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#0F172A]">
                            {language === 'en' ? doctor.name_en : doctor.name_ar}
                          </h3>
                          <p className="text-sm text-[#0E7490]">
                            {language === 'en' ? doctor.specialty_en : doctor.specialty_ar}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {doctor.experience_years} {t('doctors.experience')}
                          </p>
                        </div>
                        {formData.doctor_id === doctor.id && (
                          <CheckCircle2 className="w-6 h-6 text-[#0E7490] flex-shrink-0" />
                        )}
                      </CardContent>
                    </Card>
                  )) : (
                    <div className="col-span-2 text-center py-8 text-[#64748B]">
                      {language === 'en' ? 'No doctors available at this branch' : 'لا يوجد أطباء متاحون في هذا الفرع'}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 4: Select Date & Time */}
            {step === 4 && (
              <div className="space-y-6" data-testid="step-4-content">
                <h2 className="text-xl font-semibold text-[#0F172A]">{t('booking.step4')}</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <Label className="mb-3 block">{t('booking.selectDate')}</Label>
                    <Calendar
                      mode="single"
                      selected={formData.appointment_date}
                      onSelect={(date) => setFormData(prev => ({ ...prev, appointment_date: date, appointment_time: '' }))}
                      disabled={(date) => date < new Date() || date.getDay() === 5}
                      className="rounded-lg border"
                      data-testid="date-calendar"
                    />
                  </div>
                  <div>
                    <Label className="mb-3 block">{t('booking.selectTime')}</Label>
                    {formData.appointment_date ? (
                      <div className="grid grid-cols-3 gap-2">
                        {availableSlots.map((slot) => (
                          <Button
                            key={slot}
                            variant={formData.appointment_time === slot ? 'default' : 'outline'}
                            className={`rounded-lg ${
                              formData.appointment_time === slot 
                                ? 'bg-[#0E7490] text-white' 
                                : 'border-[#E2E8F0] hover:border-[#0E7490]'
                            }`}
                            onClick={() => setFormData(prev => ({ ...prev, appointment_time: slot }))}
                            data-testid={`time-slot-${slot}`}
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[#64748B] text-sm">
                        {language === 'en' ? 'Please select a date first' : 'يرجى اختيار تاريخ أولاً'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Patient Details */}
            {step === 5 && (
              <div className="space-y-6" data-testid="step-5-content">
                <h2 className="text-xl font-semibold text-[#0F172A]">{t('booking.step5')}</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="patient_name">{t('booking.name')} *</Label>
                    <div className="relative">
                      <User className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                      <Input
                        id="patient_name"
                        value={formData.patient_name}
                        onChange={(e) => setFormData(prev => ({ ...prev, patient_name: e.target.value }))}
                        className="ps-10 rounded-lg"
                        required
                        data-testid="patient-name-input"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patient_email">{t('booking.email')} *</Label>
                    <div className="relative">
                      <Mail className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                      <Input
                        id="patient_email"
                        type="email"
                        value={formData.patient_email}
                        onChange={(e) => setFormData(prev => ({ ...prev, patient_email: e.target.value }))}
                        className="ps-10 rounded-lg"
                        required
                        data-testid="patient-email-input"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patient_phone">{t('booking.phone')} *</Label>
                    <div className="relative">
                      <Phone className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                      <Input
                        id="patient_phone"
                        value={formData.patient_phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, patient_phone: e.target.value }))}
                        className="ps-10 rounded-lg"
                        required
                        data-testid="patient-phone-input"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="notes">{t('booking.notes')}</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                      className="rounded-lg resize-none"
                      rows={4}
                      data-testid="patient-notes-input"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(s => s - 1)}
                  className="rounded-full px-6"
                  data-testid="prev-step-btn"
                >
                  {isRTL ? <ArrowRight className="w-4 h-4 me-2" /> : <ArrowLeft className="w-4 h-4 me-2" />}
                  {t('booking.previous')}
                </Button>
              )}
              <div className="ms-auto">
                {step < 5 ? (
                  <Button
                    onClick={() => setStep(s => s + 1)}
                    disabled={!canProceed()}
                    className="bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full px-6"
                    data-testid="next-step-btn"
                  >
                    {t('booking.next')}
                    {isRTL ? <ArrowLeft className="w-4 h-4 ms-2" /> : <ArrowRight className="w-4 h-4 ms-2" />}
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!canProceed() || isSubmitting}
                    className="bg-[#0E7490] hover:bg-[#0E7490]/90 text-white rounded-full px-8"
                    data-testid="submit-booking-btn"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {language === 'en' ? 'Booking...' : 'جاري الحجز...'}
                      </span>
                    ) : (
                      t('booking.submit')
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
