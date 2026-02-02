import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      doctors: 'Our Doctors',
      locations: 'Locations',
      contact: 'Contact',
      bookAppointment: 'Book Appointment',
    },
    // Hero Section
    hero: {
      title: 'Your Smile, Our Priority',
      subtitle: 'Excellence in Dental, Medical & Cosmetic Care Since 1996',
      cta: 'Book Your Appointment',
      explorServices: 'Explore Services',
    },
    // About
    about: {
      title: 'About Al Wehda Medical Center',
      subtitle: 'A Legacy of Healthcare Excellence',
      founded: 'Founded in 1996',
      description: 'Al Wehda Medical Center started as a single dental clinic in Qatar and has grown into a comprehensive healthcare group with multiple branches across Doha. We are committed to providing world-class dental, medical, and cosmetic services to our patients.',
      mission: 'Our Mission',
      missionText: 'To deliver exceptional healthcare services with compassion, innovation, and integrity, making quality medical care accessible to everyone in Qatar.',
      vision: 'Our Vision',
      visionText: 'To be the leading healthcare provider in Qatar, recognized for excellence in patient care, medical expertise, and community service.',
      values: 'Our Values',
      valuesText: 'Excellence, Compassion, Innovation, Integrity, and Patient-Centered Care.',
      employees: '80+ Employees',
      branches: '5 Branches',
      experience: '29 Years Experience',
      patients: '100,000+ Patients',
    },
    // Services
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive Healthcare Solutions',
      dental: 'Dental Services',
      cosmetic: 'Cosmetic Services',
      medical: 'Medical Services',
      learnMore: 'Learn More',
      viewAll: 'View All Services',
    },
    // Doctors
    doctors: {
      title: 'Meet Our Doctors',
      subtitle: 'Expert Healthcare Professionals',
      experience: 'Years Experience',
      bookWith: 'Book with',
      viewProfile: 'View Profile',
    },
    // Locations
    locations: {
      title: 'Our Locations',
      subtitle: 'Serving You Across Qatar',
      hours: 'Working Hours',
      getDirections: 'Get Directions',
      call: 'Call Now',
    },
    // Booking
    booking: {
      title: 'Book an Appointment',
      subtitle: 'Schedule your visit in a few simple steps',
      step1: 'Select Branch',
      step2: 'Select Service',
      step3: 'Select Doctor',
      step4: 'Select Date & Time',
      step5: 'Your Details',
      next: 'Next',
      previous: 'Previous',
      submit: 'Confirm Booking',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      notes: 'Additional Notes',
      selectBranch: 'Choose a branch',
      selectService: 'Choose a service',
      selectDoctor: 'Choose a doctor (optional)',
      selectDate: 'Select a date',
      selectTime: 'Select a time',
      success: 'Appointment Booked Successfully!',
      successMessage: 'We will contact you shortly to confirm your appointment.',
    },
    // Contact
    contact: {
      title: 'Contact Us',
      subtitle: 'We\'d love to hear from you',
      name: 'Your Name',
      email: 'Email Address',
      phone: 'Phone Number',
      subject: 'Subject',
      message: 'Your Message',
      send: 'Send Message',
      info: 'Contact Information',
      address: 'P.O. Box 12071, Doha, Qatar',
      mainPhone: '+974 4444 4072',
      mainEmail: 'info@al-wehda.com',
      followUs: 'Follow Us',
      success: 'Message Sent Successfully!',
      successMessage: 'We will get back to you as soon as possible.',
    },
    // Footer
    footer: {
      description: 'Al Wehda Medical Center - Your trusted healthcare partner since 1996. Providing comprehensive dental, medical, and cosmetic services across Qatar.',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    // Common
    common: {
      loading: 'Loading...',
      error: 'Something went wrong',
      required: 'Required',
      optional: 'Optional',
    },
  },
  ar: {
    // Navigation
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      doctors: 'أطباؤنا',
      locations: 'فروعنا',
      contact: 'اتصل بنا',
      bookAppointment: 'احجز موعد',
    },
    // Hero Section
    hero: {
      title: 'ابتسامتك، أولويتنا',
      subtitle: 'التميز في رعاية الأسنان والطب والتجميل منذ 1996',
      cta: 'احجز موعدك',
      explorServices: 'استكشف الخدمات',
    },
    // About
    about: {
      title: 'عن مركز الوحدة الطبي',
      subtitle: 'إرث من التميز في الرعاية الصحية',
      founded: 'تأسس عام 1996',
      description: 'بدأ مركز الوحدة الطبي كعيادة أسنان واحدة في قطر ونما ليصبح مجموعة رعاية صحية شاملة مع فروع متعددة في الدوحة. نحن ملتزمون بتقديم خدمات طب الأسنان والطب والتجميل على مستوى عالمي لمرضانا.',
      mission: 'رسالتنا',
      missionText: 'تقديم خدمات رعاية صحية استثنائية بالرحمة والابتكار والنزاهة، مما يجعل الرعاية الطبية عالية الجودة في متناول الجميع في قطر.',
      vision: 'رؤيتنا',
      visionText: 'أن نكون مقدم الرعاية الصحية الرائد في قطر، المعترف به للتميز في رعاية المرضى والخبرة الطبية وخدمة المجتمع.',
      values: 'قيمنا',
      valuesText: 'التميز، الرحمة، الابتكار، النزاهة، والرعاية المتمحورة حول المريض.',
      employees: '80+ موظف',
      branches: '5 فروع',
      experience: '29 سنة خبرة',
      patients: '100,000+ مريض',
    },
    // Services
    services: {
      title: 'خدماتنا',
      subtitle: 'حلول رعاية صحية شاملة',
      dental: 'خدمات الأسنان',
      cosmetic: 'خدمات التجميل',
      medical: 'الخدمات الطبية',
      learnMore: 'اعرف المزيد',
      viewAll: 'عرض جميع الخدمات',
    },
    // Doctors
    doctors: {
      title: 'تعرف على أطبائنا',
      subtitle: 'محترفون خبراء في الرعاية الصحية',
      experience: 'سنوات الخبرة',
      bookWith: 'احجز مع',
      viewProfile: 'عرض الملف',
    },
    // Locations
    locations: {
      title: 'فروعنا',
      subtitle: 'نخدمك في جميع أنحاء قطر',
      hours: 'ساعات العمل',
      getDirections: 'الاتجاهات',
      call: 'اتصل الآن',
    },
    // Booking
    booking: {
      title: 'احجز موعد',
      subtitle: 'جدول زيارتك في خطوات بسيطة',
      step1: 'اختر الفرع',
      step2: 'اختر الخدمة',
      step3: 'اختر الطبيب',
      step4: 'اختر التاريخ والوقت',
      step5: 'بياناتك',
      next: 'التالي',
      previous: 'السابق',
      submit: 'تأكيد الحجز',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      notes: 'ملاحظات إضافية',
      selectBranch: 'اختر فرعاً',
      selectService: 'اختر خدمة',
      selectDoctor: 'اختر طبيباً (اختياري)',
      selectDate: 'اختر تاريخاً',
      selectTime: 'اختر وقتاً',
      success: 'تم حجز الموعد بنجاح!',
      successMessage: 'سنتواصل معك قريباً لتأكيد موعدك.',
    },
    // Contact
    contact: {
      title: 'اتصل بنا',
      subtitle: 'يسعدنا سماع رأيك',
      name: 'اسمك',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      subject: 'الموضوع',
      message: 'رسالتك',
      send: 'إرسال الرسالة',
      info: 'معلومات الاتصال',
      address: 'ص.ب. 12071، الدوحة، قطر',
      mainPhone: '+974 4444 4072',
      mainEmail: 'info@al-wehda.com',
      followUs: 'تابعنا',
      success: 'تم إرسال الرسالة بنجاح!',
      successMessage: 'سنرد عليك في أقرب وقت ممكن.',
    },
    // Footer
    footer: {
      description: 'مركز الوحدة الطبي - شريكك الموثوق في الرعاية الصحية منذ 1996. نقدم خدمات شاملة في طب الأسنان والطب والتجميل في جميع أنحاء قطر.',
      quickLinks: 'روابط سريعة',
      services: 'الخدمات',
      contact: 'اتصل بنا',
      rights: 'جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
    },
    // Common
    common: {
      loading: 'جاري التحميل...',
      error: 'حدث خطأ ما',
      required: 'مطلوب',
      optional: 'اختياري',
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
