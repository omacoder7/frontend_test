"use client";

import { motion } from "motion/react";
import { Send, Mail, ArrowRight, MessageSquare } from "lucide-react";
import { trackButtonClick } from "@/src/shared/lib/analytics";
import { TELEGRAM_URL, CONTACT_EMAIL } from "@/src/shared/lib/constants";
import { getAnimationConfig } from "@/src/shared/lib/performance";
import { useMemo, useState, useEffect } from "react";
import styled from "@emotion/styled";
import { mediaQueries } from "@/src/shared/lib/breakpoints";
import { fadeInUp, fadeIn, hoverScale, tapScale, viewportProps } from "@/src/shared/lib/motionConfig";
import { PageHeading, PageDescription, GradientText } from "@/src/shared/ui/shadcn/Typography";
import { ContactModal } from "@/src/features/contact/components/ContactModal";

// Styled Components for Hero
const ButtonContainer = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;

  /* Mobile: column layout */
  flex-direction: column;

  /* Tablet and up: row layout */
  ${mediaQueries.tablet} {
    flex-direction: row;
  }
`;

export function Hero() {
  const animConfig = useMemo(() => getAnimationConfig(), []);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const scrollToContact = () => {
    trackButtonClick("Связаться", "hero");
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden" 
      role="banner" 
      aria-label="Главная секция"
    >
      {/* Subtle gradient background */}
      <div 
        className="absolute inset-0 bg-linear-to-br from-accent/5 via-transparent to-transparent pointer-events-none" 
        aria-hidden="true" 
      />
      
      {/* Animated grid pattern - static on low-end devices */}
      <div className="absolute inset-0 opacity-[0.02]" aria-hidden="true">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }} 
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-24 lg:py-32 text-center">
        <motion.div
          variants={fadeInUp}
          initial={mounted ? "hidden" : false}
          animate={mounted ? "visible" : false}
        >
          <motion.div
            variants={fadeIn}
            initial={mounted ? "hidden" : false}
            animate={mounted ? "visible" : false}
            className="inline-block mb-6 px-4 py-2 rounded-full border border-border bg-secondary/50 backdrop-blur-sm"
          >
            <span className="text-muted-foreground">Digital & AI Solutions</span>
          </motion.div>

          <PageHeading
            variants={fadeInUp}
            initial={mounted ? "hidden" : false}
            animate={mounted ? "visible" : false}
          >
            Сайты, дизайн и
            <br />
            <GradientText>
              AI для вашего бизнеса
            </GradientText>
          </PageHeading>

          <PageDescription
            variants={fadeInUp}
            initial={mounted ? "hidden" : false}
            animate={mounted ? "visible" : false}
          >
            Разрабатываем сайты, создаем дизайн, внедряем AI-агентов и автоматизируем
            бизнес-процессы. От идеи до полной реализации.
          </PageDescription>

          <ButtonContainer
            variants={fadeInUp}
            initial={mounted ? "hidden" : false}
            animate={mounted ? "visible" : false}
          >
            <motion.button
              onClick={() => {
                trackButtonClick("Оставить заявку", "hero");
                setIsContactModalOpen(true);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-4 bg-accent text-accent-foreground rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] flex items-center gap-3 overflow-hidden text-lg font-semibold"
            >
              <ArrowRight className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Оставить заявку</span>
              
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                  ease: "easeInOut",
                }}
              />
            </motion.button>

            <motion.a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackButtonClick("Telegram", "hero")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-10 py-4 border-2 border-accent/50 bg-background/50 backdrop-blur-sm text-foreground rounded-full transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] flex items-center gap-3 text-lg font-semibold"
            >
              <MessageSquare className="w-5 h-5" />
              Написать в Telegram
            </motion.a>
          </ButtonContainer>
        </motion.div>

        {/* Floating elements - only on capable devices - use CSS animations for better performance */}
        {mounted && animConfig.complexAnimations && (
          <>
            <div
              className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-float-slow"
            />
            <div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-float-slower"
            />
          </>
        )}
      </div>

      <ContactModal
        open={isContactModalOpen}
        onOpenChange={setIsContactModalOpen}
        title="Готовы начать проект?"
        description="Оставьте заявку и мы свяжемся с вами в течение 24 часов"
      />
    </section>
  );
}
