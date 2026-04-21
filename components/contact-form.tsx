"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  "Wiring & Rewiring",
  "Switch & Outlet Repair",
  "Electrical Installation",
  "Emergency Repair",
  "Panel Upgrade",
  "Lighting Installation",
  "Commercial Services",
  "Other",
];

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (234) 567-890",
    href: "tel:+1234567890",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@electropro.com",
    href: "mailto:info@electropro.com",
  },
];

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-16"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Contact Us
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">Get a Free Quote</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Fill out the form below and we&apos;ll get back to you within 30
            minutes. Or contact us directly using the information provided.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl bg-card border border-border shadow-lg"
        >
          <div className="grid lg:grid-cols-2">
            {/* Left side Image (Electrician) */}
            <div className="relative hidden w-full h-full lg:block bg-secondary min-h-[600px]">
              <Image
                src="https://images.pexels.com/photos/5691590/pexels-photo-5691590.jpeg"
                alt="Expert electrician working on an electrical panel"
                fill
                className="object-cover object-right"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Contact Info Overlay overlaying the image */}
              <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-background/95 p-6 backdrop-blur shadow-xl border border-border/50">
                <h3 className="mb-4 text-xl font-bold text-foreground">
                  Need Immediate Help?
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <div key={item.title} className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors hover:bg-primary/20">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {item.title}
                        </p>
                        <a
                          href={item.href}
                          className="font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side form */}
            <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center relative">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[400px] flex-col items-center justify-center text-center py-10"
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Send className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="mb-2 text-3xl font-bold text-card-foreground">
                    Thank You!
                  </h3>
                  <p className="mb-8 text-muted-foreground max-w-sm mx-auto">
                    Your message has been sent successfully. Our team will get
                    back to you shortly.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2 relative">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-foreground"
                      >
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        required
                        className="h-12 bg-secondary/30 focus:bg-background transition-colors"
                      />
                    </div>
                    <div className="space-y-2 relative">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-foreground"
                      >
                        Phone Number <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+1 (234) 567-890"
                        required
                        className="h-12 bg-secondary/30 focus:bg-background transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 relative">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground"
                    >
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      className="h-12 bg-secondary/30 focus:bg-background transition-colors"
                    />
                  </div>

                  <div className="space-y-2 relative">
                    <label
                      htmlFor="service"
                      className="text-sm font-medium text-foreground"
                    >
                      Service Required{" "}
                      <span className="text-destructive">*</span>
                    </label>
                    <Select name="service" required>
                      <SelectTrigger className="h-12 bg-secondary/30 focus:bg-background transition-colors">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem
                            key={service}
                            value={service.toLowerCase()}
                          >
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 relative">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your electrical needs..."
                      rows={5}
                      className="resize-none bg-secondary/30 focus:bg-background transition-colors"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="h-14 w-full bg-primary text-lg text-primary-foreground hover:bg-primary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="h-5 w-5 animate-spin"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-5 w-5" />
                        Get Free Quote
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
