"use client";

import {
  ArrowRight,
  Check,
  Calculator,
  Sparkle,
  ShieldCheck,
  Clock,
  Star,
} from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties } from "react";
import ScrollReveal from "./ScrollReveal";

type Plan = {
  name: string;
  price: string;
  unit: string;
  prefix?: string;
  description: string;
  tagline: string;
  features: string[];
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Standard Clean",
    price: "20",
    unit: "/hr",
    tagline: "Weekly rhythm",
    description: "Ideal for regular home maintenance and light commercial upkeep.",
    features: [
      "Dusting & vacuuming",
      "Kitchen & bathroom sanitation",
      "Surface wiping",
      "Standard floor mopping",
      "Waste removal",
    ],
  },
  {
    name: "Deep Clean",
    price: "25",
    unit: "/hr",
    tagline: "Most booked",
    description: "Intensive seasonal refresh with detail work standard cleans skip.",
    popular: true,
    features: [
      "Everything in Standard",
      "Oven & appliance cleaning",
      "Interior window cleaning",
      "Skirting board detailing",
      "Limescale removal",
    ],
  },
  {
    name: "End of Tenancy",
    price: "150",
    unit: "",
    prefix: "from",
    tagline: "Move-ready",
    description: "Complete move-in/out service with deposit-back confidence.",
    features: [
      "Full property sanitization",
      "Deep carpet cleaning",
      "Internal cupboard cleaning",
      "Deposit-back guarantee",
      "Professional report",
    ],
  },
];

const assurances = [
  { label: "Fully insured", icon: ShieldCheck },
  { label: "Vetted specialists", icon: Star },
  { label: "Quote in minutes", icon: Clock },
];

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const openEstimate = () => window.dispatchEvent(new CustomEvent("open-estimate"));

function PricingCard({ plan, index }: { plan: Plan; index: number }) {
  const popular = plan.popular;

  return (
    <li className="stack-card" style={{ "--i": index + 1 } as CSSProperties}>
    <article
      className={`stack-card__inner group relative flex flex-col overflow-hidden border transition-shadow duration-500 ${ease} ${
        popular
          ? "border-yellow-green/30 bg-aztec text-white shadow-[0_40px_90px_-30px_rgba(17,32,37,0.6)]"
          : "border-aztec/10 bg-white text-aztec shadow-[0_-12px_40px_-20px_rgba(17,32,37,0.22)] hover:shadow-[0_-12px_50px_-18px_rgba(17,32,37,0.32)]"
      }`}
    >
      {/* Top rule: grows to full width on hover */}
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-500 ${ease} ${
          popular ? "scale-x-100 bg-yellow-green" : "scale-x-[0.18] bg-pine-green group-hover:scale-x-100"
        }`}
      />
      {popular && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-yellow-green/15 blur-[80px]"
        />
      )}

      <div className="relative flex flex-1 flex-col p-5 sm:p-6 lg:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p
              className={`mb-1 font-sans text-[10px] font-bold uppercase tracking-[.22em] ${popular ? "text-yellow-green" : "text-pine-green"}`}
            >
              {plan.tagline}
            </p>
            <h3 className={`text-xl font-medium tracking-tight sm:text-2xl ${popular ? "text-white" : "text-aztec"}`}>
              {plan.name}
            </h3>
          </div>
          {popular ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 bg-yellow-green px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[.18em] text-aztec">
              <Sparkle size={12} weight="fill" aria-hidden />
              Most popular
            </span>
          ) : (
            <span
              aria-hidden
              className="font-sans text-4xl font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgba(17,32,37,0.18)] lg:text-5xl"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
        </div>

        {/* Price */}
        <div className={`mb-4 flex items-end gap-1.5 border-b pb-4 lg:pb-6 ${popular ? "border-white/10" : "border-aztec/10"}`}>
          {plan.prefix && (
            <span className={`mb-2 font-sans text-[10px] font-bold uppercase tracking-[.2em] ${popular ? "text-white/45" : "text-aztec/45"}`}>
              From
            </span>
          )}
          <span className={`mb-2 text-2xl font-semibold ${popular ? "text-yellow-green" : "text-pine-green"}`}>£</span>
          <span className={`text-5xl font-semibold leading-[0.85] tracking-tighter lg:text-6xl ${popular ? "text-white" : "text-aztec"}`}>
            {plan.price}
          </span>
          {plan.unit && (
            <span className={`mb-1 font-sans text-base font-medium ${popular ? "text-white/45" : "text-aztec/45"}`}>
              {plan.unit}
            </span>
          )}
        </div>

        <p className={`mb-4 font-sans text-sm leading-relaxed ${popular ? "text-white/70" : "text-xanadu"}`}>
          {plan.description}
        </p>

        <ul className="mb-5 grid flex-1 grid-cols-1 gap-x-4 gap-y-2 min-[400px]:grid-cols-2 lg:mb-7">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span
                className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center ${popular ? "bg-yellow-green/15 text-yellow-green" : "bg-pine-green/10 text-pine-green"}`}
              >
                <Check size={12} weight="bold" aria-hidden />
              </span>
              <span className={`font-sans text-[13px] font-medium leading-snug ${popular ? "text-white/85" : "text-aztec/80"}`}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openEstimate}
          className={`group/btn flex h-12 w-full items-center justify-between px-6 font-sans text-sm font-bold transition-colors duration-300 ${
            popular
              ? "bg-yellow-green text-aztec hover:bg-white"
              : "border border-aztec/15 text-aztec hover:border-aztec hover:bg-aztec hover:text-yellow-green"
          }`}
        >
          <span className="flex items-center gap-2">
            <Calculator size={18} weight="bold" aria-hidden />
            Get custom quote
          </span>
          <ArrowRight size={18} weight="bold" className="transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
        </button>
      </div>
    </article>
    </li>
  );
}

