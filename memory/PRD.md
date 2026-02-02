# Al Wehda Medical Center Website - PRD

## Original Problem Statement
Build a website for Al Wehda Medical Center Qatar (Instagram: @alwehda.medical). Include their services, locations, doctors, and implement an online appointment booking system with bilingual support (English/Arabic).

## User Personas
1. **Qatar Residents (Expats & Locals)** - Seeking dental, medical, or cosmetic services
2. **Families** - Looking for family healthcare including pediatric dentistry
3. **Arabic-speaking patients** - Require RTL interface and Arabic content

## Core Requirements
- Informational website showcasing medical center
- Online appointment booking system
- Bilingual support (English/Arabic with RTL)
- Modern, minimalist, professional design

## What's Been Implemented (Dec 2025)
### Backend (FastAPI + MongoDB)
- API endpoints for branches (5 locations), services (9), doctors (6)
- Appointment booking system with time slot availability
- Contact form submission
- Static data for branches, services, doctors

### Frontend (React + Tailwind + Shadcn UI)
- **Home Page**: Hero section, stats bar, services preview, doctors preview, CTA
- **About Page**: Company history (1996), mission, vision, values, milestones
- **Services Page**: 9 services with category tabs (Dental, Cosmetic, Medical)
- **Doctors Page**: 6 doctor profiles with specializations
- **Locations Page**: 5 branches with maps and contact info
- **Contact Page**: Contact form with social links
- **Booking Page**: 5-step wizard (Branch → Service → Doctor → Date/Time → Details)
- **Bilingual Support**: English/Arabic toggle with RTL support
- **Language Context**: Global state for language switching

## Prioritized Backlog
### P0 (Critical) - DONE
- [x] Core pages implementation
- [x] Booking system
- [x] Bilingual support

### P1 (High Priority)
- [ ] Email notifications for appointments
- [ ] Admin dashboard for managing appointments
- [ ] Google Maps integration with actual coordinates

### P2 (Nice to Have)
- [ ] Patient portal/login
- [ ] Appointment rescheduling
- [ ] Online payment integration
- [ ] WhatsApp integration for appointments
- [ ] SEO optimization

## Next Tasks
1. Add email notification for new appointments
2. Create admin dashboard for appointment management
3. Integrate actual Google Maps API with verified coordinates
4. Add more doctor profiles and real images
