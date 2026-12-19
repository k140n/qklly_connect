"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { HERO_FLOATING_ICONS, type FloatingIconConfig } from "./HeroAppIcons";

export function HeroCopyReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FloatingIconTile({
  config,
  scrollYProgress,
  prefersReduced,
}: {
  config: FloatingIconConfig;
  scrollYProgress: MotionValue<number>;
  prefersReduced: boolean | null;
}) {
  const parallax = useTransform(scrollYProgress, [0, 1], [0, config.parallaxY]);

  if (prefersReduced) {
    return (
      <div
        className={`absolute z-20 ${config.positionClass} ${config.sizeClass}`}
        style={{ transform: `rotate(${config.rotate}deg)` }}
        title={config.label}
        aria-label={config.label}
      >
        {config.render()}
      </div>
    );
  }

  return (
    <motion.div
      style={{ y: parallax }}
      className={`absolute z-20 ${config.positionClass}`}
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.45,
          x: config.initialOffset.x,
          y: config.initialOffset.y,
          rotate: config.initialOffset.rotate,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          rotate: config.rotate,
        }}
        transition={{
          type: "spring",
          stiffness: 115,
          damping: 14,
          mass: 0.9,
          delay: config.delay,
        }}
        className={config.sizeClass}
        title={config.label}
        aria-label={config.label}
      >
        <motion.div
          animate={{
            y: [0, -9, 0, 7, 0],
            rotate: [0, 2.4, 0, -2.2, 0],
          }}
          transition={{
            duration: config.floatDuration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: config.delay + 0.5,
          }}
          whileHover={{ scale: 1.12, rotate: 0 }}
          className="w-full h-full cursor-pointer will-change-transform"
        >
          {config.render()}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroShowcaseStage({
  children,
}: {
  children: ReactNode;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const mockupY = useTransform(scrollYProgress, [0, 1], [16, -24]);

  return (
    <div ref={stageRef} className="relative mt-10 sm:mt-14 max-w-5xl mx-auto">
      {/* Flying Qklly Channel App Icons */}
      {HERO_FLOATING_ICONS.map((icon) => (
        <FloatingIconTile
          key={icon.id}
          config={icon}
          scrollYProgress={scrollYProgress}
          prefersReduced={prefersReduced}
        />
      ))}

      {/* Dashboard Mockup Frame */}
      {prefersReduced ? (
        <div className="relative z-10">{children}</div>
      ) : (
        <motion.div
          style={{ y: mockupY }}
          initial={{ opacity: 0, y: 34, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 95,
            damping: 18,
            delay: 0.08,
          }}
          className="relative z-10 will-change-transform"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

export function HeroChatBubble({
  children,
  delay = 0,
  side = "left",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  side?: "left" | "right";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, x: side === "left" ? -10 : 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroHillsLayer({
  children,
}: {
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const hillsY = useTransform(scrollYProgress, [0, 1], [14, -12]);

  if (prefersReduced) {
    return (
      <div
        ref={ref}
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-30 pointer-events-none select-none"
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ y: hillsY }}
      aria-hidden
      className="absolute inset-x-0 -bottom-2 z-30 pointer-events-none select-none will-change-transform"
    >
      {children}
    </motion.div>
  );
}

