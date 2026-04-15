# HSM Solution Tech Stack Documentation

## 📋 Overview

This document outlines the complete technology stack used in the HSM (Hardware Security Module) Solution prototype, including both the Business Portal and Custodian Provider interfaces. This tech stack is optimized for building scalable, secure, and maintainable SaaS applications with modern web technologies.

## 🏗️ Architecture Overview

The HSM Solution follows a **monorepo architecture** with two main applications:
- **HSM Business Portal** - Client-facing interface for business entities
- **HSM Custodian Provider** - Administrative interface for custodian services

Both applications share similar tech stacks but serve different user personas and use cases.

---

## 🚀 Core Technology Stack

### Frontend Framework & Runtime

| Technology | Version | Purpose | Notes |
|------------|---------|---------|-------|
| **Next.js** | `15.5.4` | React Framework | App Router, Server Components, Turbopack |
| **React** | `19.1.0` | UI Library | Latest stable with concurrent features |
| **TypeScript** | `^5` | Type Safety | Strict mode enabled |
| **Node.js** | `18+` | Runtime | Required for Next.js |

### Styling & UI

| Technology | Version | Purpose | Notes |
|------------|---------|---------|-------|
| **Tailwind CSS** | `^4` | Utility-first CSS | Custom design system |
| **@tailwindcss/forms** | `^0.5.10` | Form styling | Consistent form components |
| **@headlessui/react** | `^2.2.9` | Accessible components | Unstyled, accessible UI primitives |
| **Lucide React** | `^0.545.0` | Icon library | Modern, consistent icons |

### Development Tools

| Technology | Version | Purpose | Notes |
|------------|---------|---------|-------|
| **ESLint** | `^9` | Code linting | Next.js config with strict rules |
| **Turbopack** | Built-in | Build tool | Faster development builds |
| **clsx** | `^2.1.1` | Class utility | Conditional class names |

---

## 📁 Project Structure

### Recommended Folder Organization

```
hsm-solution/
├── documentation/           # Project documentation
├── hsm-business-portal/     # Business entity interface
│   ├── src/
│   │   ├── app/            # Next.js App Router pages
│   │   │   ├── (auth)/     # Authentication routes
│   │   │   ├── dashboard/  # Main dashboard
│   │   │   ├── wallet-management/
│   │   │   ├── transactions/
│   │   │   ├── approvals/
│   │   │   ├── reports/
│   │   │   ├── team/
│   │   │   ├── settings/
│   │   │   └── api/        # API routes
│   │   ├── components/     # Reusable components
│   │   │   ├── ui/         # Base UI components
│   │   │   ├── forms/      # Form components
│   │   │   ├── layout/     # Layout components
│   │   │   └── providers/  # Context providers
│   │   ├── types/          # TypeScript definitions
│   │   ├── services/       # Business logic services
│   │   ├── styles/         # Styling utilities
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/           # Utility functions
│   ├── public/            # Static assets
│   └── package.json
├── hsm-custodian-provider/ # Custodian interface
│   └── [similar structure]
└── README.md
```

---

## 🎨 Design System & Styling

### Color Palette

```typescript
// Primary Colors (Blue)
primary: {
  50: '#eff6ff',   // Lightest
  100: '#dbeafe',
  200: '#bfdbfe',
  300: '#93c5fd',
  400: '#60a5fa',
  500: '#3b82f6',   // Main brand color
  600: '#2563eb',
  700: '#1d4ed8',
  800: '#1e40af',
  900: '#1e3a8a',   // Darkest
}

// Semantic Colors
success: { 50-900 } // Green variants
warning: { 50-900 } // Yellow variants  
error: { 50-900 }   // Red variants
secondary: { 50-900 } // Gray variants
```

### Typography

```typescript
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],  // UI text
  mono: ['JetBrains Mono', 'monospace'],        // Code/addresses
}
```

### Spacing & Layout

