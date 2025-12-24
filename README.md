# Justadmin Dashboard - Acorn Globus Assignment

A pixel-perfect recreation of the Justadmin financial dashboard design for the Full Stack Developer Intern position at Acorn Globus.

## 🎨 Design Features

This dashboard implementation includes:

- **Dark Theme UI** with carefully crafted color palette
- **Responsive Layout** optimized for desktop (1280px+) with mobile responsiveness
- **Interactive Components** with smooth hover effects and micro-animations
- **Data Visualizations** using Recharts library
  - Bar chart for overall sales tracking
  - Donut chart for earnings breakdown
- **Modern UI Elements**
  - Metric cards with gradient backgrounds
  - Invoice table with hover states
  - Recent activity feed with gradient avatars
  - Icon-based navigation sidebar
  - User profile section with notifications

## 🛠️ Tech Stack

- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Recharts** - Composable charting library

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## 🏗️ Project Structure

```
Assignment1/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Navigation sidebar with icons
│   │   ├── Header.jsx            # Top header with user profile
│   │   ├── HeroSection.jsx       # Welcome section with CTAs
│   │   ├── MetricCards.jsx       # Financial metric cards
│   │   ├── Charts.jsx            # Sales and earnings charts
│   │   └── BottomSection.jsx     # Invoice table & activity feed
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles with Tailwind
├── index.html                    # HTML entry point
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── vite.config.js                # Vite configuration
└── package.json                  # Project dependencies
```

## 🎯 Key Implementation Details

### Color Palette
- **Primary Background**: `#0B0E14` (dark-primary)
- **Secondary Background**: `#121826` (dark-secondary)
- **Accent Blue**: `#4B7BFF` (accent-blue)
- **Text Primary**: `#FFFFFF`
- **Text Secondary**: `#A0AEC0`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700, 800

### Responsive Design
- Desktop-first approach optimized for 1280px+ screens
- Grid layouts that adapt to smaller screens
- Mobile-responsive navigation and card layouts

### Micro-interactions
- Smooth hover effects on cards and buttons
- Ripple effect on primary buttons
- Custom scrollbar styling
- Transition animations on all interactive elements

## 📱 Responsive Breakpoints

- **Desktop**: 1280px and above (primary target)
- **Tablet**: 768px - 1279px
- **Mobile**: Below 768px

## 🚀 Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

To preview the production build:

```bash
npm run preview
```

## ✨ Features Implemented

- ✅ Pixel-perfect layout matching the design
- ✅ Custom color scheme with dark theme
- ✅ Interactive charts with tooltips
- ✅ Hover states and animations
- ✅ Responsive grid layouts
- ✅ Custom icons and gradients
- ✅ Clean, well-structured code
- ✅ SEO-friendly HTML structure
- ✅ Modern font integration (Inter)
- ✅ Accessible UI components

## 📝 Notes

This project demonstrates:
- Strong attention to detail in UI implementation
- Ability to translate designs into clean, maintainable code
- Understanding of modern React patterns and best practices
- Proficiency with Tailwind CSS and component-based architecture
- Knowledge of data visualization libraries

## 👨‍💻 Developer

Created as part of the Full Stack Developer Intern application for Acorn Globus.

---

**Note**: This assignment focuses on frontend development skills. The dashboard uses mock data for demonstration purposes.
