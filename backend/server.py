from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Appointment Models
class AppointmentCreate(BaseModel):
    branch_id: str
    service_id: str
    doctor_id: Optional[str] = None
    appointment_date: str
    appointment_time: str
    patient_name: str
    patient_email: str
    patient_phone: str
    notes: Optional[str] = None
    language: str = "en"

class Appointment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    branch_id: str
    service_id: str
    doctor_id: Optional[str] = None
    appointment_date: str
    appointment_time: str
    patient_name: str
    patient_email: str
    patient_phone: str
    notes: Optional[str] = None
    language: str = "en"
    status: str = "pending"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Contact Form Models
class ContactCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    subject: str
    message: str
    language: str = "en"

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    subject: str
    message: str
    language: str = "en"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Static Data - Branches
BRANCHES = [
    {
        "id": "d-ring",
        "name_en": "D-Ring Road Branch (Abu Hamour)",
        "name_ar": "فرع طريق الحلقة (أبو هامور)",
        "address_en": "D-Ring Road, Abu Hamour, Doha",
        "address_ar": "طريق الحلقة، أبو هامور، الدوحة",
        "phone": "+974 4444 4072",
        "hours_en": "Sun-Thu: 9AM-1PM, 4PM-9PM | Fri: Closed | Sat: 9AM-1PM, 4PM-9PM",
        "hours_ar": "الأحد-الخميس: 9ص-1م، 4م-9م | الجمعة: مغلق | السبت: 9ص-1م، 4م-9م",
        "coordinates": {"lat": 25.2285, "lng": 51.4905}
    },
    {
        "id": "duhail",
        "name_en": "Duhail Branch",
        "name_ar": "فرع الدحيل",
        "address_en": "263 Duhail Street, Duhail, Doha",
        "address_ar": "263 شارع الدحيل، الدحيل، الدوحة",
        "phone": "+974 4462 1132",
        "hours_en": "Sun-Mon: 9AM-9PM | Tue-Sat: 9AM-9PM",
        "hours_ar": "الأحد-الاثنين: 9ص-9م | الثلاثاء-السبت: 9ص-9م",
        "coordinates": {"lat": 25.3112, "lng": 51.4501}
    },
    {
        "id": "rayyan",
        "name_en": "Al Rayyan Branch",
        "name_ar": "فرع الريان",
        "address_en": "Al Rayyan, Doha, Qatar",
        "address_ar": "الريان، الدوحة، قطر",
        "phone": "+974 4486 5511",
        "hours_en": "Daily: 8AM-8PM | Fri: 4PM-8PM",
        "hours_ar": "يومياً: 8ص-8م | الجمعة: 4م-8م",
        "coordinates": {"lat": 25.2919, "lng": 51.4231}
    },
    {
        "id": "hilal",
        "name_en": "Al Hilal Branch",
        "name_ar": "فرع الهلال",
        "address_en": "Al Hilal, Doha, Qatar",
        "address_ar": "الهلال، الدوحة، قطر",
        "phone": "+974 4467 8899",
        "hours_en": "Daily: 8AM-8PM | Fri: Closed",
        "hours_ar": "يومياً: 8ص-8م | الجمعة: مغلق",
        "coordinates": {"lat": 25.2654, "lng": 51.5121}
    },
    {
        "id": "aziziya",
        "name_en": "Al Aziziya Branch",
        "name_ar": "فرع العزيزية",
        "address_en": "Al Aziziya, Doha, Qatar",
        "address_ar": "العزيزية، الدوحة، قطر",
        "phone": "+974 4455 6677",
        "hours_en": "Daily: 9AM-9PM | Fri: 4PM-9PM",
        "hours_ar": "يومياً: 9ص-9م | الجمعة: 4م-9م",
        "coordinates": {"lat": 25.2387, "lng": 51.4678}
    }
]