```typescript
spacing: {
  '18': '4.5rem',   // Custom spacing
  '88': '22rem',    // Large containers
}

borderRadius: {
  'xl': '0.75rem',   // Standard radius
  '2xl': '1rem',     // Large radius
}

boxShadow: {
  'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
  'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
}
```

---

## 🧩 Component Architecture

### Base UI Components

| Component | Purpose | Location |
|-----------|---------|----------|
| `Button` | Standardized buttons | `/components/ui/Button.tsx` |
| `StatWidget` | Dashboard metrics | `/components/ui/StatWidget.tsx` |
| `WalletCard` | Wallet display cards | `/components/ui/WalletCard.tsx` |
| `ApprovalEventCard` | Approval workflow cards | `/components/ui/ApprovalEventCard.tsx` |

### Form Components

| Component | Purpose | Styling |
|-----------|---------|---------|
| Input Fields | Text inputs | `formStyles.input.base` |
| Select Dropdowns | Selection inputs | `formStyles.select.base` |
| Textareas | Multi-line text | `formStyles.textarea.base` |
| Labels | Field labels | `formStyles.label.base` |

### Layout Components

| Component | Purpose | Features |
|-----------|---------|----------|
| `BusinessLayout` | Main app layout | Sidebar, header, responsive |
| `Navigation` | Sidebar navigation | Sub-navigation support |
| `AuthWrapper` | Authentication guard | Route protection |

---

## 🔧 Development Configuration

### TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "strict": true,
    "noEmit": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Next.js Configuration

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  // Optimized for static prototypes
  output: 'export',           // Static export
  trailingSlash: true,         // SEO friendly URLs
  images: {
    unoptimized: true          // For static hosting
  }
};
```

### ESLint Configuration

```javascript
// eslint.config.mjs
export default [
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      'react-hooks/exhaustive-deps': 'warn'
    }
  }
];
```

---

## 📊 State Management Strategy

### Client State (React)

```typescript
// Local component state
const [filters, setFilters] = useState<FilterState>({});
const [isLoading, setIsLoading] = useState(false);

// Context for global state
const AuthContext = createContext<AuthState>({});
const ThemeContext = createContext<ThemeState>({});
```

### Data Fetching Pattern

```typescript
// Service-based data management
class WalletService {
  private static instance: WalletService;
  
  static getInstance(): WalletService {
    if (!WalletService.instance) {
      WalletService.instance = new WalletService();
    }
    return WalletService.instance;
  }
  
  async getWallets(): Promise<Wallet[]> {
    // Mock data for prototypes
    return mockWallets;
  }
}
```

---

## 🎯 Prototype-Specific Features

### Mock Data Management

```typescript
// Centralized mock data
export const mockWallets: HSMWallet[] = [
  // Realistic test data
];

export const mockTransactions: Transaction[] = [
  // Transaction history data
];

export const mockUsers: HSMUser[] = [
  // User management data
];
```

### Static Data Services

```typescript
// Service layer for data operations
export class TransactionService {
  getTransactions(filters?: TransactionFilters): Transaction[] {
    return mockTransactions.filter(/* filter logic */);
  }
  
  getTransactionStats(): TransactionStats {
    return calculateStats(mockTransactions);
  }
}
```

---

## 🚀 Build & Deployment

### Development Commands

```bash
# Development server with Turbopack
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Linting
npm run lint
```

### Static Export Configuration

```bash
# For static hosting (GitHub Pages, Netlify, Vercel)
npm run build
# Outputs to 'out/' directory
```

---

## 🔒 Security Considerations

### Authentication Flow

```typescript
// Middleware for route protection
export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token');
  const isAuthPage = request.nextUrl.pathname.startsWith('/auth');
  
  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }
}
```

### Input Validation

```typescript
// Type-safe form handling
interface WalletFormData {
  name: string;
  network: string;
  type: 'Hot' | 'Cold';
}

