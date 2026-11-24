"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { aboutData } from "@/data/about";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function AboutFounder() {
  const { founder } = aboutData;

  return (
    <section
      aria-labelledby="about-founder-heading"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <div className="shell relative z-10">
        {/* Phones and tablets: heading sits above the portrait */}
        <div className="mb-10 lg:hidden">
          <span className="label-mono text-white font-semibold tracking-wider">{founder.eyebrow}</span>
          <p
            aria-hidden="true"
            className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight max-w-2xl"
          >
            {founder.headline}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait + credentials */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-neutral-900">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.role}`}
                  fill
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 384px, 100vw"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-950"
                >
                  <span className="text-7xl font-light tracking-tight text-white/25">
                    {founder.initials}
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-16">
                <p className="text-lg font-semibold text-white">{founder.name}</p>
                <p className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                  {founder.role}
                </p>
              </div>
            </div>

            <dl className="mt-8 grid max-w-sm grid-cols-2 gap-x-6 gap-y-6">
              {founder.credentials.map((c) => (
                <div key={c.label} className="border-t border-white/10 pt-3">
                  <dt className="sr-only">{c.label}</dt>
                  <dd>
                    <span className="block text-2xl font-semibold text-white">{c.value}</span>
                    <span className="mt-1 block text-xs leading-snug text-neutral-400">{c.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>

          {/* The note */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <span className="hidden lg:inline label-mono text-white font-semibold tracking-wider">{founder.eyebrow}</span>
            <h2
              id="about-founder-heading"
              className="sr-only lg:not-sr-only lg:block mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight max-w-2xl"
            >
              {founder.headline}
            </h2>

            <div className="lg:mt-8 space-y-6 text-base sm:text-lg text-neutral-300 font-light leading-relaxed max-w-2xl">
              {founder.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    founder.highlightedParagraphs.includes(i) ? "text-white font-normal" : undefined
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            {founder.quote && (
              <blockquote className="mt-12 max-w-2xl border-l-2 border-white/30 pl-6">
                <p className="text-xl sm:text-2xl md:text-[1.75rem] font-medium text-white leading-snug tracking-tight">
                  &ldquo;{founder.quote}&rdquo;
                </p>
              </blockquote>
            )}

            <div className="mt-10 max-w-2xl border-t border-white/10 pt-6">
              <p className="text-2xl italic font-light text-white">{founder.name}</p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-neutral-400">
                {founder.role}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
