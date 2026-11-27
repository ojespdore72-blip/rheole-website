"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if consent has already been given
    const consent = localStorage.getItem("rheole_cookie_consent");
    if (!consent) {
      // Trigger entry animation after brief delay
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("rheole_cookie_consent", "accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("rheole_cookie_consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md bg-white/95 backdrop-blur-md border border-[#E9EBEF] p-6 rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.08)] z-50 flex flex-col gap-4 font-sans text-left"
        >
          <div className="flex flex-col gap-1">
            <h4 id="cookie-title" className="text-xs uppercase tracking-widest text-[#4F6EF7] font-semibold">
              Privacy Preference
            </h4>
            <p id="cookie-desc" className="text-[12px] leading-relaxed text-[#666B75]">
              We respect your right to privacy. Rheole uses minimal cookies to optimize routing efficiency and evaluate platform performance. No tracking signals are shared with third parties.
            </p>
          </div>

          <div className="flex gap-4 items-center justify-end mt-1 text-[11px] uppercase tracking-widest font-medium">
            <button
              onClick={handleDecline}
              aria-label="Decline performance cookies"
              className="text-[#666B75] hover:text-[#111318] transition-colors py-2 px-3 focus:outline-none cursor-pointer"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              aria-label="Accept performance cookies"
              className="bg-[#111318] text-white hover:bg-[#4F6EF7] px-5 py-2 rounded-full transition-all duration-200 focus:outline-none cursor-pointer"
            >
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