const validateWalletData = (data: unknown): WalletFormData => {
  // Validation logic
};
```

---

## 📱 Responsive Design

### Breakpoint Strategy

```css
/* Mobile-first approach */
.container {
  @apply px-4 sm:px-6 lg:px-8;
}

.grid {
  @apply grid-cols-1 sm:grid-cols-2 lg:grid-cols-3;
}
```

### Component Responsiveness

```typescript
// Responsive navigation
const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  return (
    <div className="lg:hidden">
      {/* Mobile menu */}
    </div>
    <div className="hidden lg:block">
      {/* Desktop menu */}
    </div>
  );
};
```

---

## 🧪 Testing Strategy (Future)

### Recommended Testing Stack

| Technology | Purpose | Implementation |
|------------|---------|----------------|
| **Jest** | Unit testing | Component logic |
| **React Testing Library** | Component testing | User interactions |
| **Cypress** | E2E testing | Full user journeys |
| **Storybook** | Component documentation | Design system |

---

## 📈 Performance Optimization

### Code Splitting

```typescript
// Lazy loading for heavy components
const HeavyChart = lazy(() => import('./HeavyChart'));

export function Dashboard() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyChart />
    </Suspense>
  );
}
```

### Image Optimization

```typescript
// Next.js Image component
import Image from 'next/image';

<Image
  src="/wallet-icon.svg"
  alt="Wallet"
  width={24}
  height={24}
  priority={false}
