"use client";

import { Phone, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function StickyCTA() {
  return (
    <>
      {/* Desktop Floating Actions */}
      <div className="fixed bottom-8 right-8 z-50 flex-col gap-4 flex">
        {/* Phone Button with Pulse */}
        <motion.a
          initial={{ opacity: 0, x: 20, scale: 0.5 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: "spring", delay: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="tel:+1234567890"
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl"
          aria-label="Call us now"
        >
          {/* Pulse Effect */}
          <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-20" />
          <Phone className="relative z-10 h-7 w-7" />

          {/* Tooltip */}
          <span className="absolute right-full mr-4 whitespace-nowrap rounded-lg bg-card px-3 py-1 text-sm font-bold opacity-0 shadow-md transition-opacity group-hover:opacity-100 border border-border text-foreground">
            Emergency Call
          </span>
        </motion.a>

        {/* WhatsApp Button */}
        <motion.a
          initial={{ opacity: 0, x: 20, scale: 0.5 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: "spring", delay: 1.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="h-8 w-8" />
          {/* Tooltip */}
          <span className="absolute right-full mr-4 whitespace-nowrap rounded-lg bg-card px-3 py-1 text-sm font-bold opacity-0 shadow-md transition-opacity group-hover:opacity-100 border border-border text-foreground">
            WhatsApp Us
          </span>
        </motion.a>
      </div>
    </>
  );
}
