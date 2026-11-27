"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { ArrowRight, Compass } from "lucide-react";

const editorialVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
  }
};

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <ScrollReveal>
    <section className={`w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-24 py-20 md:py-32 flex flex-col ${className}`}>
      {children}
    </section>
  </ScrollReveal>
);

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="flex flex-col gap-3 mb-12 md:mb-16">
    <h2 className="text-[11px] uppercase tracking-[0.25em] text-[#4F6EF7] font-semibold">
      {title}
    </h2>
    {subtitle && (
      <h3 className="text-[26px] md:text-[38px] lg:text-[44px] font-serif-editorial font-light leading-[1.2] text-[#111318] tracking-tight max-w-[800px]">
        {subtitle}
      </h3>
    )}
  </div>
);

const Prose = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`text-[16px] md:text-[18px] font-light leading-[1.8] text-[#666B75] max-w-[720px] ${className}`}>
    {children}
  </div>
);

const Blockquote = ({ quote, author }: { quote: React.ReactNode, author?: string }) => (
  <div className="my-16 pl-6 md:pl-10 border-l-2 border-[#4F6EF7] py-2 bg-[#F7F8FA] rounded-r-2xl">
    <p className="text-[20px] md:text-[26px] font-serif-editorial italic font-light leading-relaxed text-[#111318]">
      &ldquo;{quote}&rdquo;
    </p>
    {author && (
      <p className="mt-4 text-[11px] uppercase tracking-widest text-[#4F6EF7] font-semibold">
        — {author}
      </p>
    )}
  </div>
);

