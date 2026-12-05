"use client";

import { motion } from "framer-motion";
import { CalendarCheck, HouseLine, Sparkle, CheckCircle } from "@phosphor-icons/react/dist/ssr";

import { useRef } from "react";
import ScrollReveal from "./ScrollReveal";
import { useMotion } from "@/lib/motion/useMotion";
import { scrubProgression } from "@/lib/motion/animations";

const steps = [
  { number: "01", title: "Book", description: "Select your service and preferred time through our seamless booking interface.", icon: <CalendarCheck size={28} weight="light" /> },
  { number: "02", title: "We Arrive", description: "Our vetted specialists arrive promptly, fully equipped with premium cleaning supplies.", icon: <HouseLine size={28} weight="light" /> },
  { number: "03", title: "Clean", description: "We execute our signature multi-point protocol with obsessive attention to detail.", icon: <Sparkle size={28} weight="light" /> },
  { number: "04", title: "Done", description: "Your space is transformed. We conduct a final quality check for your peace of mind.", icon: <CheckCircle size={28} weight="light" /> },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Each step lights up in turn as the row scrolls up the screen.
  useMotion(
    (env) => {
      const grid = gridRef.current;
      if (!grid) return;
      scrubProgression(env, {
        grid,
        steps: Array.from(grid.querySelectorAll<HTMLElement>("[data-process-step]")),
        connectors: Array.from(grid.querySelectorAll<HTMLElement>("[data-process-connector]")),
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-wild-sand pt-12 pb-4 md:pt-20 md:pb-8 px-4 sm:px-5 md:px-10 lg:px-20 overflow-hidden">
      <div className="mx-auto max-w-[1450px]">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-3 lg:gap-12 mb-8 md:mb-12">
          <div className="max-w-2xl">
            <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-pine-green font-semibold uppercase tracking-widest text-xs md:text-sm mb-3 md:mb-4 block">
              Our Methodology
            </motion.span>
            <ScrollReveal
              as="h2"
              enableBlur={true}
              blurStrength={8}
              containerClassName="text-[1.75rem] leading-[1.1] tracking-tight md:text-4xl lg:text-5xl text-aztec"
            >
              A Seamless Experience From Start to Finish
            </ScrollReveal>
          </div>
         <motion.p
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
  className="text-xanadu text-[15px] md:text-lg max-w-sm leading-relaxed"
>
  Four simple steps from booking to completion. Our proven methodology ensures consistent, premium results every time.
</motion.p>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-6 md:gap-y-16 lg:gap-x-8 relative">
          {steps.map((step, index) => (
            <div key={step.title} data-process-step className="relative flex flex-col items-center group rounded-2xl bg-white/60 p-3 md:bg-transparent md:p-0">
              {index < steps.length - 1 && (
                <div className="pointer-events-none absolute right-[-25%] top-[12px] hidden text-xanadu lg:block z-0 opacity-40">
                  <svg data-process-connector viewBox="0 0 170 52" aria-hidden="true" className="h-[52px] w-[150px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 26c36-6 79-6 122 0" />
                    <path d="m112 11 28 15-28 15" />
                  </svg>
                </div>
              )}
              <motion.div whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="flex h-[50px] w-[100px] items-center justify-center rounded-full bg-yellow-green text-aztec mb-3 md:h-[74px] md:w-[156px] md:mb-6 shadow-sm relative z-10">
                <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}>
                  {step.icon}
                </motion.div>
                <div className="absolute -top-1 -right-1 w-6 h-6 md:w-8 md:h-8 rounded-full bg-aztec text-yellow-green text-[11px] md:text-sm font-bold flex items-center justify-center">{step.number}</div>
              </motion.div>
              <h3 className="text-base md:text-2xl leading-[1.1] text-center font-medium mb-1.5 md:mb-3 text-aztec">{step.title}</h3>
              <p className="max-w-[280px] text-center text-[12px] leading-snug md:text-base md:leading-relaxed text-xanadu">{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}