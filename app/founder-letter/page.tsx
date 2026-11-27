"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

export default function FounderLetter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="w-full min-h-screen bg-[#FFFFFF] text-[#111318] pt-28 pb-36 px-6 relative selection:bg-[#4F6EF7]/20 selection:text-[#111318] font-sans">
      
      {/* Precision Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#4F6EF7] origin-left z-[950]"
      />

      {/* Atmospheric Ambient Glow */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-[#4F6EF7] rounded-full blur-[160px] opacity-[0.035] pointer-events-none -translate-y-1/2 z-0" />

      <main className="max-w-[680px] mx-auto flex flex-col relative z-10">
        
        {/* Back Link */}
        <div className="mb-14">
          <Link
            href="/company/about/about-us"
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-widest text-[#666B75] hover:text-[#4F6EF7] transition-colors group"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            <span>Company &amp; Philosophy</span>
          </Link>
        </div>

        {/* Editorial Header */}
        <header className="flex flex-col gap-5 pb-12 mb-12 border-b border-[#E9EBEF]">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#4F6EF7]">
              Founder&apos;s Letter
            </span>
            <span className="w-1 h-1 rounded-full bg-[#CBD0D8]" />
            <span className="text-[12px] text-[#9297A1] font-mono">
              Bengaluru, India
            </span>
          </div>

          <h1 className="text-[36px] sm:text-[46px] md:text-[54px] font-serif-editorial font-light leading-[1.12] text-[#111318] tracking-tight">
            The intelligence between people and places.
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[#666B75] font-light leading-relaxed">
            A note on urban fragmentation, physical computing, and our ambition to make cities legible again.
          </p>
        </header>

        {/* Editorial Body */}
        <article className="flex flex-col gap-7 text-[#111318]/90 text-[17px] sm:text-[18px] font-light leading-[1.82] tracking-normal">
          <p className="text-[20px] sm:text-[22px] font-normal text-[#111318] leading-[1.6]">
            To those who walk through cities and wonder,
          </p>

          <p>
            Every day, in every city across the world, extraordinary life unfolds in silence.
          </p>

          <p>
            Conversations ignite in small cafés. Collaborative communities gather in hidden courtyards. Transformative opportunities appear and vanish within a few hundred meters of where we stand. Yet, almost all of it remains entirely invisible.
          </p>

          <p>
            We have engineered a curious paradox in our modern digital existence: we can witness an event halfway across the planet within seconds, yet we walk past the vibrant life of our own immediate neighbourhoods in total unawareness. We know the global headlines, but we do not know the living rhythm of the street beneath our feet.
          </p>

          <p>
            The physical world did not become boring; it became obscured behind rectangular glass screens engineered to harvest our attention away from the places we actually inhabit.
          </p>

          <div className="my-6 pl-6 sm:pl-8 border-l-2 border-[#4F6EF7] py-2 bg-[#F7F8FA] rounded-r-2xl">
            <p className="text-[19px] sm:text-[21px] font-serif-editorial text-[#111318] italic leading-relaxed">
              Rheole was founded to restore that lost connection.
            </p>
          </div>

          <p>
            We are not building another social network. We are not interested in feeds designed for endless doom-scrolling, or algorithms optimized to monetize indignation.
          </p>

          <p>
            Instead, Rheole is building the <strong className="font-semibold text-[#111318]">intelligence layer between people and the physical world</strong>.
          </p>

          <p>
            Our ambition is to give cities a nervous system—interpreting real-time signals from communities, movements, gatherings, and ambient environments so that anyone, anywhere, can effortlessly understand what matters around them. Simply. Intelligently. Instantly.
          </p>

          <p>
            We believe that technology fulfills its highest purpose not when it replaces real-world experience, but when it dissolves into the background to make physical reality richer, safer, and more deeply human.
          </p>

          <p>
            And because physical presence is personal, we are committed to building this infrastructure with uncompromising privacy. Presence signals and spatial coordinates must be hashed and protected on the edge. You should never have to sacrifice your personal sovereignty to belong to your city.
          </p>

          <p>
            Thank you for exploring with us as we make the physical world visible once again.
          </p>

          {/* Founder Attribution & Signature */}
          <div className="mt-14 pt-8 border-t border-[#E9EBEF] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-[17px] text-[#111318] tracking-tight">
                Ojes P Dore
              </span>
              <span className="text-[12px] uppercase tracking-widest text-[#4F6EF7] font-medium">
                Founder &amp; CEO, Rheole
              </span>
            </div>

            <div className="flex items-center gap-3 text-[#9297A1] text-[12px] font-mono">
              <Compass size={16} className="text-[#4F6EF7]" />
              <span>Spatial Computing Lab</span>
            </div>
          </div>
        </article>

        {/* Reciprocal Next Navigation */}
        <section className="mt-20 pt-10 border-t border-[#E9EBEF] flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/"
            className="text-[13px] font-medium text-[#666B75] hover:text-[#111318] transition-colors"
          >
            &larr; Return to Home
          </Link>

          <Link
            href="/company/about/manifesto"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#4F6EF7] hover:text-[#3B54D4] transition-colors group"
          >
            <span>Read the Rheole Manifesto</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </section>

      </main>
    </div>
  );
}
