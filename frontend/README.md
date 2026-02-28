# My App - Frontend UI

A modern, responsive web application built with **Next.js 15**, **Semantic HTML5**, **Tailwind CSS**, and **Flexbox layouts** with a mobile-first approach.

## ✨ Features

- ✅ **Semantic HTML5** - Proper semantic landmarks and elements for better accessibility
- ✅ **Tailwind CSS v3** - Utility-first CSS framework for rapid development
- ✅ **Flexbox Layouts** - Modern flexible box layouts for all components
- ✅ **Mobile-Responsive** - Mobile-first responsive design using Tailwind breakpoints
- ✅ **Next.js 15** - Latest Next.js App Router with TypeScript
- ✅ **Component-Based** - Reusable React components with proper typing
- ✅ **Dark Mode** - Built-in dark mode support with Tailwind
- ✅ **Performance Optimized** - Static generation and optimization enabled

## 📦 Project Structure

```
frontend/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with Header & Footer
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles & Tailwind imports
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── features/
│   │   └── page.tsx         # Features page
│   └── contact/
│       └── page.tsx         # Contact form page
├── components/               # Reusable React components
│   ├── Header.tsx           # Navigation header with mobile menu
│   ├── Footer.tsx           # Site footer with links
│   ├── Button.tsx           # Reusable button component
│   ├── Card.tsx             # Reusable card component
│   └── Container.tsx        # Max-width container wrapper
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind CSS configuration
├── postcss.config.mjs       # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── package.json             # Project dependencies
└── .gitignore              # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Navigate to frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run development server:**

   ```bash
   npm run dev
   ```

4. **Open browser:**
   - Visit `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 📱 Responsive Design

The application uses Tailwind CSS breakpoints for responsive design:

- **Default (mobile)** - `<640px` - Single column layouts
- **Small (sm)** - `≥640px` - Adjustments for larger phones
- **Medium (md)** - `≥768px` - 2 column layouts, horizontal navigation
- **Large (lg)** - `≥1024px` - 3+ column layouts
- **Extra Large (xl)** - `≥1280px` - Wide layouts

Examples in the codebase:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 column on mobile, 2 on tablet (md), 3 on desktop (lg) */}
</div>
```

## 🎨 Semantic HTML5

All pages use proper semantic markup:

- `<header>` - Navigation and branding
- `<nav>` - Navigation links
- `<main>` - Primary content
- `<section>` - Thematic content groups
- `<article>` - Independent content blocks
- `<footer>` - Site footer
- Proper `<h1>-<h6>` heading hierarchy

## 🎯 Tailwind CSS Customization

### Key Classes Used

**Layout & Spacing:**

- `.container-fluid` - Responsive max-width container
- `flex` - Flexbox enabling
- `flex-col`, `flex-row` - Column/row layout
- `gap-*` - Spacing between flex items
- `px-*`, `py-*` - Padding utilities
- `mx-auto` - Horizontal centering

**Responsive:**

- `sm:`, `md:`, `lg:`, `xl:` - Breakpoint prefixes
- Example: `md:flex-row` - Flex row on medium screens and up

**Components:**

- `.btn-primary`, `.btn-secondary` - Button styles
- `.card` - Card component style
- `.section-title` - Large section headings

### Custom Configuration

Edit `tailwind.config.ts` to customize:

- Colors
- Fonts
- Spacing scale
- Responsive breakpoints
- Plugins

## 📋 Pages

### Home (`/`)

- Hero section with call-to-action
- Feature highlights with cards
- CTA section

### Features (`/features`)

- Grid of feature cards
- Responsive grid (1 column → 3 columns)

### About (`/about`)

- Company information
- Team member cards
- Core values section

### Contact (`/contact`)

- Contact form with validation
- Contact information cards
- Responsive layout

## 🧩 Reusable Components

### Button

```tsx
<Button variant="primary" size="md">
  Click Me
</Button>
// Variants: primary, secondary, outline
// Sizes: sm, md, lg
```

### Card

```tsx
<Card className="custom-class">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

### Container

```tsx
<Container as="section">Centered max-width content</Container>
```

## 🔧 Development

### Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## ✅ Best Practices Implemented

- ✅ **Type Safety** - Full TypeScript support
- ✅ **Accessibility** - Semantic HTML, ARIA labels, alt text
- ✅ **Mobile First** - Default mobile styles, progressive enhancement
- ✅ **Performance** - Static generation, image optimization
- ✅ **SEO** - Meta tags, semantic HTML, proper structure
- ✅ **Code Organization** - Component-based architecture
- ✅ **Responsive Images** - Proper image handling
- ✅ **Form Accessibility** - Proper labels and ARIA attributes

## 📚 Flexbox Examples

### Centered Hero Section

```tsx
<div className="flex flex-col items-center justify-center gap-6 py-20">
  {/* Centered vertically and horizontally */}
</div>
```

### Responsive Grid (Flex)

```tsx
<div className="flex flex-col md:flex-row gap-6">
  {/* Stacked on mobile, side-by-side on desktop */}
</div>
```

### Hamburger Menu (Flex)

```tsx
<button className="flex flex-col gap-1.5">
  <span></span>
  <span></span>
  <span></span>
</button>
```

## 🌓 Dark Mode

Dark mode is supported throughout using Tailwind's `dark:` prefix:

```tsx
<div className="bg-white dark:bg-slate-900 text-black dark:text-white">
  Content that adapts to dark mode
</div>
```

## 📖 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [Semantic HTML](https://developer.mozilla.org/en-US/docs/Glossary/Semantics)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Clear Build Cache

```bash
rm -rf .next node_modules
npm install
npm run build
```

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Alternative Platforms

- Netlify
- GitHub Pages
- AWS Amplify
- DigitalOcean

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Development Notes

- **Component Library**: Custom reusable components in `/components`
- **Styling Strategy**: Utility-first with Tailwind CSS
- **Layout System**: Flexbox throughout, CSS Grid via Tailwind
- **Responsive Approach**: Mobile-first breakpoints
- **Type System**: Full TypeScript coverage
- **State Management**: React hooks for local state

---

**Built with ❤️ using Next.js, Tailwind CSS, and Semantic HTML5**