# Static Data - Services
SERVICES = [
    {
        "id": "dental-general",
        "category": "dental",
        "name_en": "General Dentistry",
        "name_ar": "طب الأسنان العام",
        "description_en": "Comprehensive dental care including cleanings, fillings, and preventive treatments.",
        "description_ar": "رعاية أسنان شاملة تشمل التنظيف والحشوات والعلاجات الوقائية.",
        "icon": "tooth"
    },
    {
        "id": "dental-cosmetic",
        "category": "dental",
        "name_en": "Cosmetic Dentistry",
        "name_ar": "تجميل الأسنان",
        "description_en": "Smile makeovers, veneers, teeth whitening, and aesthetic dental procedures.",
        "description_ar": "تحسين الابتسامة، القشور، تبييض الأسنان وإجراءات تجميل الأسنان.",
        "icon": "sparkles"
    },
    {
        "id": "dental-implants",
        "category": "dental",
        "name_en": "Dental Implants",
        "name_ar": "زراعة الأسنان",
        "description_en": "Permanent tooth replacement with state-of-the-art implant technology.",
        "description_ar": "استبدال الأسنان الدائم بأحدث تقنيات الزراعة.",
        "icon": "implant"
    },
    {
        "id": "dental-orthodontics",
        "category": "dental",
        "name_en": "Orthodontics",
        "name_ar": "تقويم الأسنان",
        "description_en": "Braces, Invisalign, and teeth alignment treatments for all ages.",
        "description_ar": "التقويم، إنفزلاين، وعلاجات محاذاة الأسنان لجميع الأعمار.",
        "icon": "alignLeft"
    },
    {
        "id": "dental-pediatric",
        "category": "dental",
        "name_en": "Pediatric Dentistry",
        "name_ar": "طب أسنان الأطفال",
        "description_en": "Specialized dental care for children in a comfortable environment.",
        "description_ar": "رعاية أسنان متخصصة للأطفال في بيئة مريحة.",
        "icon": "baby"
    },
    {
        "id": "cosmetic-botox",
        "category": "cosmetic",
        "name_en": "Botox & Fillers",
        "name_ar": "البوتوكس والفيلر",
        "description_en": "Anti-aging treatments to reduce wrinkles and restore youthful appearance.",
        "description_ar": "علاجات مكافحة الشيخوخة لتقليل التجاعيد واستعادة المظهر الشبابي.",
        "icon": "syringe"
    },
    {
        "id": "cosmetic-laser",
        "category": "cosmetic",
        "name_en": "Laser Treatments",
        "name_ar": "علاجات الليزر",
        "description_en": "Advanced laser procedures for skin rejuvenation and hair removal.",
        "description_ar": "إجراءات ليزر متقدمة لتجديد البشرة وإزالة الشعر.",
        "icon": "zap"
    },
    {
        "id": "medical-obgyn",
        "category": "medical",
        "name_en": "Obstetrics & Gynecology",
        "name_ar": "النساء والتوليد",
        "description_en": "Comprehensive women's health services including 3D/4D ultrasound.",
        "description_ar": "خدمات صحة المرأة الشاملة بما في ذلك الموجات فوق الصوتية ثلاثية ورباعية الأبعاد.",
        "icon": "heart"
    },
    {
        "id": "medical-general",
        "category": "medical",
        "name_en": "General Medicine",
        "name_ar": "الطب العام",
        "description_en": "Primary healthcare services for the whole family.",
        "description_ar": "خدمات الرعاية الصحية الأولية لجميع أفراد العائلة.",
        "icon": "stethoscope"
    }
]

# Static Data - Doctors
DOCTORS = [
    {
        "id": "dr-ahmad",
        "name_en": "Dr. Ahmad Al-Farsi",
        "name_ar": "د. أحمد الفارسي",
        "specialty_en": "Cosmetic Dentistry",
        "specialty_ar": "تجميل الأسنان",
        "branch_id": "d-ring",
        "image": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
        "experience_years": 15,
        "services": ["dental-cosmetic", "dental-implants"]
    },
    {
        "id": "dr-fatima",
        "name_en": "Dr. Fatima Hassan",
        "name_ar": "د. فاطمة حسن",
        "specialty_en": "General Dentistry",
        "specialty_ar": "طب الأسنان العام",
        "branch_id": "duhail",
        "image": "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400",
        "experience_years": 10,
        "services": ["dental-general", "dental-pediatric"]
    },
    {
        "id": "dr-kusum",
        "name_en": "Dr. Kusum Arora",
        "name_ar": "د. كوسوم أرورا",
        "specialty_en": "Obstetrics & Gynecology",
        "specialty_ar": "النساء والتوليد",
        "branch_id": "d-ring",
        "image": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
        "experience_years": 18,
        "services": ["medical-obgyn"]
    },
    {
        "id": "dr-mohammed",
        "name_en": "Dr. Mohammed Al-Thani",
        "name_ar": "د. محمد آل ثاني",
        "specialty_en": "Orthodontics",
        "specialty_ar": "تقويم الأسنان",
        "branch_id": "rayyan",
        "image": "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400",
        "experience_years": 12,
        "services": ["dental-orthodontics"]
    },
    {
        "id": "dr-sara",
        "name_en": "Dr. Sara Al-Mansouri",
        "name_ar": "د. سارة المنصوري",
        "specialty_en": "Cosmetic Medicine",
        "specialty_ar": "الطب التجميلي",
        "branch_id": "d-ring",
        "image": "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400",
        "experience_years": 8,
        "services": ["cosmetic-botox", "cosmetic-laser"]
    },
    {
        "id": "dr-ali",
        "name_en": "Dr. Ali Khalid",
        "name_ar": "د. علي خالد",
        "specialty_en": "Dental Implants",
        "specialty_ar": "زراعة الأسنان",
        "branch_id": "hilal",
        "image": "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
        "experience_years": 14,
        "services": ["dental-implants", "dental-general"]
    }
]

