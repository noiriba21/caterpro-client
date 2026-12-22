import Hero from "@/components/home/Hero";
import FeaturedPackages from "@/components/home/FeaturedPackages";
import HowItWorks from "@/components/home/HowItWorks";
import Categories from "@/components/home/Categories";
import WhyChoose from "@/components/home/WhyChoose";
import Testimonials from "@/components/home/Testimonials";
import PartnerCTA from "@/components/home/PartnerCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedPackages />
      <HowItWorks />
      <Categories />
      <WhyChoose />
      <Testimonials />
      <PartnerCTA />
    </>
  );
}