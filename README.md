# PrudentBit Patient Management System

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A modern, responsive patient management dashboard built with Next.js, TypeScript, and TailwindCSS.

[Live Demo](https://prudentbit-patient-management.vercel.app) · [Report Bug](https://github.com/prudentbit/patient-management/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Architecture Decisions](#-architecture-decisions)
- [Performance Optimizations](#-performance-optimizations)
- [Deployment](#-deployment)
- [Author](#-author)

---

## 🎯 Overview

PrudentBit Patient Management System is a comprehensive healthcare dashboard that enables efficient management of patient records. Built as part of a frontend developer assessment, this application demonstrates modern React patterns, TypeScript best practices, and responsive design principles.

### Key Highlights

- **1000+ Patient Records** with real-time search and filtering
- **Dual View Modes** - Switch between card and table layouts
- **Server-Side Pagination** - Efficient data handling with customizable page sizes
- **Persistent State** - User preferences saved to localStorage
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices

---

## ✨ Features

### Core Requirements ✅

| Feature | Status | Description |
|---------|--------|-------------|
| Local API Endpoint | ✅ | REST API with Next.js Route Handlers |
| Pagination | ✅ | Server-side pagination with limit/offset |
| Search | ✅ | Real-time search across patient fields |
| Filtering | ✅ | Filter by medical issue and age range |
| Sorting | ✅ | Sort by name, age, ID (asc/desc) |
| Card View | ✅ | Grid-based card layout |

### Bonus Features ✅

| Feature | Status | Description |
|---------|--------|-------------|
| Row/Table View | ✅ | Alternative table-based layout |
| Debounced Search | ✅ | 300ms debounce for optimized API calls |
| Responsive Design | ✅ | Mobile-first responsive layout |
| Loading States | ✅ | Skeleton loaders and animations |
| Error Handling | ✅ | Comprehensive error states and recovery |
| View Persistence | ✅ | User preferences saved to localStorage |

### Additional Enhancements

- **Statistics Dashboard** - Real-time stats for total patients, average age, medical issues
- **Age Range Slider** - Visual age filtering with min/max controls
- **Avatar Fallbacks** - Initials-based avatars when images fail
- **Accessibility** - WCAG compliant with proper focus management
- **Print Styles** - Optimized styles for printing patient lists
- **Reduced Motion** - Respects user's motion preferences

---

## 🛠 Tech Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| [Next.js](https://nextjs.org/) | 15.3.3 | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type-safe JavaScript |
| [TailwindCSS](https://tailwindcss.com/) | 4.x | Utility-first CSS framework |
| [React](https://react.dev/) | 19.x | UI component library |

### Additional Libraries

| Library | Purpose |
|---------|---------|
| [Lucide React](https://lucide.dev/) | Modern icon library |
| [clsx](https://github.com/lukeed/clsx) | Conditional class names |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Merge Tailwind classes |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or **yarn** 1.22+ or **pnpm** 8.x

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/prudentbit/patient-management.git
cd patient-management
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Start the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code quality |

---

## 📁 Project Structure

```
prudentbit-patient-management/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── api/
│   │   │   └── patients/
│   │   │       └── route.ts      # REST API endpoint
│   │   ├── globals.css           # Global styles & animations
│   │   ├── layout.tsx            # Root layout with metadata
│   │   └── page.tsx              # Main dashboard page
│   │
│   ├── components/               # React components
│   │   ├── EmptyState.tsx        # Empty/error state display
│   │   ├── Header.tsx            # App header with logo
│   │   ├── Pagination.tsx        # Pagination controls
│   │   ├── PatientCard.tsx       # Card view component
│   │   ├── PatientRow.tsx        # Row/table view component
│   │   ├── PatientSkeleton.tsx   # Loading skeleton components
│   │   ├── SearchAndFilter.tsx   # Search & filter controls
│   │   ├── StatsCards.tsx        # Statistics dashboard
│   │   ├── ViewToggle.tsx        # Card/table view toggle
│   │   └── index.ts              # Component exports
│   │
│   ├── data/
│   │   └── patients.json         # Patient data (1000 records)
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── usePatientData.ts     # Patient data management
│   │   └── index.ts              # Hook exports
│   │
│   ├── lib/                      # Utilities & constants
│   │   ├── constants.ts          # App configuration
│   │   └── utils.ts              # Helper functions
│   │
│   └── types/                    # TypeScript definitions
│       ├── patient.ts            # Patient-related types
│       └── index.ts              # Type exports
│
├── public/                       # Static assets
├── .eslintrc.json               # ESLint configuration
├── next.config.ts               # Next.js configuration
├── package.json                 # Project dependencies
├── tailwind.config.ts           # TailwindCSS configuration
└── tsconfig.json                # TypeScript configuration
```

---

## 📡 API Documentation

### Endpoint

```
GET /api/patients
```

### Query Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Current page number |
| `limit` | number | 12 | Items per page (max: 100) |
| `search` | string | - | Search term for name/ID/issue |
| `medicalIssue` | string | - | Filter by medical issue |
| `minAge` | number | 0 | Minimum age filter |
| `maxAge` | number | 100 | Maximum age filter |
| `sortBy` | string | patient_id | Sort field (patient_id, patient_name, age) |
| `sortOrder` | string | asc | Sort direction (asc, desc) |

### Response Format

```typescript
{
  success: boolean;
  data: Patient[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: {
    search: string;
    medicalIssue: string;
    minAge: number;
    maxAge: number;
    sortBy: string;
    sortOrder: string;
  };
}
```

### Example Request

```bash
curl "http://localhost:3000/api/patients?page=1&limit=10&search=john&medicalIssue=fever&sortBy=age&sortOrder=desc"
```

---

## 🏗 Architecture Decisions

### 1. Next.js App Router

**Decision**: Use Next.js 15 with App Router instead of Pages Router.

**Rationale**:
- Server Components for improved performance
- Built-in API routes with Route Handlers
- Modern React patterns (Suspense, Streaming)
- Better SEO with metadata API
- Future-proof architecture

### 2. TypeScript Strict Mode

**Decision**: Enable strict TypeScript configuration.

**Rationale**:
- Catch errors at compile time
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring
- Improved team collaboration

### 3. Component Architecture

**Decision**: Implement atomic design with memoized components.

**Rationale**:
- `React.memo()` prevents unnecessary re-renders
- Separation of concerns (container/presentational)
- Reusable, testable components
- Clear component boundaries

### 4. Custom Hooks for State Management

**Decision**: Use custom hooks instead of external state libraries.

**Rationale**:
- No additional dependencies (Redux, Zustand)
- Simpler mental model
- Built-in React features (useState, useEffect, useCallback)
- Easier testing and debugging
- Sufficient for application complexity

### 5. Server-Side Filtering & Pagination

**Decision**: Process filtering and pagination on the server.

**Rationale**:
- Reduced client-side data transfer
- Scalable for larger datasets
- Consistent API contract
- Better for SEO if needed

### 6. Debounced Search

**Decision**: Implement 300ms debounce for search input.

**Rationale**:
- Reduces API calls during typing
- Improves perceived performance
- Prevents rate limiting issues
- Better user experience

---

## ⚡ Performance Optimizations

### 1. Component Memoization

```typescript
export const PatientCard = memo(function PatientCard({ patient }: Props) {
  // Component only re-renders when patient prop changes
});
```

### 2. Debounced API Calls

```typescript
const debouncedSearch = useCallback(
  debounce((term: string) => {
    setSearchTerm(term);
  }, DEBOUNCE.SEARCH_DELAY),
  []
);
```

### 3. Optimized Re-renders

- Used `useCallback` for stable function references
- Implemented `useMemo` for computed values
- Avoided inline object/array creation in JSX

### 4. Image Optimization

- Fallback avatars with initials
- Lazy loading for images below the fold
- Error handling for broken image URLs

### 5. CSS Performance

- TailwindCSS for minimal CSS bundle
- CSS custom properties for theming
- Hardware-accelerated animations

---

## 🌐 Deployment

### Vercel (Recommended)

1. **Push to GitHub**

```bash
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy automatically

### Manual Deployment

1. **Build the application**

```bash
npm run build
```

2. **Start production server**

```bash
npm run start
```

---

## 📝 Assignment Compliance

### Requirements Checklist

- [x] Next.js with TypeScript
- [x] TailwindCSS for styling
- [x] Local API endpoint from JSON file
- [x] Server-side pagination with limit/offset
- [x] Search functionality
- [x] Filter by at least 2 fields
- [x] Sort by at least 2 fields
- [x] Card-based display view
- [x] Row-based display view (Bonus)
- [x] Debounced search (Bonus)
- [x] Responsive design (Bonus)
- [x] Proper error handling
- [x] Loading states
- [x] TypeScript typing
- [x] Clean, maintainable code
- [x] README documentation

---

## 👤 Author

**Badal Kumar Sharma**

Frontend Developer Assessment for PrudentBit

---

## �� License

This project is licensed under the MIT License.

---

<div align="center">

Built with ❤️ using Next.js, TypeScript, and TailwindCSS

</div>