export default function PricingSection() {
  return (
    <section className="relative overflow-clip border-t border-aztec/8 bg-wild-sand px-4 py-12 sm:px-5 md:px-10 md:py-20 lg:px-20">
      <div className="relative mx-auto max-w-[1450px]">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <div>
            <span
              data-reveal
              className="mb-3 flex items-center gap-3 font-sans text-xs font-semibold md:mb-4 md:text-sm uppercase tracking-widest text-pine-green"
            >
              <span className="h-px w-10 bg-pine-green" aria-hidden />
              Investment in Excellence
            </span>
            <ScrollReveal
              as="h2"
              containerClassName="max-w-3xl text-[1.75rem] leading-[1.1] tracking-tight md:text-4xl lg:text-5xl text-aztec"
            >
              Transparent Pricing, Pristine Standards
            </ScrollReveal>
          </div>
          <p
            data-reveal
            data-reveal-delay="0.15"
            className="max-w-sm text-[15px] leading-relaxed text-xanadu md:text-lg lg:border-t lg:border-pine-green/30 lg:pt-5"
          >
            Three clear packages — pick what fits, then get a tailored quote for your
            property in minutes.
          </p>
        </div>

        {/* Plans — stack over each other on scroll (see .stack-list in globals.css) */}
        <ol className="stack-list lg:col-span-7" style={{ "--n": plans.length } as CSSProperties}>
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} index={index} />
          ))}
        </ol>
        </div>

        {/* Assurance bar */}
        <div
          data-reveal
          className="mt-6 flex flex-col gap-4 bg-aztec p-5 text-white md:flex-row md:items-center md:justify-between md:px-9 md:py-6 lg:mt-10"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {assurances.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[.14em] text-white/80"
              >
                <span className="flex h-9 w-9 items-center justify-center border border-yellow-green/30 text-yellow-green">
                  <Icon size={18} weight="light" aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={openEstimate}
            className="group inline-flex h-12 w-full items-center justify-center gap-3 md:w-auto bg-yellow-green px-6 font-sans text-sm font-bold text-aztec transition-colors hover:bg-white md:self-center"
          >
            <Calculator size={20} weight="bold" aria-hidden />
            Get an instant estimate
            <ArrowRight size={16} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