/>
```

---

## 🔄 Development Workflow

### Git Strategy

```bash
# Feature development
git checkout -b feature/wallet-management
git add .
git commit -m "feat: add wallet management interface"
git push origin feature/wallet-management
```

### Code Quality

```bash
# Pre-commit checks
npm run lint
npm run type-check
npm run build
```

---

## 📚 Additional Resources

### Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)

### Design Resources

- [Lucide Icons](https://lucide.dev/)
- [Headless UI Components](https://headlessui.com/)
- [Inter Font](https://rsms.me/inter/)

---

## 📐 Treasury App Look & Feel (Migration Reference)

This section documents the **visual elements and components** used in the Treasury App (Submissions / Buy & Sell Request flows). Use it to migrate the same look and feel into a new application (e.g. another React or Next.js app with Tailwind).

**Source stack (this app):** Vite, React, TypeScript, Tailwind CSS. No extra UI library; all styling is Tailwind utility classes.

### Global & Base

- **Page background:** `bg-gray-50 text-gray-900` on `body`.
- **Base CSS:** `@import "tailwindcss";` with `@layer base` for body styles.

### Color Palette (Tailwind)

| Role | Classes | Usage |
|------|---------|--------|
| **Primary (actions, active states)** | `indigo-600`, `indigo-700`, `indigo-50`, `indigo-800` | Tabs, filters, primary buttons, links, active pagination |
| **Neutrals** | `gray-50`–`gray-900` | Backgrounds, text, borders |
| **Pending / review** | `amber-50`, `amber-700`, `amber-400`, `amber-100`, `amber-800`, `amber-500` | Status badges (pending review, pending transaction) |
| **Processing** | `yellow-100`, `yellow-800`, `yellow-400` | Status badges (processing) |
| **Success** | `green-50`, `green-700`, `green-500`, `green-100` | Status badges (successful), risk-level pills |
| **Error / rejected** | `red-50`, `red-700`, `red-500` | Status badges (rejected), required asterisk, error messages |

### Typography

- **Page title:** `text-2xl font-bold text-gray-900`.
- **Breadcrumb / context:** `text-sm text-gray-500`.
- **Modal title:** `text-lg font-semibold text-gray-900`; subtitle `text-sm text-gray-500`.
- **Section labels (detail view):** `font-semibold text-gray-900` with value in `text-gray-700`.
- **Small labels (filters, forms):** `text-xs` or `text-sm font-semibold text-gray-900`.
- **Monospace (refs, hashes, addresses):** `text-xs font-mono text-gray-500` or `font-mono text-gray-900`; use `break-all` for long hashes.

### Page Layout

- **Main content:** `mx-auto max-w-6xl px-6 py-8`.
- **Breadcrumb line:** `text-sm text-gray-500` (e.g. "Transactions / Submissions").
- **Title row:** `mt-2 flex items-center justify-between` with `h1` as above.

### Tabs (e.g. Buy Request / Sell Request)

- **Container:** `mt-6 flex gap-6 border-b border-gray-200`.
- **Tab button:** `pb-3 text-sm`.
  - **Active:** `border-b-2 border-indigo-600 font-semibold text-indigo-600`.
  - **Inactive:** `text-gray-500`.

### Filter Bar

- **Wrapper:** `mt-6 flex flex-wrap items-center justify-between gap-4`.
- **Filter chips (status):** `rounded-md border px-3 py-2 text-xs font-medium`.
  - **Active:** `border-indigo-600 bg-white text-indigo-600`.
  - **Inactive:** `border-gray-200 bg-gray-100 text-gray-500`.
- **“All” chip:** Same pattern; typically aligned to the right of the status chips.
- **Date filter button:** Same base; when dates applied use `border-indigo-600 bg-indigo-50 text-indigo-700`; optional small “On” pill: `rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] text-white`.
- **Date dropdown panel:** `absolute right-0 top-full z-20 mt-1 min-w-[220px] rounded-lg border border-gray-200 bg-white p-3 shadow-lg`; overlay `fixed inset-0 z-10` for dismiss.
- **Secondary action (e.g. CSV):** `rounded-md border border-gray-300 bg-white px-3 py-2 text-xs text-gray-700 hover:bg-gray-50`.

### Data Tables

- **Container:** `overflow-hidden rounded-xl border border-gray-200 bg-white`.
- **Table:** `min-w-full divide-y divide-gray-100`.
- **Header:** `thead bg-gray-50 text-xs uppercase tracking-wider text-gray-500`; cells `px-4 py-3 text-left font-medium`.
- **Body:** `tbody divide-y divide-gray-100 text-sm text-gray-700`; rows `hover:bg-gray-50`; cells `px-4 py-4`.
- **Secondary line in a cell:** e.g. `text-gray-900` for main, `text-xs text-gray-500` for sub (e.g. wallet address).
- **Action cell button:** `rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50`.

### Status Badge Component

- **Structure:** `inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium` with a leading dot `h-2 w-2 rounded-full`.
- **Status → style map (use as reference for migration):**

| Status | Background | Text | Dot |
|--------|------------|------|-----|
| Pending Review L1/L2 | `bg-amber-50` | `text-amber-700` | `bg-amber-400` |
| Processing Transaction (L1/L2 or generic) | `bg-yellow-100` | `text-yellow-800` | `bg-yellow-400` |
| Pending Transaction (L1 or generic) | `bg-amber-100` | `text-amber-800` | `bg-amber-500` |
| Successful | `bg-green-50` | `text-green-700` | `bg-green-500` |
| Rejected | `bg-red-50` | `text-red-700` | `bg-red-500` |

- **Fallback:** If status is unknown, use the Pending Review L1 styles.

### Modals (Transaction Detail)

- **Overlay:** `fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4`.
- **Panel:** `flex max-h-[70vh] w-full max-w-[38.4rem] flex-col overflow-hidden rounded-xl bg-white shadow-xl` (Sell modal can use e.g. `max-w-[33.6rem]`).
- **Header:** `flex-shrink-0 items-start justify-between gap-4 p-6 pb-4`; title + subtitle on left; right: ref pill `rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600` and close `text-gray-400 hover:text-gray-600` (×).
- **Body (scrollable):** `min-h-0 flex-1 overflow-y-auto px-6 pb-6`.

**Modal content patterns:**

- **Highlight card (e.g. request amount):** `w-full rounded-lg border border-gray-200 p-4`; primary pill `rounded-full bg-indigo-700 px-2 py-1 text-xs text-white`; value `mt-3 text-xl font-semibold text-gray-900`; secondary line `text-xs font-mono text-gray-500`; optional pill e.g. risk: `rounded-full bg-green-100 px-2 py-1 text-xs text-green-700`.
- **Detail grid:** `mt-6 grid gap-4 text-sm text-gray-700 md:grid-cols-2`; each item: label `font-semibold text-gray-900`, value or link `text-indigo-600 hover:text-indigo-700`.
- **Summary block (e.g. process transaction summary):** `rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm`; rows with label `font-medium text-gray-500` and value `font-mono text-gray-900` or plain; use `break-all` for long hashes.

### Form Elements (inside modals or pages)

- **Label:** `text-sm font-semibold text-gray-900`; required: `<span className="text-red-500">*</span>`.
- **Input:** `w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none`.
- **Textarea:** Same as input, add `resize-y` and `rows={4}`.
- **Helper/error:** `mt-1 text-xs text-red-500`.
- **Password/hash visibility toggle:** Text link/button e.g. `text-xs` “Show” / “Hide” next to input; no icon required.
- **Select/dropdown:** Same border/radius/padding as input; `focus:border-indigo-500 focus:outline-none`.

### Buttons (in modals and toolbars)

- **Primary:** `rounded-md bg-indigo-700 px-4 py-2 text-sm text-white hover:bg-indigo-800`.
- **Secondary / outline:** `rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50`.
- **Two-button row:** `grid gap-3 md:grid-cols-2` with secondary on left, primary on right.

### Pagination

- **Container:** `mt-6 flex items-center justify-center gap-3 text-sm text-gray-500`.
- **Page button:** `rounded-md border border-gray-200 px-2 py-1 hover:bg-gray-100`.
- **Current page:** `rounded-md bg-indigo-700 px-3 py-1 text-white`.

### Optional Top Bar (e.g. Bank Portal)

- **Bar:** `border-b border-gray-200 bg-white`; inner `mx-auto flex max-w-6xl items-center justify-between px-6 py-4`.
- **Title:** `text-lg font-semibold text-gray-900`.
- **Pill (e.g. network):** `rounded-full bg-gray-900 px-3 py-1 text-white`; address `text-gray-500`.

### File / Component Mapping (this repo)

| Visual element | Source |
|----------------|--------|
| Page layout, tabs, filters, pagination | `src/pages/SubmissionsPage.tsx` |
| Status badges | `src/components/ui/StatusBadge.tsx` |
| Buy request table | `src/components/BuyRequestTable.tsx` |
| Sell request table | `src/components/RedeemRequestTable.tsx` |
| Buy request modal | `src/components/BuyRequestModal.tsx` |
| Sell request modal | `src/components/RedeemRequestModal.tsx` |
| Top bar | `src/components/layout/TopNavBar.tsx` |
| Base styles | `src/index.css` |

Copy or adapt these components and class names into the new app to preserve the same look and feel; adjust types and data as needed for the new domain.

---

## 🎯 Best Practices Summary

### For Static Prototypes

1. **Use Mock Data** - Centralized mock data for realistic demos
2. **Component Reusability** - Build reusable UI components
3. **Type Safety** - Leverage TypeScript for better DX
4. **Responsive Design** - Mobile-first approach
5. **Performance** - Optimize for fast loading

### For Production Readiness

1. **Authentication** - Implement proper auth flows
2. **API Integration** - Replace mock data with real APIs
3. **Error Handling** - Comprehensive error boundaries
4. **Testing** - Unit and integration tests
5. **Monitoring** - Error tracking and analytics

---

This tech stack provides a solid foundation for building modern, scalable web applications with excellent developer experience and user interface quality. The combination of Next.js, TypeScript, and Tailwind CSS creates a powerful development environment that supports rapid prototyping while maintaining production-ready code quality.
