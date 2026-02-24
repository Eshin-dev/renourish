import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { Pillars } from "@/components/Pillars";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Testimonials } from "@/components/Testimonials";
import { SocialLinks } from "@/components/SocialLinks";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Pillars />
        <Services />
        <Testimonials />
        <SocialLinks />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
