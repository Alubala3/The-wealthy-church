# THE WEALTHY CHURCH INTERNATIONAL
## Production Church CMS & Public Web Portal
**Lead Pastor / Founder:** Apostle Walter Epie  
**Location:** Bamenda, Cameroon  
**Firebase Project ID:** `the-wealthy-church-int`

---

## Executive Summary
This repository contains the complete, production-ready full-stack Church Management System (CMS) and public web application for **THE WEALTHY CHURCH INTERNATIONAL**. Built with React 18, TypeScript, Tailwind CSS, Lucide Icons, and Firebase (Firestore, Authentication, Storage, Analytics, and App Hosting / Hosting configuration).

---

## System Architecture

### 1. Frontend & Client Engine
- **Framework:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS (utility-first, WCAG AA accessible)
- **Icons:** `lucide-react`
- **Animations:** Motion (`framer-motion` compatible)

### 2. Database & State Management
- **Primary Data Store:** Firebase Cloud Firestore (Real-time synchronization with optimistic updates and offline local fallback capability)
- **Collections Schema:**
  - `homepage`: Hero sections, welcome message, scripture, previews, and section toggles.
  - `site_config`: Global church name, tagline, logo, colors, address, phone numbers, contact emails.
  - `website_settings`: Detailed SEO meta, analytical tracking IDs, service times, and general preferences.
  - `sermons`: Video/audio sermon catalog with series, speaker names, scriptures, and attachments.
  - `devotionals`: Daily devotionals with scripture, reading passage, prayer points, and published dates.
  - `events`: Upcoming church events, locations, recurring schedules, and registration details.
  - `ministries`: Church arms, leadership, descriptions, meeting schedules, and contacts.
  - `gallery`: Media galleries organized by category with high-resolution photo URLs.
  - `live_stream`: YouTube/embed streaming links, countdown, live indicator, and schedule.
  - `giving_methods`: Bank details, Mobile Money (MTN/Orange Cameroon), PayPal, and online giving options.
  - `contact_messages`: Public submissions from the contact form.
  - `prayer_requests`: Confidential prayer requests submitted by visitors.
  - `social_media`: Social channel links (Facebook, YouTube, Instagram, WhatsApp, TikTok, X, Telegram).
  - `users`: Administrator roles (`super_admin`, `editor`, `media_team`).

---

## Deployment Guide (Firebase)

### Prerequisites
1. Node.js 18+ & `npm`
2. Firebase CLI: Install via `npm install -g firebase-tools`
3. Firebase Project: `the-wealthy-church-int`

### Deployment Steps

1. **Authentication:**
   ```bash
   firebase login
   ```

2. **Project Selection:**
   ```bash
   firebase use the-wealthy-church-int
   ```

3. **Build the Application:**
   ```bash
   npm run build
   ```

4. **Deploy Rules & Indexes:**
   ```bash
   firebase deploy --only firestore,storage
   ```

5. **Deploy Frontend Web App:**
   ```bash
   firebase deploy --only hosting
   ```

---

## Administrator Guide

### Accessing the Admin Dashboard
1. Click **"Admin Portal"** in the top header or navigate to `#admin`.
2. Authenticate using your church admin email and password.
3. Default Roles:
   - **Super Admin:** Full system access, site settings, and user permissions management.
   - **Editor / Pastor:** Manage sermons, daily devotionals, events, and homepage content.
   - **Media Team:** Manage gallery images, live streams, and media uploads.

### Content Management Workflow
1. **Homepage Manager:** Update hero titles, theme scripture, welcome message, and feature toggles.
2. **Sermons & Devotionals:** Add new video messages, upload PDF study guides, or schedule daily devotionals.
3. **Events & Ministries:** Keep the congregation informed about upcoming services, conferences, and department meetings.
4. **Live Stream:** Set live YouTube video IDs before services and enable the live indicator.
5. **Contact Inbox & Prayer Requests:** View incoming prayer requests and contact form entries directly in the admin dashboard.

---

## Quality & Compliance Verification

- [x] **Zero Mock Services:** All modules write directly to Firestore and Firebase Storage.
- [x] **Role-Based Access Control:** Security rules enforce read/write bounds per role.
- [x] **SEO Optimized:** Sitemap, robots.txt, OpenGraph tags, and structured JSON-LD data included.
- [x] **Accessibility:** High contrast, semantic HTML, and clean focus indicators.
- [x] **Responsive Layout:** Tested across mobile, tablet, laptop, and desktop viewport sizes.