const KnowledgeBlock = ({ title, items }: { title: string, items: { label: string, desc: string }[] }) => (
  <div className="bg-[#F7F8FA] border border-[#E9EBEF] rounded-2xl p-8 md:p-12 my-12">
    <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#4F6EF7] font-semibold mb-8">{title}</h4>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col gap-2">
          <span className="text-[15px] text-[#111318] font-semibold">{item.label}</span>
          <p className="text-[13px] text-[#666B75] font-light leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

const ConceptCallout = ({ concept, description }: { concept: string, description: React.ReactNode }) => (
  <div className="group relative overflow-hidden bg-white border border-[#E9EBEF] rounded-2xl p-8 hover:border-[#4F6EF7]/40 hover:shadow-[0_8px_24px_rgba(79,110,247,0.06)] transition-all duration-300">
    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#4F6EF7]/0 via-[#4F6EF7] to-[#4F6EF7]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <h5 className="text-[17px] text-[#111318] font-semibold mb-3">{concept}</h5>
    <p className="text-[14px] text-[#666B75] font-light leading-relaxed">{description}</p>
  </div>
);

export default function CompanyPage() {
  return (
    <div className="relative w-full min-h-screen bg-white text-[#111318] selection:bg-[#4F6EF7]/20 selection:text-[#111318] font-sans overflow-hidden">
      
      {/* 1. BEGINNING HERO */}
      <section className="relative w-full min-h-[80vh] flex flex-col justify-center items-center text-center px-6 pt-32 pb-20">
        <motion.div 
          variants={editorialVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[900px] flex flex-col items-center gap-8"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#4F6EF7] font-semibold">
            The Company
          </span>
          <h1 className="text-[38px] md:text-[56px] lg:text-[72px] font-serif-editorial font-light leading-[1.1] text-[#111318] tracking-tight">
            Every meaningful company begins with a question.
          </h1>
          <Prose className="text-center md:text-[20px] text-[#666B75]">
            Rheole began with a simple observation: The physical world contains extraordinary amounts of knowledge, yet people constantly struggle to access it naturally. We exist to close that gap.
          </Prose>
        </motion.div>
      </section>

      {/* FOUNDER'S LETTER EDITORIAL STATEMENT BLOCK */}
      <section className="w-full bg-[#F7F8FA] border-y border-[#E9EBEF] py-20 px-6">
        <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="flex flex-col gap-4 max-w-[620px]">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#4F6EF7] font-semibold">
              From the Founder
            </span>
            <h3 className="text-[26px] md:text-[34px] font-serif-editorial font-light leading-tight text-[#111318]">
              &ldquo;Rheole exists to make the physical world visible once again.&rdquo;
            </h3>
            <p className="text-[15px] text-[#666B75] font-light leading-relaxed">
              Read the opening statement by founder and CEO Ojes P Dore on urban fragmentation, physical computing, and the philosophy behind spatial intelligence.
            </p>
            <div className="flex items-center gap-3 mt-2 text-[13px] text-[#111318]">
              <span className="font-semibold">Ojes P Dore</span>
              <span className="text-[#9297A1]">•</span>
              <span className="text-[#666B75]">Founder &amp; CEO, Rheole</span>
            </div>
          </div>

          <Link
            href="/founder-letter"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#111318] text-white hover:bg-[#4F6EF7] transition-all duration-200 text-[13px] font-medium tracking-wide shadow-sm hover:shadow-md cursor-pointer group"
          >
            <span>Read Founder&apos;s Letter</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <Section>
        <SectionHeader 
          title="Who We Are" 
          subtitle="Innovation happens where disciplines overlap." 
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <Prose>
            Rheole is a multidisciplinary company. We are not simply a software engineering firm or an artificial intelligence laboratory. We are a collection of thinkers drawn from entirely different backgrounds, united by a singular purpose: to make the physical world more legible.
            <br /><br />
            To build systems that truly understand human intent and physical reality, we had to tear down the walls between disciplines. We cannot solve spatial intelligence with code alone. It requires an understanding of how humans move, how cities breathe, and how design shapes behavior.
          </Prose>
          <div className="flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-y-4 text-[14px] font-medium text-[#111318]">
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Artificial Intelligence</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Design</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Engineering</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Urban Thinking</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Behavioural Science</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Spatial Computing</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Privacy</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Research</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Product Design</span>
              <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#4F6EF7]" />Human-Centered Tech</span>
            </div>
          </div>
        </div>
        
        <KnowledgeBlock 
          title="People &amp; Craft" 
          items={[
            { label: "The Artisan Approach", desc: "Every engineer is a designer. Every designer is an engineer. We believe in end-to-end ownership of the craft, resulting in products that feel cohesive rather than assembled." },
            { label: "Radical Multidisciplinarity", desc: "We hire urban planners to inform our routing algorithms and behavioural scientists to shape our user interfaces. Perspective is our greatest asset." }
          ]} 
        />
      </Section>

      {/* 3. WHY WE EXIST */}
      <Section className="bg-[#F7F8FA] border-y border-[#E9EBEF] rounded-3xl">
        <SectionHeader 
          title="Why We Exist" 
          subtitle="Technology has demanded our attention for too long. It is time it quietly helped." 
        />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
          <div className="md:col-span-7 flex flex-col gap-6">
            <Prose>
              Look at your phone. Your maps, your messages, your events, your communities, and your recommendations all live inside separate, isolated silos. They don&apos;t talk to each other. They don&apos;t know where you are, who you are with, or what you actually need right now.
            </Prose>
            <Prose>
              This fragmentation has led to an era of information overload and decision fatigue. Our digital world is overflowing with data, yet our physical cities remain disconnected. We sit in crowded rooms, staring at screens, entirely unaware of the hidden opportunities, people, and experiences passing by.
            </Prose>
            <Prose>
              Rheole was created to reverse this trend. We exist to simplify everyday interaction with the physical world, bringing the digital and physical into harmony.
            </Prose>
          </div>
          <div className="md:col-span-5">
            <div className="sticky top-28 flex flex-col gap-5 bg-white p-6 rounded-2xl border border-[#E9EBEF]">
              <h4 className="text-[14px] text-[#111318] font-semibold border-b border-[#E9EBEF] pb-3">The Symptoms of a Broken Ecosystem</h4>
              <ul className="flex flex-col gap-4 text-[13px] text-[#666B75]">
                <li className="flex items-start gap-3"><span className="text-[#4F6EF7] font-mono text-[11px] mt-0.5">01</span> Information overload without actionable context.</li>
                <li className="flex items-start gap-3"><span className="text-[#4F6EF7] font-mono text-[11px] mt-0.5">02</span> Fragmented applications fighting for screen time.</li>
                <li className="flex items-start gap-3"><span className="text-[#4F6EF7] font-mono text-[11px] mt-0.5">03</span> Decision fatigue driven by unfiltered choices.</li>
                <li className="flex items-start gap-3"><span className="text-[#4F6EF7] font-mono text-[11px] mt-0.5">04</span> Disconnected cities where communities remain isolated.</li>
                <li className="flex items-start gap-3"><span className="text-[#4F6EF7] font-mono text-[11px] mt-0.5">05</span> Technology demanding attention instead of quietly assisting.</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* UNIQUE CONCEPTS BREAK */}
      <Section>
        <SectionHeader title="Rheole Concepts" subtitle="The philosophies that define our work." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ConceptCallout 
            concept="Human-First Engineering™" 
            description="Technology begins with human needs rather than technical possibilities. If a feature does not directly serve the human experience, it is not built." 
          />
          <ConceptCallout 
            concept="Quiet Intelligence™" 
            description="The belief that the best technology helps without demanding attention. Systems should anticipate needs and act invisibly, reducing cognitive load." 
          />
          <ConceptCallout 
            concept="Living Craft™" 
            description="Products are never finished; they are continuously refined. We view software as a living organism that evolves, adapts, and matures over time." 
          />
          <ConceptCallout 
            concept="Spatial Thinking™" 
            description="Every digital experience must understand the physical world in which it exists. Digital boundaries should dissolve into physical environments." 
          />
          <ConceptCallout 
            concept="Long Horizon™" 
            description="A commitment to building systems that remain valuable for decades, ignoring the allure of short-term trends that fade within months." 
          />
        </div>
      </Section>

      {/* 4. OUR BELIEFS */}
      <Section className="bg-[#F7F8FA] border-y border-[#E9EBEF] rounded-3xl">
        <SectionHeader title="Our Beliefs" subtitle="Great companies are remembered for the ideas they introduce into the world." />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          <div className="flex flex-col gap-10">
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">Technology should explain itself.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">Complexity is a failure of design. Users should never need a manual to understand how to interact with their environment. If an interface requires explanation, it requires refinement.</p>
            </div>
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">Privacy is fundamental.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">Privacy is not a feature; it is a human right. Spatial intelligence requires profound trust, and that trust is earned by building systems that protect user data at an architectural level.</p>
            </div>
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">Intelligence should remain transparent.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">Black boxes create anxiety. AI should be a tool that humans can understand, direct, and audit. We build transparent models that explain their reasoning.</p>
            </div>
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">People should stay in control.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">Technology is an amplifier of human agency, not a replacement for it. Our systems suggest, illuminate, and guide, but the final decision always rests with the human.</p>
            </div>
          </div>

          <div className="flex flex-col gap-10">
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">Curiosity should be encouraged.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">Exploration is a deeply human instinct. Our products are designed to reward curiosity, uncovering the serendipitous moments and hidden opportunities around us.</p>
            </div>
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">Technology should reduce complexity.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">The physical world is chaotic. Software should not add to the noise. We ruthlessly edit our features until only the essential remains.</p>
            </div>
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">Design should disappear into the experience.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">When design is perfect, it becomes invisible. Users should only notice how effortlessly they achieved their goal.</p>
            </div>
            <div>
              <h4 className="text-[18px] text-[#111318] font-semibold mb-2">Human wellbeing matters more than engagement.</h4>
              <p className="text-[14px] text-[#666B75] leading-relaxed">We do not track &ldquo;time in app&rdquo; as a metric of success. If our platform helps you find what you need and then allows you to put your phone away, we have succeeded.</p>
            </div>
          </div>

        </div>
      </Section>

      {/* 5. THE FUTURE WE'RE BUILDING */}
      <Section>
        <SectionHeader title="The Horizon" subtitle="Imagine a world where technology understands context." />
        
        <div className="flex flex-col gap-6 max-w-[800px] mb-12">
          <p className="text-[18px] md:text-[22px] text-[#111318] font-light leading-relaxed">Imagine a world where cities become effortlessly understandable. Where you never feel lost, not just geographically, but contextually.</p>
          <p className="text-[18px] md:text-[22px] text-[#111318] font-light leading-relaxed">Imagine a world where people discover more. Where hidden opportunities and vibrant local events reveal themselves to you exactly when you are open to them.</p>
          <p className="text-[18px] md:text-[22px] text-[#4F6EF7] font-serif-editorial font-normal leading-relaxed">Imagine a world where computing fades entirely into the background, and the physical world becomes easier to understand.</p>
        </div>

        <Blockquote 
          quote="Enduring ideas matter infinitely more than rapid feature expansion. We are not in a rush to be everything to everyone; we are taking our time to be essential."
          author="Rheole Founding Philosophy"
        />
      </Section>

    </div>
  );
}