# Routes
@api_router.get("/")
async def root():
    return {"message": "Al Wehda Medical Center API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

# Branch Routes
@api_router.get("/branches")
async def get_branches():
    return {"branches": BRANCHES}

@api_router.get("/branches/{branch_id}")
async def get_branch(branch_id: str):
    branch = next((b for b in BRANCHES if b["id"] == branch_id), None)
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found")
    return branch

# Service Routes
@api_router.get("/services")
async def get_services():
    return {"services": SERVICES}

@api_router.get("/services/{service_id}")
async def get_service(service_id: str):
    service = next((s for s in SERVICES if s["id"] == service_id), None)
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return service

@api_router.get("/services/category/{category}")
async def get_services_by_category(category: str):
    services = [s for s in SERVICES if s["category"] == category]
    return {"services": services}

# Doctor Routes
@api_router.get("/doctors")
async def get_doctors():
    return {"doctors": DOCTORS}

@api_router.get("/doctors/{doctor_id}")
async def get_doctor(doctor_id: str):
    doctor = next((d for d in DOCTORS if d["id"] == doctor_id), None)
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return doctor

@api_router.get("/doctors/branch/{branch_id}")
async def get_doctors_by_branch(branch_id: str):
    doctors = [d for d in DOCTORS if d["branch_id"] == branch_id]
    return {"doctors": doctors}

@api_router.get("/doctors/service/{service_id}")
async def get_doctors_by_service(service_id: str):
    doctors = [d for d in DOCTORS if service_id in d["services"]]
    return {"doctors": doctors}

# Appointment Routes
@api_router.post("/appointments", response_model=Appointment, status_code=201)
async def create_appointment(input: AppointmentCreate):
    appointment_dict = input.model_dump()
    appointment_obj = Appointment(**appointment_dict)
    doc = appointment_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    _ = await db.appointments.insert_one(doc)
    return appointment_obj

@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments():
    appointments = await db.appointments.find({}, {"_id": 0}).to_list(1000)
    for apt in appointments:
        if isinstance(apt['created_at'], str):
            apt['created_at'] = datetime.fromisoformat(apt['created_at'])
    return appointments

@api_router.get("/appointments/{appointment_id}")
async def get_appointment(appointment_id: str):
    appointment = await db.appointments.find_one({"id": appointment_id}, {"_id": 0})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment

# Contact Routes
@api_router.post("/contact", response_model=Contact, status_code=201)
async def create_contact(input: ContactCreate):
    contact_dict = input.model_dump()
    contact_obj = Contact(**contact_dict)
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    _ = await db.contacts.insert_one(doc)
    return contact_obj

@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    for contact in contacts:
        if isinstance(contact['created_at'], str):
            contact['created_at'] = datetime.fromisoformat(contact['created_at'])
    return contacts

# Available time slots
@api_router.get("/timeslots")
async def get_available_timeslots(date: str, branch_id: str):
    # Return available time slots for a given date and branch
    slots = [
        "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
        "12:00", "12:30", "16:00", "16:30", "17:00", "17:30",
        "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"
    ]
    # Check existing appointments and remove booked slots
    existing = await db.appointments.find({
        "appointment_date": date,
        "branch_id": branch_id
    }, {"_id": 0, "appointment_time": 1}).to_list(100)
    booked = [apt["appointment_time"] for apt in existing]
    available = [slot for slot in slots if slot not in booked]
    return {"available_slots": available}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
