#!/usr/bin/env python3
"""
Backend API Testing for Al Wehda Medical Center
Tests all API endpoints for functionality and data integrity
"""

import requests
import sys
import json
from datetime import datetime, timedelta

class AlWehdaAPITester:
    def __init__(self, base_url="https://medical-center-qatar.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name}")
        else:
            print(f"❌ {name} - {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def test_endpoint(self, method, endpoint, expected_status=200, data=None, description=""):
        """Test a single API endpoint"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            
            success = response.status_code == expected_status
            
            if success:
                try:
                    response_data = response.json()
                    self.log_test(f"{method} {endpoint}", True, f"Status: {response.status_code}")
                    return True, response_data
                except json.JSONDecodeError:
                    self.log_test(f"{method} {endpoint}", False, f"Invalid JSON response")
                    return False, {}
            else:
                self.log_test(f"{method} {endpoint}", False, f"Expected {expected_status}, got {response.status_code}")
                return False, {}
                
        except requests.exceptions.RequestException as e:
            self.log_test(f"{method} {endpoint}", False, f"Request failed: {str(e)}")
            return False, {}

    def test_branches_api(self):
        """Test branches endpoints"""
        print("\n🏥 Testing Branches API...")
        
        # Test get all branches
        success, data = self.test_endpoint('GET', 'branches')
        if success and 'branches' in data:
            branches = data['branches']
            if len(branches) == 5:
                self.log_test("Branches count (5)", True)
                
                # Test individual branch
                first_branch = branches[0]
                branch_id = first_branch['id']
                success, _ = self.test_endpoint('GET', f'branches/{branch_id}')
                
                # Verify branch structure
                required_fields = ['id', 'name_en', 'name_ar', 'address_en', 'address_ar', 'phone', 'hours_en', 'hours_ar']
                missing_fields = [field for field in required_fields if field not in first_branch]
                if not missing_fields:
                    self.log_test("Branch data structure", True)
                else:
                    self.log_test("Branch data structure", False, f"Missing fields: {missing_fields}")
            else:
                self.log_test("Branches count (5)", False, f"Expected 5, got {len(branches)}")
        
        # Test invalid branch
        self.test_endpoint('GET', 'branches/invalid-id', expected_status=404)

    def test_services_api(self):
        """Test services endpoints"""
        print("\n🩺 Testing Services API...")
        
        # Test get all services
        success, data = self.test_endpoint('GET', 'services')
        if success and 'services' in data:
            services = data['services']
            if len(services) == 9:
                self.log_test("Services count (9)", True)
                
                # Test individual service
                first_service = services[0]
                service_id = first_service['id']
                success, _ = self.test_endpoint('GET', f'services/{service_id}')
                
                # Test services by category
                categories = ['dental', 'cosmetic', 'medical']
                for category in categories:
                    success, cat_data = self.test_endpoint('GET', f'services/category/{category}')
                    if success and 'services' in cat_data:
                        cat_services = cat_data['services']
                        self.log_test(f"Services category '{category}'", True, f"Found {len(cat_services)} services")
                    
                # Verify service structure
                required_fields = ['id', 'category', 'name_en', 'name_ar', 'description_en', 'description_ar', 'icon']
                missing_fields = [field for field in required_fields if field not in first_service]
                if not missing_fields:
                    self.log_test("Service data structure", True)
                else:
                    self.log_test("Service data structure", False, f"Missing fields: {missing_fields}")
            else:
                self.log_test("Services count (9)", False, f"Expected 9, got {len(services)}")

    def test_doctors_api(self):
        """Test doctors endpoints"""
        print("\n👨‍⚕️ Testing Doctors API...")
        
        # Test get all doctors
        success, data = self.test_endpoint('GET', 'doctors')
        if success and 'doctors' in data:
            doctors = data['doctors']
            if len(doctors) == 6:
                self.log_test("Doctors count (6)", True)
                
                # Test individual doctor
                first_doctor = doctors[0]
                doctor_id = first_doctor['id']
                success, _ = self.test_endpoint('GET', f'doctors/{doctor_id}')
                
                # Test doctors by branch
                branch_id = first_doctor['branch_id']
                success, branch_data = self.test_endpoint('GET', f'doctors/branch/{branch_id}')
                if success and 'doctors' in branch_data:
                    self.log_test(f"Doctors by branch '{branch_id}'", True, f"Found {len(branch_data['doctors'])} doctors")
                
                # Test doctors by service
                if 'services' in first_doctor and first_doctor['services']:
                    service_id = first_doctor['services'][0]
                    success, service_data = self.test_endpoint('GET', f'doctors/service/{service_id}')
                    if success and 'doctors' in service_data:
                        self.log_test(f"Doctors by service '{service_id}'", True, f"Found {len(service_data['doctors'])} doctors")
                
                # Verify doctor structure
                required_fields = ['id', 'name_en', 'name_ar', 'specialty_en', 'specialty_ar', 'branch_id', 'experience_years', 'services']
                missing_fields = [field for field in required_fields if field not in first_doctor]
                if not missing_fields:
                    self.log_test("Doctor data structure", True)
                else:
                    self.log_test("Doctor data structure", False, f"Missing fields: {missing_fields}")
            else:
                self.log_test("Doctors count (6)", False, f"Expected 6, got {len(doctors)}")

    def test_appointments_api(self):
        """Test appointments endpoints"""
        print("\n📅 Testing Appointments API...")
        
        # Test creating an appointment
        tomorrow = datetime.now() + timedelta(days=1)
        appointment_data = {
            "branch_id": "d-ring",
            "service_id": "dental-general",
            "doctor_id": "dr-ahmad",
            "appointment_date": tomorrow.strftime('%Y-%m-%d'),
            "appointment_time": "10:00",
            "patient_name": "Test Patient",
            "patient_email": "test@example.com",
            "patient_phone": "+974 5555 5555",
            "notes": "Test appointment",
            "language": "en"
        }
        
        success, response = self.test_endpoint('POST', 'appointments', expected_status=201, data=appointment_data)
        if success:
            appointment_id = response.get('id')
            if appointment_id:
                self.log_test("Appointment creation", True, f"ID: {appointment_id}")
                
                # Test getting the appointment
                success, _ = self.test_endpoint('GET', f'appointments/{appointment_id}')
                
                # Test getting all appointments
                success, all_data = self.test_endpoint('GET', 'appointments')
                if success and isinstance(all_data, list):
                    self.log_test("Get all appointments", True, f"Found {len(all_data)} appointments")
            else:
                self.log_test("Appointment creation", False, "No ID returned")

    def test_contact_api(self):
        """Test contact endpoints"""
        print("\n📧 Testing Contact API...")
        
        # Test creating a contact
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+974 5555 5555",
            "subject": "Test Subject",
            "message": "This is a test message",
            "language": "en"
        }
        
        success, response = self.test_endpoint('POST', 'contact', expected_status=201, data=contact_data)
        if success:
            contact_id = response.get('id')
            if contact_id:
                self.log_test("Contact creation", True, f"ID: {contact_id}")
                
                # Test getting all contacts
                success, all_data = self.test_endpoint('GET', 'contacts')
                if success and isinstance(all_data, list):
                    self.log_test("Get all contacts", True, f"Found {len(all_data)} contacts")
            else:
                self.log_test("Contact creation", False, "No ID returned")

    def test_timeslots_api(self):
        """Test timeslots endpoint"""
        print("\n⏰ Testing Timeslots API...")
        
        tomorrow = datetime.now() + timedelta(days=1)
        date_str = tomorrow.strftime('%Y-%m-%d')
        
        success, data = self.test_endpoint('GET', f'timeslots?date={date_str}&branch_id=d-ring')
        if success and 'available_slots' in data:
            slots = data['available_slots']
            if isinstance(slots, list) and len(slots) > 0:
                self.log_test("Timeslots retrieval", True, f"Found {len(slots)} available slots")
            else:
                self.log_test("Timeslots retrieval", False, "No available slots returned")

    def test_root_endpoint(self):
        """Test root API endpoint"""
        print("\n🏠 Testing Root API...")
        success, data = self.test_endpoint('GET', '')
        if success and 'message' in data:
            self.log_test("Root endpoint", True, data['message'])

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Al Wehda Medical Center API Tests")
        print(f"🌐 Testing API at: {self.base_url}")
        print("=" * 60)
        
        self.test_root_endpoint()
        self.test_branches_api()
        self.test_services_api()
        self.test_doctors_api()
        self.test_appointments_api()
        self.test_contact_api()
        self.test_timeslots_api()
        
        print("\n" + "=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed!")
            failed_tests = [result for result in self.test_results if not result['success']]
            print("\nFailed tests:")
            for test in failed_tests:
                print(f"  - {test['test']}: {test['details']}")
            return 1

def main():
    tester = AlWehdaAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())