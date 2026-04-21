"use client";

import { motion } from "framer-motion";
import { MapPin, CheckCircle } from "lucide-react";

const areas = [
  { name: "Downtown", description: "Full coverage" },
  { name: "Westside", description: "Full coverage" },
  { name: "Eastside", description: "Full coverage" },
  { name: "North District", description: "Full coverage" },
  { name: "South District", description: "Full coverage" },
  { name: "Central City", description: "Full coverage" },
  { name: "Suburbs", description: "Full coverage" },
  { name: "Industrial Zone", description: "Full coverage" },
  { name: "Business Park", description: "Full coverage" },
  { name: "Residential Hills", description: "Full coverage" },
  { name: "Lakefront", description: "Full coverage" },
  { name: "Airport Area", description: "Full coverage" },
];

export function ServiceAreas() {
  return (
    <section
      id="areas"
      className="bg-background py-16 md:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 text-center md:mb-16">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
          >
            Service Areas
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-3xl font-bold text-foreground md:text-5xl"
          >
            <span className="text-balance">Areas We Serve</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground"
          >
            We provide professional electrical services across the metropolitan
            area and surrounding regions. Check if we cover your location.
          </motion.p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-secondary shadow-2xl lg:aspect-auto lg:min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30591910525!2d-74.25986432970718!3d40.697149422113014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Areas Map"
              className="absolute inset-0"
            />
          </motion.div>

          {/* Areas List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/20">
                <MapPin className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  Coverage Neighborhoods
                </h3>
                <p className="text-muted-foreground">
                  Certified experts in all major districts
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2">
              {areas.map((area, idx) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.05 }}
                  className="flex items-center gap-3 rounded-2xl border border-transparent bg-muted/50 p-4 transition-all hover:bg-primary/5 hover:border-primary/20 hover:shadow-md group"
                >
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:scale-110" />
                  <div>
                    <p className="font-bold text-foreground">{area.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {area.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-8 rounded-2xl bg-primary/5 border border-primary/10 p-6 text-center"
            >
              <p className="text-foreground">
                <strong className="text-primary">
                  Don't see your neighborhood?
                </strong>{" "}
                Contact us to check availability. We are rapidly expanding our
                service coverage.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
