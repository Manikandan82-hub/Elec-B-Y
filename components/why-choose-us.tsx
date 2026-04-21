"use client"

import { motion } from "framer-motion"
import { Clock, UserCheck, BadgeDollarSign, Zap, Shield, ThumbsUp } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: Clock,
    title: "48 Hours Service",
    description: "We guarantee project completion within 48 hours for standard services.",
    stat: "48h",
  },
  {
    icon: UserCheck,
    title: "Verified Professionals",
    description: "All our electricians are licensed, certified, and background-checked.",
    stat: "100%",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Pricing",
    description: "Transparent pricing with no hidden fees. Free estimates for all projects.",
    stat: "Best",
  },
  {
    icon: Zap,
    title: "Fast Response",
    description: "Average response time of 30 minutes for emergency calls.",
    stat: "30min",
  },
]

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "5000+", label: "Projects Completed" },
  { value: "99%", label: "Customer Satisfaction" },
  { value: "24/7", label: "Emergency Support" },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              Why Choose Us
            </span>
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Trusted by Thousands of Homeowners
            </h2>
            <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
              We combine expertise, reliability, and exceptional customer service to deliver 
              the best electrical solutions for your home and business.
            </p>

            {/* Features Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature, idx) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image & Stats */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="https://images.pexels.com/photos/8005368/pexels-photo-8005368.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional electrician team"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Stats Overlay */}
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className="rounded-xl bg-card p-4 text-center shadow-lg border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 rounded-3xl bg-card p-8 border border-border shadow-md"
        >
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <p className="font-bold text-foreground">Licensed & Insured</p>
              <p className="text-sm text-muted-foreground">Full coverage protection</p>
            </div>
          </div>
          <div className="hidden lg:block h-12 w-px bg-border" />
          <div className="flex items-center gap-3">
            <ThumbsUp className="h-8 w-8 text-primary" />
            <div>
              <p className="font-bold text-foreground">Satisfaction Guaranteed</p>
              <p className="text-sm text-muted-foreground">100% money-back guarantee</p>
            </div>
          </div>
          <div className="hidden lg:block h-12 w-px bg-border " />
          <div className="flex items-center gap-3">
            <Zap className="h-8 w-8 text-primary" />
            <div>
              <p className="font-bold text-foreground">Same Day Service</p>
              <p className="text-sm text-muted-foreground">Quick turnaround times</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

