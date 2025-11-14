"use client";

import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState, useMemo } from "react";
import { TrendingUp, Users, Award, Zap } from "lucide-react";
import { getAnimationConfig } from "@/src/shared/lib/performance";

interface Stat {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const stats: Stat[] = [
  {
    icon: Award,
    value: 150,
    suffix: "+",
    label: "Завершенных проектов",
  },
  {
    icon: Users,
    value: 98,
    suffix: "%",
    label: "Довольных клиентов",
  },
  {
    icon: TrendingUp,
    value: 5,
    suffix: "x",
    label: "Средний ROI",
  },
  {
    icon: Zap,
    value: 24,
    suffix: "/7",
    label: "Поддержка",
  },
];

function AnimatedNumber({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const animConfig = useMemo(() => getAnimationConfig(), []);

  useEffect(() => {
    if (!isInView) return;

    // Skip animation on low-end devices
    if (animConfig.reducedMotion) {
      setCount(value);
      return;
    }

    let startTime: number | null = null;
    let rafId: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * value));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isInView, value, duration, animConfig.reducedMotion]);

  return <span ref={ref}>{count}</span>;
}

export function Stats() {
  const animConfig = useMemo(() => getAnimationConfig(), []);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-accent/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={mounted && animConfig.shouldAnimate ? { opacity: 0, y: 20 } : false}
          {...(mounted ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true } } : {})}
          transition={{ duration: animConfig.duration }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-sm text-accent">Статистика</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
            Цифры говорят сами
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Результаты нашей работы в цифрах — реальные показатели эффективности
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={mounted && animConfig.shouldAnimate ? { opacity: 0, y: 20 } : false}
              {...(mounted ? { 
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "-50px" },
                whileHover: animConfig.shouldAnimate ? { scale: 1.05 } : undefined
              } : {})}
              transition={{ duration: animConfig.duration, delay: index * 0.1 }}
              className="relative group h-full"
            >
              <div className="relative h-full p-6 sm:p-8 rounded-2xl bg-secondary/30 border border-border backdrop-blur-sm hover:bg-secondary/50 hover:border-accent/50 transition-all duration-300">
                {/* Icon */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                </div>

                {/* Value */}
                <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 text-foreground">
                  {stat.prefix && <span>{stat.prefix}</span>}
                  <AnimatedNumber value={stat.value} />
                  <span className="text-accent">{stat.suffix}</span>
                </div>

                {/* Label */}
                <p className="text-sm sm:text-base text-muted-foreground">
                  {stat.label}
                </p>

                {/* Hover glow effect - only on capable devices */}
                {mounted && animConfig.complexAnimations && (
                  <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
