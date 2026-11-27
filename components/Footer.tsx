"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp, Globe } from "lucide-react";
import RheoleLogo from "./logo";

const footerData = {
  Platform: ["Discover", "Navigation", "Connect", "Intelligence"],
  Technology: ["Developers", "APIs", "Documentation", "SDKs", "Status"],
  Research: ["Publications", "Case Studies", "AI", "Urban Computing"],
  Company: ["About", "Founder's Letter", "Manifesto", "Careers", "Contact", "Newsroom", "Brand"],
  Trust: ["Security", "Privacy", "Trust Center", "Community Guidelines", "Terms"],
  Developers: ["GitHub", "API Reference", "SDK Downloads", "Examples", "Support"],
  Resources: ["Blog", "Help Center", "FAQ", "Roadmap", "Release Notes"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookies", "Licenses", "Open Source", "Accessibility"]
};

const getRoute = (link: string) => {
  const overrides: Record<string, string> = {
    // Platform Dropdowns
    "Places": "/platform/discover/places",
    "Events": "/platform/discover/events",
    "Communities": "/platform/discover/communities",
    "Businesses": "/platform/discover/businesses",
    "New exploration": "/platform/discover/exploration",
    "Smart routing": "/platform/navigation/smart-routing",
    "Live traffic": "/platform/navigation/live-traffic",
    "Transit": "/platform/navigation/transit",
    "Movement": "/platform/navigation/movement-intelligence",
    "Friends": "/platform/connect/friends",
    "Opportunities": "/platform/connect/opportunity-intelligence",
    "Local groups": "/platform/connect/local-coordination",
    "Nearby Presence": "/platform/connect/presence-intelligence",
    "Neighbourhood": "/platform/connect/neighbourhood-intelligence",
    "User intent": "/platform/intelligence/intent-intelligence",
    "Contextual intelligence": "/platform/intelligence/context-intelligence",
    "Curiosity Intelligence": "/platform/intelligence/curiosity-intelligence",
    "Personal rhythm": "/platform/intelligence/rhythm-intelligence",
    
    // Research
    "Intent Intelligence": "/research/core-research/intent-intelligence",
    "Context Intelligence": "/research/core-research/context-intelligence",
    "Spatial Intelligence": "/research/core-research/spatial-intelligence",
    "Urban Computing": "/research/urban-computing",
    "Ambient AI": "/research/applied-ai/ambient-ai",
    "Human Mobility": "/research/applied-ai/human-mobility",
    "Environmental Intelligence": "/research/applied-ai/environmental-intelligence",
    "AI Transparency": "/research/applied-ai/ai-transparency",
    "Whitepapers": "/research/publications/whitepapers",
    "Case Studies": "/research/case-studies",
    "Engineering Notes": "/research/publications/engineering-notes",
    "Research Blog": "/research/publications/research-blog",
    
    // Technology
    "Developers": "/developers",
    "APIs": "/rest-apis",
    "AI Architecture": "/technology/engineering/ai-architecture",
    "Spatial Computing": "/technology/engineering/spatial-computing",
    "Privacy Architecture": "/technology/engineering/privacy-architecture",
    "SDKs": "/technology/developer-platform/sdks",
    "REST APIs": "/platform/api-references",
    "Realtime APIs": "/technology/developer-platform/realtime-apis",
    "Authentication": "/technology/developer-platform/authentication",
    "Status": "/technology/resources/status",
    "Roadmap": "/technology/resources/roadmap",
    "Documentation": "/technology/resources/documentation",
    "Interactive Playground": "/technology/resources/interactive-playground",
    "GitHub": "https://github.com/rheole",
    "API Reference": "/platform/api-references",
    "SDK Downloads": "/technology/developer-platform/sdks",
    "Support": "/platform/support",
    
    // Company
    "About Us": "/company/about/about-us",
    "About": "/company/about/about-us",
    "Founder's Letter": "/founder-letter",
    "Manifesto": "/company/about/manifesto",
    "Mission": "/company/about/mission",
    "Careers": "/company/about/careers",
    "Security": "/company/trust/security",
    "Trust Center": "/company/trust/trust-center",
    "Privacy": "/company/trust/privacy",
    "Privacy Policy": "/company/trust/privacy",
    "Contact": "/company/connect/contact",
    "Newsroom": "/company/connect/newsroom",
    "Brand Assets": "/company/connect/brand-assets",
    "Press": "/company/connect/press",
    
    // Legal
    "Cookies": "/legal/cookies",
    
    // Bottom Pillar routes
    "Discover": "/platform/discover",
    "Navigation": "/platform/navigation",
    "Connect": "/platform/connect",
    "Intelligence": "/platform/intelligence",
    
    // Resources
    "Blog": "/resources/blog",
    "Help Center": "/resources/help-center",
    "FAQ": "/resources/faq",
    
    // Research
    "AI": "/research/ai-research",
  };
  return overrides[link] || `/${link.toLowerCase().replace(/\s+/g, '-')}`;
};

export default function Footer({ isGlobal = false }: { isGlobal?: boolean }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#F7F8FA] border-t border-[#E9EBEF] pt-24 pb-12 overflow-hidden z-10 relative font-sans">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-20">
        
        {/* Top Editorial Section */}
        <div className="flex flex-col items-start gap-5 max-w-[800px]">
          <RheoleLogo className="h-[22px] w-auto opacity-95 self-start" />
          <h2 className="text-[24px] md:text-[34px] text-[#111318] font-serif-editorial font-light leading-[1.2] tracking-tight">
            Designed to understand the world around you.
          </h2>
          <p className="text-[15px] md:text-[17px] text-[#666B75] font-light leading-relaxed max-w-[620px]">
            Rheole is a spatial intelligence platform bridging the gap between human intent and physical reality. We build tools that make cities legible, navigable, and connected.
          </p>
        </div>

        {/* Massive 8-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-x-6 gap-y-12 pt-8 border-t border-[#E9EBEF]">
          {Object.entries(footerData).map(([title, links]) => (
            <div key={title} className="flex flex-col gap-5">
              <h4 className="text-[12px] font-semibold text-[#111318] tracking-wider uppercase text-[11px]">
                {title}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => {
                  const route = getRoute(link);
                  return (
                  <li key={link}>
                    <Link 
                      href={route}
                      prefetch={false}
                      className="group inline-flex items-center gap-1 text-[13px] text-[#666B75] transition-colors duration-200 hover:text-[#111318] outline-none focus-visible:ring-2 focus-visible:ring-[#4F6EF7]/40 rounded-sm"
                    >
                      <span className="relative">
                        {link}
                        <span className="absolute left-0 -bottom-0.5 w-full h-[1px] bg-[#111318] scale-x-0 origin-left transition-transform duration-200 ease-out group-hover:scale-x-100 opacity-60" />
                      </span>
                    </Link>
                  </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer Section */}
        <div className="flex flex-col gap-8 pt-8 border-t border-[#E9EBEF]">
          {/* Top of Bottom Footer: Social & Tools */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-5 text-[#9297A1]">
              <span className="text-[12px] font-medium text-[#666B75]">Spatial Intelligence for Urban Reality</span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="relative flex items-center group cursor-pointer">
                <Globe size={15} strokeWidth={1.5} className="absolute left-0 text-[#666B75] group-hover:text-[#111318] pointer-events-none transition-colors" />
                <select className="appearance-none bg-transparent text-[13px] text-[#666B75] group-hover:text-[#111318] transition-colors pl-6 pr-2 py-1 cursor-pointer outline-none border-none">
                  <option value="in" className="bg-white text-[#111318]">English (IN)</option>
                  <option value="us" className="bg-white text-[#111318]">English (US)</option>
                  <option value="uk" className="bg-white text-[#111318]">English (UK)</option>
                </select>
              </div>
              <button 
                onClick={scrollToTop}
                className="flex items-center gap-2 text-[13px] text-[#666B75] hover:text-[#111318] transition-colors group cursor-pointer"
              >
                Back to top
                <div className="w-6 h-6 rounded-full bg-[#E9EBEF] flex items-center justify-center group-hover:bg-[#111318] group-hover:text-white transition-colors">
                  <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </button>
            </div>
          </div>

          {/* Bottom of Bottom Footer: Legal & Copyright */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 text-[12px] text-[#9297A1]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <p>Copyright © 2026 Rheole Technologies Pvt. Ltd. All rights reserved.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/company/trust/privacy" prefetch={false} className="hover:text-[#111318] transition-colors">Privacy Policy</Link>
              <span className="hidden lg:block w-1 h-1 rounded-full bg-[#CBD0D8]" />
              <Link href="/terms" prefetch={false} className="hover:text-[#111318] transition-colors">Terms of Use</Link>
              <span className="hidden lg:block w-1 h-1 rounded-full bg-[#CBD0D8]" />
              <Link href="/founder-letter" prefetch={false} className="hover:text-[#4F6EF7] font-medium transition-colors">Founder's Letter</Link>
              <span className="hidden lg:block w-1 h-1 rounded-full bg-[#CBD0D8]" />
              <Link href="/sitemap.xml" prefetch={false} className="hover:text-[#111318] transition-colors">Site Map</Link>
              <span className="w-1 h-1 rounded-full bg-[#CBD0D8] ml-1" />
              <span>Version 2.0.0</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
