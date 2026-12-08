// Shared motion presets for motion/react. Copy to src/lib/motion.ts.
// <MotionConfig reducedMotion="user"> in App.tsx turns movement off for people who ask for it. Animate only transform and opacity.
export const ease = [0.2, 0.8, 0.2, 1] as const;

/** Page sections and headings: fade up 26px */
export const rise = {
  hidden: { opacity: 0, y: 26 },
  show: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay } }),
};
export const fadeIn = { hidden: { opacity: 0 }, show: (delay = 0) => ({ opacity: 1, transition: { duration: 0.9, ease, delay } }) };

/** Card grids: children stagger 60 ms (40 ms on the catalog) */
export const stagger = (step = 0.06) => ({ show: { transition: { staggerChildren: step, delayChildren: 0.05 } } });

/** Popovers, the "Added to cart" state, success check */
export const pop = { hidden: { opacity: 0, y: 8, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease } } };

/** Floating hero cards: gentle loop, 6–7 s, offset per card */
export const float = (duration = 6, delay = 0) => ({
  animate: { y: [0, -12, 0] }, transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const },
});

export const inView = { once: true, margin: "0px 0px -10% 0px" } as const;
