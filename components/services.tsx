"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Cable, Lightbulb, Plug, AlertTriangle, Home, Building2, CircuitBoard, Wrench } from "lucide-react"

const services = [
  {
    icon: Cable,
    title: "Wiring",
    description: "Complete electrical wiring for new constructions and rewiring for existing buildings.",
  },
  {
    icon: Lightbulb,
    title: "Switch Repair",
    description: "Quick and reliable switch and outlet repairs to keep your home safe and functional.",
  },
  {
    icon: Plug,
    title: "Installation",
    description: "Professional installation of electrical fixtures, appliances, and lighting systems.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Fix",
    description: "24/7 emergency electrical services for power outages and urgent repairs.",
  },
  {
    icon: Home,
    title: "Residential",
    description: "Complete electrical solutions for homes, apartments, and residential complexes.",
  },
  {
    icon: Building2,
    title: "Commercial",
    description: "Industrial and commercial electrical services for businesses of all sizes.",
  },
  {
    icon: CircuitBoard,
    title: "Panel Upgrade",
    description: "Electrical panel upgrades and modernization for improved safety and capacity.",
  },
  {
    icon: Wrench,
    title: "Maintenance",
    description: "Regular electrical maintenance and inspections to prevent costly repairs.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function Services() {
  return (
    <section id="services" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 text-center md:mb-16">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
          >
            Our Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-3xl font-bold text-foreground md:text-4xl"
          >
            <span className="text-balance">Expert Electrical Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-2xl text-muted-foreground"
          >
            From simple repairs to complex installations, we provide comprehensive electrical 
            services tailored to your needs.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Card 
                className="group h-full border-border bg-card transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-xl"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:scale-110 group-hover:rotate-3">
                    <service.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-card-foreground group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

