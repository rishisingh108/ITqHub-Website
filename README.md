# 🎓 ITQHub — Best IT Training Institute

<div align="center">

![ITQHub](https://img.shields.io/badge/ITQHub-IT%20Training-4f46e5?style=for-the-badge&logo=graduation-cap)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**🚀 #1 IT Training Institute in Hyderabad**

[🌐 Live Demo](https://itqhub-website.vercel.app) • [📧 Contact](mailto:info@itqhub.com) • [📱 Book Free Demo](https://itqhub-website.vercel.app/demo)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Pages](#-pages)
- [Courses](#-courses)
- [Getting Started](#-getting-started)
- [Folder Structure](#-folder-structure)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 About

ITQHub is Hyderabad's #1 IT Training Institute. This is the official frontend website built with **React + Vite**, featuring a complete course catalog, enrollment system, demo booking, and more.

> Join 5000+ students who transformed their careers with hands-on training, real projects, and 100% placement support.

### 📊 Key Stats
| Metric | Value |
|--------|-------|
| Students Placed | 5,000+ |
| Placement Rate | 98% |
| Hiring Partners | 200+ |
| Expert Trainers | 50+ |
| Years Experience | 8+ |
| Live Projects | 15+ |

---

## 🌐 Live Demo

🔗 **[https://itqhub-website.vercel.app](https://itqhub-website.vercel.app)**

---

## ✨ Features

- 🏠 **Landing Page** — Hero section with real photo background, stats card, trending courses
- 📚 **11 Courses** — Complete curriculum from PDF with accordion-style modules
- 🔍 **Course Detail Page** — Full course structure, pricing, enroll button
- 👤 **Authentication** — Login & Register pages
- 📅 **Demo Booking** — Book free demo class form
- 📞 **Contact Page** — Contact form with location details
- ℹ️ **About Page** — Mission, vision, approach
- 📱 **Responsive Design** — Works on all devices
- 🎨 **Blue Theme** — Professional navy blue (#1a3c6e) color scheme
- ⚡ **Fast Loading** — Vite build optimization

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18.x | Frontend Framework |
| **Vite** | 5.x | Build Tool |
| **React Router DOM** | 6.x | Client-side Routing |
| **JavaScript (ES6+)** | - | Programming Language |
| **CSS-in-JS** | - | Styling (Inline Styles) |
| **Unsplash** | - | Course Images |
| **Vercel** | - | Deployment |

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, stats, courses |
| Courses | `/courses` | All 11 courses listing |
| Course Detail | `/courses/:id` | Full curriculum + enroll |
| About | `/about` | About ITQHub |
| Contact | `/contact` | Contact form |
| Demo | `/demo` | Book free demo |
| Login | `/login` | User login |

---

## 📚 Courses

| # | Course | Category | Duration | Price |
|---|--------|----------|----------|-------|
| 1 | Data Analyst | Data Science | 4 Months | ₹18,000 |
| 2 | Data Science & Gen AI | Data Science | 6 Months | ₹24,000 |
| 3 | Java Full Stack Development | Development | 5 Months | ₹22,000 |
| 4 | Salesforce Training | Cloud CRM | 3 Months | ₹16,000 |
| 5 | ServiceNow Training | ITSM | 3 Months | ₹14,000 |
| 6 | Full Stack Web (MERN) | Development | 6 Months | ₹28,000 |
| 7 | AWS Cloud | Cloud | 3 Months | ₹14,000 |
| 8 | DevOps with Docker & K8s | DevOps | 3 Months | ₹16,000 |
| 9 | Digital Marketing | Marketing | 2 Months | ₹8,000 |
| 10 | Data Science & ML | Data Science | 4 Months | ₹18,000 |
| 11 | Java Full Stack with Spring Boot | Development | 5 Months | ₹22,000 |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:
- **Node.js** v18+ → [Download](https://nodejs.org)
- **npm** v9+
- **Git** → [Download](https://git-scm.com)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YourUsername/itqhub-frontend.git

# 2. Go into the project directory
cd itqhub-frontend

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Folder Structure

```
itqhub-website/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── hero.png
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky navbar with logo
│   │   ├── Hero.jsx          # Hero section with bg image
│   │   ├── Stats.jsx         # Stats cards + companies
│   │   ├── Courses.jsx       # Home page course cards
│   │   ├── WhyUs.jsx         # Why choose us section
│   │   ├── HowItWorks.jsx    # 4-step journey
│   │   ├── Testimonials.jsx  # Student reviews
│   │   ├── FAQ.jsx           # Accordion FAQ
│   │   ├── CTA.jsx           # Call to action banner
│   │   └── Footer.jsx        # Footer with links
│   ├── pages/
│   │   ├── CoursesPage.jsx       # All courses
│   │   ├── CourseDetailPage.jsx  # Course curriculum
│   │   ├── AboutPage.jsx         # About ITQHub
│   │   ├── ContactPage.jsx       # Contact form
│   │   ├── DemoPage.jsx          # Book demo
│   │   └── LoginPage.jsx         # Login
│   ├── courseData.js         # All 11 courses data
│   ├── App.jsx               # Routes & layout
│   ├── App.css               # App styles
│   ├── index.css             # Global styles
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🔧 Environment Variables

No environment variables required for frontend currently.

When backend is integrated, create `.env` file:

```env
VITE_API_URL=https://your-backend-url.com/api
VITE_RAZORPAY_KEY=your_razorpay_key
```

---

## 🚢 Deployment

### Deploy on Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Live URL:** https://itqhub-website.vercel.app

### Deploy on Hostinger

1. Run `npm run build`
2. Upload `dist/` folder to Hostinger File Manager
3. Point domain to `dist/index.html`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

```bash
# 1. Fork the repository
# 2. Create your feature branch
git checkout -b feature/AmazingFeature

# 3. Commit your changes
git commit -m "Add AmazingFeature"

# 4. Push to branch
git push origin feature/AmazingFeature

# 5. Open a Pull Request
```

---

## 📞 Contact ITQHub

| Platform | Details |
|----------|---------|
| 📍 Address | Hyderabad, Telangana, India – 500 072 |
| 📞 Phone | +91 98765 43210 |
| ✉️ Email | info@itqhub.com |
| 🌐 Website | www.itqhub.com |
| ⏰ Hours | Mon – Sat: 9:00 AM – 7:00 PM |

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

**Made with RIshi Singh**

⭐ **Star this repo if you found it helpful!** ⭐

</div>
