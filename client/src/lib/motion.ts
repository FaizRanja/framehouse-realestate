import { Variants } from 'framer-motion';

// Timing Tokens
export const timing = {
  micro: 0.18,
  button: 0.25,
  card: 0.35,
  section: 0.7,
  hero: 1.1,
  cinematic: 1.4,
};

// Luxury Easing Curves
export const easings = {
  luxury: [0.16, 1, 0.3, 1], // Custom cubic-bezier for smooth deceleration
  smooth: [0.25, 0.1, 0.25, 1],
  springSoft: { type: 'spring', stiffness: 260, damping: 24 },
  springQuick: { type: 'spring', stiffness: 400, damping: 30 },
};

// Check for reduced motion preference
export const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reusable Variants
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 35, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: timing.section, ease: easings.luxury },
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -30, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: timing.section, ease: easings.luxury },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: timing.card, ease: 'easeOut' },
  },
};

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: timing.section, ease: easings.luxury },
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: timing.section, ease: easings.luxury },
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: timing.section, ease: easings.luxury },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: '100%', filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: '0%',
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: easings.luxury },
  },
};

export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: easings.luxury },
  },
};

export const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.025,
    y: -6,
    transition: { duration: timing.button, ease: easings.luxury },
  },
};

export const buttonHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.04,
    transition: { duration: timing.micro, ease: easings.luxury },
  },
  tap: { scale: 0.96 },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: easings.luxury },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};
