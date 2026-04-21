"use client";

import { Button } from "@/components/ui/button";
import {
  Phone,
  MessageCircle,
  FileText,
  Shield,
  Clock,
  Award,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 md:py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2"
            >
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Available 24/7
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mb-6 text-4xl font-bold leading-tight text-secondary-foreground md:text-5xl lg:text-6xl"
            >
              <span className="text-balance">24/7 Emergency</span>{" "}
              <span className="text-primary">Electrician</span>{" "}
              <span className="text-balance">Services</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mb-8 text-lg text-secondary-foreground/70 md:text-xl"
            >
              Fast, reliable, and affordable electrical solutions for your home
              and business. Our certified professionals are just a call away.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <Button
                asChild
                size="lg"
                className="h-12 bg-primary px-6 text-sm sm:text-base whitespace-nowrap text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95"
              >
                <a href="tel:+1234567890" className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-primary px-6 text-sm sm:text-base text-primary hover:bg-primary hover:text-primary-foreground transition-transform hover:scale-105 active:scale-95"
              >
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="h-12 bg-secondary-foreground/10 px-6 text-sm sm:text-base text-secondary-foreground hover:bg-secondary-foreground/20 transition-transform hover:scale-105 active:scale-95"
              >
                <a href="#contact" className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Get Quote
                </a>
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
            >
              <div className="flex items-center gap-2 text-secondary-foreground/70">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-foreground/70">
                <Award className="h-5 w-5 text-primary" />
                <span className="text-sm">15+ Years Experience</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="relative block mt-0 lg:mt-0"
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional electrician working"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary"
        />
      </div>
    </section>
  );
}
