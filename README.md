# EduLearn Frontend - Online Course Management System

This is the production-ready frontend for the Online Course Management System, built using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Visualization**: Recharts (for platform analytics dashboards)
- **Authentication**: Better Auth (with real MongoDB integration)

---

## Core Features & Realized Requirements

### 1. Landing Page (Home)
- **Sticky Navbar**: Responsive header containing 4 routes when logged out (Home, Explore, About, Contact) and 6 routes when logged in (Home, Explore, Add Course, Manage Courses, About, Contact).
- **Hero Section**: 65% screen height (`h-[65vh]`) containing an automated sliding carousel/slider, fade-in/slide-in text animations, Call-To-Action (CTA) buttons, and an interactive stats panel switcher. Included is a bouncing down-arrow for an organic visual flow to the next section.
- **7 Meaningful Sections**:
  1. Hero Slider Section
  2. Interactive Stats Switcher
  3. Recharts Analytics Dashboard (Platform Activity)
  4. Popular Categories Grid
  5. Benefits & Value Proposition
  6. Successful Graduate Testimonials
  7. Interactive Accordion FAQ Section
- **Footer**: Working links, socials, and contact information.

### 2. Listing & Explore Page
- Fully integrated search bar matching title/description.
- Dual filtering fields: **Category** selector + **Max Price Range** slider.
- High-contrast sorting options (Default, Price: Low to High, Price: High to Low, Title: A to Z).
- Full page pagination with Next/Previous controls matching backend server limits.
- Breathtaking **Skeleton Loader** animation showing during API calls.
- Unified course cards (same size, height, and border radius) displayed in a 4-column row layout on desktops.

### 3. Course Details Page
- Publicly accessible page (`/courses/[id]`) showing high-res image, rating, enrolled student counts, duration, and detailed full syllabus description.
- Smart **Related Courses** section showcasing alternative courses from the same category.

### 4. Authentication System
- Clean login and registration pages with input validation and inline warning indicators.
- **Demo Login**: Immediate auto-fill credentials login making testing seamless.

### 5. Protected Pages (Path Rewrites)
- **Add Course** (`/items/add` or `/add-course`): Requires auth. Custom form with validation for Title, Category, Price, Image URL, Short Description, and Full Description.
- **Manage Courses** (`/items/manage` or `/manage-courses`): Requires auth. Premium glassmorphic table listing all courses, with View and Delete actions. Uses custom built-in confirmation dialogs and sliding toasts instead of native browser popups.

---

## Setup & Local Installation

### Prerequisites
Make sure you have Node.js installed on your system.

### Installation
1. Navigate to the `client-site` directory:
   ```bash
   cd client-site
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```env
   BETTER_AUTH_SECRET=your_better_auth_secret
   BETTER_AUTH_URL=http://localhost:3000
   DATABASE_URL=your_mongodb_connection_string
   ```
4. Start the Next.js development server:
   ```bash
   npm run dev
   ```

---

## Vercel Deployment
To deploy to Vercel, push to GitHub and import the `client-site` directory. Configure the environment variables (`DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` pointing to your Vercel domain).
