"use client"

import { motion } from "framer-motion"
import { Phone, FileText, UserCheck, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Contact Us",
    description: "Reach out via phone, WhatsApp, or our contact form. We're available 24/7.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Get Quote",
    description: "Receive a free, no-obligation estimate for your electrical project.",
  },
  {
    icon: UserCheck,
    step: "03",
    title: "Service Assigned",
    description: "A verified, skilled electrician is assigned to handle your project.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Work Completed",
    description: "Job done with quality assurance and backed by our satisfaction guarantee.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function Process() {
  return (
    <section id="process" className="bg-secondary py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 text-center md:mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-2 text-sm font-semibold text-primary"
          >
            How It Works
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-3xl font-bold text-secondary-foreground md:text-5xl"
          >
            <span className="text-balance">Simple 4-Step Process</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-secondary-foreground/70"
          >
            Getting your electrical work done has never been easier. Follow these simple steps 
            to get started.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "calc(100% - 200px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
            className="absolute left-1/2 top-[40px] hidden h-0.5 -translate-x-1/2 bg-gradient-to-r from-primary/0 via-primary to-primary/0 lg:block" 
          />
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((item, index) => (
              <motion.div key={item.step} variants={itemVariants} className="relative text-center group">
                {/* Step Number */}
                <div className="relative mx-auto mb-6">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-all duration-300 group-hover:shadow-primary/40"
                  >
                    <item.icon className="h-9 w-9" />
                  </motion.div>
                  <span className="absolute -right-2 -top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-secondary-foreground text-sm font-bold text-secondary shadow-lg">
                    {item.step}
                  </span>
                </div>
                
                <h3 className="mb-2 text-xl font-bold text-secondary-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-secondary-foreground/70 leading-relaxed">{item.description}</p>

                {/* Arrow for larger screens (optional visual enhancement) */}
                {index < steps.length - 1 && (
                  <div className="absolute -right-4 top-8 hidden text-primary/30 lg:block group-hover:text-primary transition-colors">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

