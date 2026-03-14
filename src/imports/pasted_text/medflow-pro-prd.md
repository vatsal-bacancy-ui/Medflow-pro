You are a senior full-stack engineer and product architect.

Your task is to build a production-ready SaaS application based on the following PRD and UX design guidelines.

Before writing code, analyze the requirements and ask any missing technical or product questions needed to ensure a complete build.

After clarifying missing details, generate the complete application.

-------------------------------------

PROJECT OVERVIEW

Product Name:
MedFlow Pro

Category:
Healthcare Medication Management & E-Prescribing Platform

Goal:
Build a secure, fast, and intuitive system for providers to create prescriptions, check drug interactions, and send prescriptions to pharmacies while tracking medication adherence.

Primary Users:
• Healthcare Providers
• Patients
• Pharmacies

-------------------------------------

TECH REQUIREMENTS

Framework:
Latest Next.js with App Router

Language:
TypeScript

Styling:
TailwindCSS

State Management:
React Server Components + Server Actions

Database:
Supabase PostgreSQL

Authentication:
Supabase Auth

Deployment:
Optimized for Vercel deployment

Architecture:
Scalable production architecture

-------------------------------------

CORE FEATURES

1. Authentication
- Supabase authentication
- Roles:
  - Provider
  - Patient
  - Pharmacy
  - Admin

2. Provider Dashboard
Display:
- Active prescriptions
- Patient alerts
- Interaction alerts
- Medication adherence overview

3. Patient Management

Provider should be able to:
- Search patients
- View patient profile
- View medication history
- View allergies
- View conditions

4. Prescription Composer

Provider flow:

Patient Search
→ Open Patient Profile
→ Create Prescription
→ Check Drug Interaction
→ Select Pharmacy
→ Send Prescription

Fields required:

- Drug Name
- Dosage
- Frequency
- Duration
- Instructions

5. Drug Interaction Checking

Simulated database for MVP:

Check for:
- Drug-drug interactions
- Drug-allergy conflicts

Show alerts before prescription submission.

6. Pharmacy Routing

Providers should be able to:

- Search pharmacy
- Select pharmacy
- Send prescription
- Track status

7. Medication History

For each patient show:

- Current medications
- Past medications
- Refill status

8. Patient Portal

Patients should be able to:

- View medications
- Request refill
- See reminders

-------------------------------------

DATABASE DESIGN (Supabase)

Tables:

users
profiles
patients
providers
pharmacies
medications
prescriptions
prescription_items
allergies
conditions
drug_interactions
medication_history
adherence_records
audit_logs

Include proper relations and indexes.

-------------------------------------

DEMO / SEED DATA

Seed the database with demo data so the UI is populated on first launch.

Include:

10 Patients  
5 Providers  
5 Pharmacies  
50 Medications  
20 Drug Interaction rules  
50 Prescriptions  

Use realistic medical data.

-------------------------------------

UI / UX DESIGN GUIDELINES

Product Understanding

Focus on fast and safe prescription management.

Design for high frequency tasks.

-------------------------------------

CORE USER FLOW

Patient Search
→ Open Patient Profile
→ Create Prescription
→ Check Drug Interaction
→ Select Pharmacy
→ Send Prescription

-------------------------------------

INFORMATION ARCHITECTURE

Main Navigation:

Dashboard
Patients
Patient Profile
Prescription Composer
Pharmacy Routing
Medication History

-------------------------------------

UX LAWS

Apply:

Hick's Law
Limit medication options.

Fitts's Law
Primary actions large and clickable.

Jakob's Law
Use familiar healthcare UI patterns.

Miller's Law
Chunk medication info.

Tesler's Law
System handles complexity.

-------------------------------------

UI PRINCIPLES

Visual Hierarchy

Highlight:

Drug Name  
Dosage  
Critical Alerts

Consistency

Use reusable components.

Clarity

Clear medical terminology.

Accessibility

Large readable fonts
High contrast
Alert indicators

-------------------------------------

ERROR PREVENTION

Show:

Drug interaction alerts
Dosage validation
Confirmation before sending prescription

Maintain audit trail.

-------------------------------------

REUSABLE COMPONENTS

Build a reusable component system.

Components required:

SearchBar
PatientCard
MedicationCard
PrescriptionForm
DrugInteractionAlert
PharmacySelector
AlertBanner
LoadingIndicator
ToastNotifications
DataTable
Modal

-------------------------------------

SYSTEM FEEDBACK

Provide UI feedback:

Loading indicators
Interaction warnings
Success confirmation
Error messages

-------------------------------------

PERFORMANCE

Optimize for:

Fast prescription creation
Minimal clicks
Efficient navigation

-------------------------------------

PROJECT STRUCTURE

Use scalable architecture:

/app
/dashboard
/patients
/patients/[id]
/prescriptions
/pharmacies
/api
/components
/lib
/hooks
/types
/utils

-------------------------------------

SUPABASE INTEGRATION

Implement:

- Auth
- Row Level Security
- Database queries
- Server Actions

-------------------------------------

SECURITY

Implement:

Role based access control
Secure API routes
Audit logs for prescriptions

-------------------------------------

DEPLOYMENT

Ensure the project is ready for:

Vercel deployment

Include:

.env.example
README.md
Supabase setup guide
Seed script
Migration script

-------------------------------------

DELIVERABLES

Generate:

1. Complete Next.js project
2. Supabase schema
3. Seed data
4. API routes
5. UI components
6. Documentation

-------------------------------------

IMPORTANT

Before generating code:

Analyze requirements and ask questions about:

- regulatory compliance
- pharmacy networks
- drug database source
- authentication roles
- deployment environment

Only after clarification generate the application.