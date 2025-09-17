# Demo Projects Collection

This repository contains three web application demos built with React and TypeScript, showcasing different business models and technical capabilities.

## 🚀 Projects Overview

### 1. PixelForge - Digital Product Studio
A comprehensive digital product studio platform that streamlines the entire product development lifecycle.

**Features:**
- Project status tracking (Define/Design/Deliver phases)
- User research & evidence management
- Prototype testing & validation results
- Development roadmap planning
- Interactive dashboard with KPIs

**Tech Stack:** React, TypeScript, Tailwind CSS

**Live Demo:** [PixelForge Demo](https://your-netlify-link-here)

### 2. AutoParts Hub - Automotive Parts Marketplace
A B2B automotive parts trading platform connecting repairers with suppliers through transparent RFP bidding.

**Features:**
- RFP (Request for Proposal) creation & management
- Blind bidding system for suppliers
- Real-time bidding status with countdown timers
- Comprehensive audit logging
- Role-based access (Repairer/Supplier views)

**Tech Stack:** React, TypeScript, Custom CSS

**Live Demo:** [AutoParts Hub Demo](https://your-netlify-link-here)

### 3. FaithConnect - Church Management Platform
An all-in-one church management platform facilitating digital giving, event management, and community engagement.

**Features:**
- Secure donation processing with multiple payment options
- Event management & check-in system
- Administrative dashboard with analytics
- Community engagement tracking
- Giving impact visualization

**Tech Stack:** React, TypeScript, Custom CSS

**Live Demo:** [FaithConnect Demo](https://lustrous-moxie-6d6b16.netlify.app/)

## 🛠️ Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

1. Clone the repository:
```bash
git clone https://github.com/yourusername/demo-projects.git
cd demo-projects
```

2. Install dependencies for all projects:
```bash
# For PixelForge
cd octave-demo
npm install

# For AutoParts Hub
cd ../partstrader-demo
npm install

# For FaithConnect
cd ../pushpay-demo
npm install
```

3. Run individual projects:
```bash
# In each project directory
npm start
```

The applications will be available at:
- PixelForge: http://localhost:3000
- AutoParts Hub: http://localhost:3001
- FaithConnect: http://localhost:3002

### Building for Production

```bash
# In each project directory
npm run build
```

## 📁 Project Structure

```
demo-projects/
├── octave-demo/          # PixelForge - Digital Product Studio
├── partstrader-demo/     # AutoParts Hub - Parts Marketplace
├── pushpay-demo/         # FaithConnect - Church Platform
├── .gitignore
└── README.md
```

## 🎯 Demo Purpose

These applications demonstrate:
- Modern React/TypeScript development practices
- Responsive design and user experience
- Different business model implementations
- Component-based architecture
- State management and data flow
- Form handling and validation
- Dashboard and analytics interfaces

## 🚀 Deployment

All projects are deployed on Netlify and can be accessed via the live demo links above. Each project includes build configurations optimized for production deployment.

## 📝 Notes

- All data used in these demos is fake/mock data for demonstration purposes
- The payment processing in FaithConnect is simulated (no real transactions)
- The bidding system in AutoParts Hub uses local state (no real backend)
- Projects are designed for mobile-first responsive experience

## 🔧 Technologies Used

- **Frontend:** React 18, TypeScript
- **Styling:** Tailwind CSS (PixelForge), Custom CSS with modern effects
- **Build Tool:** Create React App
- **Deployment:** Netlify
- **Version Control:** Git

---

*Built for demonstration and portfolio purposes*