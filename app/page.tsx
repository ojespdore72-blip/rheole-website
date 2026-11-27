"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { 
  PlayCircle, ArrowRight, Search, Zap, Compass, ShieldCheck, MapPin
} from "lucide-react";

import {
  heroData, whatIsRheoleData, experienceData,
  platformPreviewData, technologyPreviewData, 
  researchTrustPreviewData, finalCtaData
} from "@/lib/data/homepage";

export default function Homepage() {
  const [isDemoActive, setIsDemoActive] = useState(false);
  
  // Parallax Setup
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Sticky Scroll Text Opacity for "What is Rheole"
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.2, 0.25], [0.25, 1, 1]);

  return (
    <div ref={containerRef} className="bg-white text-[#111318] selection:bg-[#4F6EF7]/20 selection:text-[#111318] font-sans">
      
      {/* 1. HERO (100vh) - Clean High-End Spatial Presentation */}
      <section className="relative min-h-[92vh] flex flex-col justify-center px-6 md:px-12 pt-28 pb-16 overflow-hidden bg-white">
        
        {/* Subtle Ambient Radial Light */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#4F6EF7] rounded-full blur-[160px] opacity-[0.05] pointer-events-none z-0" />
        
        {/* Subtle Map Layer */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <Image 
            src="/images/home/platform.png"
            alt="Ambient Spatial Intelligence"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/40 to-white" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F8FA] border border-[#E9EBEF] mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7] animate-pulse" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4F6EF7]">Spatial Intelligence Layer</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="text-[52px] sm:text-[76px] md:text-[104px] lg:text-[132px] text-[#111318] font-serif-editorial font-light leading-[0.96] tracking-tighter mb-8 max-w-[1200px]"
          >
            {heroData.headline.split('.').map((part, i) => (
              <React.Fragment key={i}>
                {part}
                {i === 0 && <span className="text-[#4F6EF7]">.</span>}
              </React.Fragment>
            ))}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.0 }}
            className="text-[20px] sm:text-[26px] md:text-[32px] text-[#666B75] font-light tracking-tight mb-12 max-w-[820px] leading-snug"
          >
            {heroData.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              href="/platform"
              className="h-[52px] px-8 rounded-full bg-[#111318] text-white font-medium text-[15px] flex items-center justify-center hover:bg-[#4F6EF7] transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <span>Explore Platform</span>
              <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link 
              href="/founder-letter"
              className="h-[52px] px-8 rounded-full bg-[#F7F8FA] border border-[#E9EBEF] text-[#111318] font-medium text-[15px] flex items-center justify-center hover:bg-white hover:border-[#4F6EF7]/40 hover:shadow-sm transition-all duration-200"
            >
              Read Founder&apos;s Letter
            </Link>
          </motion.div>

          {/* App Store / Play Store Links */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-12"
          >
            <Link 
              href="#"
              className="flex items-center gap-3 bg-[#F7F8FA] border border-[#E9EBEF] hover:bg-white hover:border-[#CBD0D8] transition-all rounded-xl px-4 py-2"
            >
              <svg className="w-5 h-5 text-[#111318]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.96.15 3.32 1 4.14 2.54-3.41 2.05-2.88 6.09.28 7.35-.78 1.92-1.92 3.65-2.98 3.08zm-4.71-13.4c.16-2.22 1.76-4.04 3.73-4.32.39 2.51-1.63 4.38-3.73 4.32z"/>
              </svg>
              <div className="flex flex-col text-left">
                <span className="text-[8px] text-[#9297A1] uppercase font-semibold tracking-wider">Download on</span>
                <span className="text-[13px] text-[#111318] font-semibold leading-none mt-0.5">App Store</span>
              </div>
            </Link>
            <Link 
              href="#"
              className="flex items-center gap-3 bg-[#F7F8FA] border border-[#E9EBEF] hover:bg-white hover:border-[#CBD0D8] transition-all rounded-xl px-4 py-2"
            >
              <svg className="w-5 h-5 text-[#111318]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.7,2.5C3.3,2.9,3,3.6,3,4.6v14.9c0,1,0.3,1.7,0.7,2.1l0.1,0.1l8.3-8.3v-0.2L3.8,2.4L3.7,2.5z"/>
                <path d="M14.9,9.2l-2.7,2.7v0.2l2.7,2.7l0.1-0.1l3.2-1.8c0.9-0.5,0.9-1.4,0-1.9l-3.2-1.8L14.9,9.2z"/>
                <path d="M12.2,12l-8.4,8.4l8.4-4.8L12.2,12z"/>
                <path d="M3.8,2.4L12.2,12l0-3.6L3.8,2.4z"/>
              </svg>
              <div className="flex flex-col text-left">
                <span className="text-[8px] text-[#9297A1] uppercase font-semibold tracking-wider">Get it on</span>
                <span className="text-[13px] text-[#111318] font-semibold leading-none mt-0.5">Google Play</span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. WHAT IS RHEOLE? (Sticky Scroll Narrative) */}
      <section className="min-h-[100vh] flex flex-col justify-center py-32 px-6 md:px-12 bg-[#F7F8FA] border-y border-[#E9EBEF] relative">
        <div className="max-w-[1200px] mx-auto text-center sticky top-1/4">
          <motion.div style={{ opacity: textOpacity }}>
            {whatIsRheoleData.map((line, i) => (
              <p key={i} className={`text-[30px] md:text-[54px] font-serif-editorial font-light leading-[1.15] mb-6 ${
                i >= 5 ? "text-[#111318] font-normal" : "text-[#9297A1]"
              }`}>
                {line}
              </p>
            ))}
          </motion.div>

          <motion.div 
            style={{ opacity: textOpacity }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-14 p-2 rounded-full bg-white border border-[#E9EBEF] shadow-sm max-w-fit mx-auto"
          >
            <Link 
              href={heroData.ctaPrimary.link}
              className="h-[48px] px-8 rounded-full bg-[#111318] text-white font-medium text-[14px] flex items-center justify-center hover:bg-[#4F6EF7] transition-colors"
            >
              {heroData.ctaPrimary.label}
            </Link>
            <Link
              href="/company/about/about-us"
              className="h-[48px] px-6 rounded-full bg-transparent text-[#666B75] hover:text-[#111318] font-medium text-[14px] flex items-center justify-center gap-2 transition-colors"
            >
              <span>Learn our story</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
        
        {/* Spacer for sticky scroll */}
        <div className="h-[40vh]" />
      </section>

      {/* 3. EXPERIENCE RHEOLE (Spatial Interactive Demo) */}
      <section className="min-h-[90vh] flex flex-col justify-center px-6 md:px-12 bg-white relative overflow-hidden py-28">
        <div className="max-w-[1200px] mx-auto w-full relative z-10 flex flex-col items-center text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#4F6EF7] font-semibold mb-4">
              Contextual Demonstration
            </div>
            <h2 className="text-[36px] md:text-[64px] font-serif-editorial font-light text-[#111318] mb-16 leading-tight max-w-[900px]">
              {experienceData.title}
            </h2>
          </ScrollReveal>

          <div className="relative w-full max-w-[700px] flex justify-center">
            <button 
              onClick={() => setIsDemoActive(!isDemoActive)}
              className={`relative z-20 w-[92%] md:w-[600px] p-6 md:p-7 rounded-[28px] flex items-center justify-between transition-all duration-300 border cursor-pointer ${
                isDemoActive 
                  ? "bg-white border-[#4F6EF7] shadow-[0_20px_50px_rgba(79,110,247,0.15)] translate-y-[-10px]" 
                  : "bg-[#F7F8FA] border-[#E9EBEF] hover:border-[#CBD0D8] hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isDemoActive ? "bg-[#4F6EF7] text-white" : "bg-white border border-[#E9EBEF] text-[#666B75]"}`}>
                  <Search className="w-5 h-5" />
                </div>
                <span className={`text-[22px] md:text-[30px] font-light tracking-tight ${isDemoActive ? "text-[#111318]" : "text-[#666B75]"}`}>
                  &quot;{experienceData.trigger}&quot;
                </span>
              </div>
              <Zap className={`w-6 h-6 transition-all duration-300 ${isDemoActive ? "text-[#4F6EF7] scale-110" : "text-[#9297A1]"}`} />
            </button>

            {/* Spatial Floating Responses */}
            <AnimatePresence>
              {isDemoActive && (
                <>
                  {experienceData.responses.map((res, i) => {
                    const positions = [
                      { x: -280, y: 80, delay: 0.1 },
                      { x: 280, y: 90, delay: 0.15 },
                      { x: -180, y: -100, delay: 0.2 },
                      { x: 220, y: -80, delay: 0.25 }
                    ];
                    return (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, scale: 0.8, x: 0, y: 0 }}
                        animate={{ opacity: 1, scale: 1, x: positions[i].x, y: positions[i].y }}
                        exit={{ opacity: 0, scale: 0.8, x: 0, y: 0 }}
                        transition={{ delay: positions[i].delay, duration: 0.5, type: "spring", bounce: 0.3 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-5 rounded-[22px] bg-white/95 backdrop-blur-xl border border-[#E9EBEF] shadow-[0_16px_36px_rgba(0,0,0,0.08)] z-10 w-[220px] text-left"
                      >
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#4F6EF7] font-semibold mb-1">{res.label}</span>
                        <span className="block text-[17px] text-[#111318] font-medium leading-snug">{res.value}</span>
                      </motion.div>
                    );
                  })}
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. PLATFORM PILLAR PREVIEW */}
      <section className="py-28 px-6 md:px-12 bg-[#F7F8FA] border-t border-[#E9EBEF]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#4F6EF7] font-semibold block mb-4">
              {platformPreviewData.headline}
            </span>
            <h3 className="text-[36px] md:text-[54px] font-serif-editorial font-light text-[#111318] leading-[1.15] mb-6">
              {platformPreviewData.subheadline}
            </h3>
            <p className="text-[17px] md:text-[19px] text-[#666B75] font-light leading-relaxed mb-8">
              {platformPreviewData.description}
            </p>
            <Link 
              href={platformPreviewData.cta.link}
              className="inline-flex items-center gap-3 h-[52px] px-8 rounded-full bg-[#111318] text-white font-medium text-[15px] hover:bg-[#4F6EF7] transition-all duration-200 shadow-sm group"
            >
              <span>{platformPreviewData.cta.label}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>

          <div className="relative h-[360px] md:h-[480px] rounded-3xl overflow-hidden border border-[#E9EBEF] shadow-lg bg-white">
            <Image 
              src="/images/home/platform.png" 
              alt="Platform Visual" 
              fill 
              className="object-cover opacity-90 hover:scale-105 transition-all duration-700" 
            />
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY PILLAR PREVIEW */}
      <section className="py-28 px-6 md:px-12 bg-white">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[360px] md:h-[480px] rounded-3xl overflow-hidden border border-[#E9EBEF] shadow-lg bg-[#F7F8FA] order-2 lg:order-1">
            <Image 
              src="/images/home/technology.png" 
              alt="Technology Visual" 
              fill 
              className="object-cover opacity-90 hover:scale-105 transition-all duration-700" 
            />
          </div>

          <ScrollReveal className="order-1 lg:order-2">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#4F6EF7] font-semibold block mb-4">
              {technologyPreviewData.headline}
            </span>
            <h3 className="text-[36px] md:text-[54px] font-serif-editorial font-light text-[#111318] leading-[1.15] mb-6">
              {technologyPreviewData.subheadline}
            </h3>
            <p className="text-[17px] md:text-[19px] text-[#666B75] font-light leading-relaxed mb-8">
              {technologyPreviewData.description}
            </p>
            <Link 
              href={technologyPreviewData.cta.link}
              className="inline-flex items-center gap-3 h-[52px] px-8 rounded-full border border-[#CBD0D8] bg-white text-[#111318] font-medium text-[15px] hover:border-[#4F6EF7] hover:text-[#4F6EF7] transition-all duration-200 shadow-sm group"
            >
              <span>{technologyPreviewData.cta.label}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. FINAL CALL TO ACTION */}
      <section className="py-32 px-6 md:px-12 text-center bg-[#F7F8FA] border-t border-[#E9EBEF] relative overflow-hidden">
        <div className="max-w-[1000px] mx-auto relative z-10">
          <ScrollReveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#4F6EF7] font-semibold block mb-4">
              Begin Exploration
            </span>
            <h2 className="text-[40px] md:text-[76px] font-serif-editorial font-light text-[#111318] leading-[1.08] mb-8 tracking-tight">
              {finalCtaData.headline}<br />
              <span className="text-[#666B75]">{finalCtaData.highlight}</span>
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Link 
                href={finalCtaData.cta.link}
                className="inline-flex items-center justify-center h-[56px] px-10 rounded-full bg-[#111318] text-white font-medium text-[16px] hover:bg-[#4F6EF7] transition-all duration-200 shadow-md"
              >
                {finalCtaData.cta.label}
              </Link>
              <Link 
                href="/founder-letter"
                className="inline-flex items-center justify-center h-[56px] px-8 rounded-full bg-white border border-[#E9EBEF] text-[#111318] font-medium text-[16px] hover:border-[#4F6EF7]/40 transition-all duration-200"
              >
                Read Founder&apos;s Letter
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
