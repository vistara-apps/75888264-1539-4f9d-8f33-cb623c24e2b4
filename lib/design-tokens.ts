// Design tokens for SavvyJar - Visual Crypto Savings Co-pilot

export const colors = {
  // Primary colors
  primary: {
    50: 'hsl(200, 80%, 95%)',
    100: 'hsl(200, 80%, 90%)',
    200: 'hsl(200, 80%, 80%)',
    300: 'hsl(200, 80%, 70%)',
    400: 'hsl(200, 80%, 60%)',
    500: 'hsl(200, 80%, 50%)', // Primary
    600: 'hsl(200, 80%, 40%)',
    700: 'hsl(200, 80%, 30%)',
    800: 'hsl(200, 80%, 20%)',
    900: 'hsl(200, 80%, 10%)',
  },
  // Accent colors
  accent: {
    50: 'hsl(45, 100%, 95%)',
    100: 'hsl(45, 100%, 90%)',
    200: 'hsl(45, 100%, 80%)',
    300: 'hsl(45, 100%, 70%)',
    400: 'hsl(45, 100%, 60%)',
    500: 'hsl(45, 100%, 50%)', // Accent
    600: 'hsl(45, 100%, 40%)',
    700: 'hsl(45, 100%, 30%)',
    800: 'hsl(45, 100%, 20%)',
    900: 'hsl(45, 100%, 10%)',
  },
  // Background colors
  background: {
    DEFAULT: 'hsl(210, 70%, 5%)', // Bg
    surface: 'hsl(210, 70%, 10%)', // Surface
    card: 'hsl(210, 70%, 12%)',
    overlay: 'hsl(210, 70%, 15%)',
  },
  // Text colors
  text: {
    primary: 'hsl(0, 0%, 95%)', // Text Primary
    secondary: 'hsl(0, 0%, 70%)', // Text Secondary
    muted: 'hsl(0, 0%, 50%)',
    disabled: 'hsl(0, 0%, 40%)',
  },
  // Status colors
  success: {
    50: 'hsl(142, 76%, 95%)',
    500: 'hsl(142, 76%, 45%)',
    600: 'hsl(142, 76%, 35%)',
  },
  warning: {
    50: 'hsl(38, 92%, 95%)',
    500: 'hsl(38, 92%, 50%)',
    600: 'hsl(38, 92%, 40%)',
  },
  error: {
    50: 'hsl(0, 84%, 95%)',
    500: 'hsl(0, 84%, 60%)',
    600: 'hsl(0, 84%, 50%)',
  },
}

export const typography = {
  display: 'text-5xl font-extrabold',
  heading: 'text-2xl font-bold',
  subheading: 'text-xl font-semibold',
  body: 'text-base leading-7',
  caption: 'text-sm text-secondary',
  label: 'text-sm font-medium',
}

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
}

export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '24px',
  full: '9999px',
}

export const shadows = {
  card: '0 4px 12px hsla(0, 0%, 0%, 0.15)',
  modal: '0 16px 32px hsla(0, 0%, 0%, 0.25)',
  button: '0 2px 8px hsla(0, 0%, 0%, 0.1)',
  elevated: '0 8px 24px hsla(0, 0%, 0%, 0.2)',
}

export const animations = {
  duration: {
    fast: '100ms',
    base: '200ms',
    slow: '400ms',
  },
  easing: 'ease-out',
}

// Component variants
export const componentVariants = {
  goalCard: {
    active: 'border-primary-500 bg-primary-500/10',
    completed: 'border-success-500 bg-success-500/10',
    shared: 'border-accent-500 bg-accent-500/10',
  },
  progressRing: {
    goal: 'stroke-primary-500',
    streak: 'stroke-accent-500',
  },
  achievementBadge: {
    bronze: 'bg-amber-600',
    silver: 'bg-gray-400',
    gold: 'bg-yellow-500',
    nft: 'bg-gradient-to-r from-purple-500 to-pink-500',
  },
}

// Layout constants
export const layout = {
  container: 'max-w-4xl mx-auto px-4 py-8',
  grid: 'grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  sidebar: 'w-64',
  header: 'h-16',
}

