import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Process } from "@/components/process"
import { Testimonials } from "@/components/testimonials"
import { ContactForm } from "@/components/contact-form"
import { ServiceAreas } from "@/components/service-areas"
import { StickyCTA } from "@/components/sticky-cta"
import { Footer } from "@/components/footer"

export default function ElectricianWebsite() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <ContactForm />
      <ServiceAreas />
      <Footer />
      <StickyCTA />
    </main>
  )
}
