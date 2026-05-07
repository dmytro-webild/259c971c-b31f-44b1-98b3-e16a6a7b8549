"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, Clock, DollarSign, Shield, ShieldCheck, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="large"
        background="noiseDiagonalGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Projects",
          id: "#projects",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="FloorPro USA"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="Premium Flooring Solutions Across the USA"
      description="Transform your space with expert flooring installation. High-quality materials and professional service. Call now to get your free estimate."
      buttons={[
        {
          text: "Call Now: 844-508-4100",
          href: "tel:8445084100",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-people-watching-smartphone-office_23-2147668943.jpg"
      imageAlt="Professional flooring installation"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-man-working-house_23-2149343974.jpg",
          alt: "Full shot man working in house",
        },
        {
          src: "http://img.b2bpic.net/free-photo/circular-saw-carpenter-using-circular-saw-wood_169016-17037.jpg",
          alt: "Circular saw carpenter using a circular saw for wood",
        },
        {
          src: "http://img.b2bpic.net/free-photo/worker-processing-floor-with-laminated-flooring-boards_231208-4211.jpg",
          alt: "Worker processing a floor with laminated flooring boards",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-woman-tiling-floor_23-2149343996.jpg",
          alt: "Full shot woman tiling floor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-man-looking-away_23-2148384480.jpg",
          alt: "Full shot of man looking away",
        },
      ]}
      avatarText="Join 10,000+ satisfied homeowners."
      marqueeItems={[
        {
          type: "text-icon",
          text: "Licensed & Insured",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "10-Year Warranty",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Fast Installation",
          icon: Clock,
        },
        {
          type: "text-icon",
          text: "Top-Rated Quality",
          icon: Star,
        },
        {
          type: "text-icon",
          text: "Competitive Prices",
          icon: DollarSign,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="About Us"
      title="Decades of Flooring Excellence"
      description="We are committed to providing top-tier flooring services that bring beauty and value to every home. Our licensed professionals handle everything from design to final install."
      subdescription="Dedicated to quality, speed, and 100% customer satisfaction."
      icon={Shield}
      imageSrc="http://img.b2bpic.net/free-photo/home-tile-improvement-handyman-with-level-laying-down-tile-floor_231208-6795.jpg"
      imageAlt="Our expert installers"
      mediaAnimation="opacity"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Hardwood Flooring",
          description: "Classic and timeless, our hardwood selection adds unmatched character to any room.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-putting-up-decorative-vinyls_23-2149683468.jpg",
        },
        {
          title: "Ceramic & Stone Tiles",
          description: "Durable, moisture-resistant solutions perfect for kitchens, bathrooms, and high-traffic areas.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-concrete-interior-with-architectural-columns-structures_1048-17299.jpg",
        },
        {
          title: "Luxury Carpet",
          description: "Soft, comfortable, and stain-resistant carpeting designed for modern lifestyle needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/wood-warm-texture-empty-background_1194-287534.jpg",
        },
      ]}
      title="Our Flooring Services"
      description="Comprehensive flooring solutions designed for durability, style, and long-lasting beauty."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          brand: "ProFloor",
          name: "Oak Elite Planks",
          price: "Contact for pricing",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-tables-different-colors_1253-303.jpg",
        },
        {
          id: "2",
          brand: "VinylMax",
          name: "Luxury Vinyl Plank",
          price: "Contact for pricing",
          rating: 5,
          reviewCount: "89",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-wood-texture-background_23-2148935984.jpg",
        },
        {
          id: "3",
          brand: "StoneWorks",
          name: "Italian Ceramic Tile",
          price: "Contact for pricing",
          rating: 4,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/raw-uncooked-pastas-isolated-marble-surface_114579-34567.jpg",
        },
        {
          id: "4",
          brand: "Durabuild",
          name: "Engineered Hardwood",
          price: "Contact for pricing",
          rating: 5,
          reviewCount: "67",
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-texture_23-2147773381.jpg",
        },
        {
          id: "5",
          brand: "ComfortStep",
          name: "Plush Carpet Tiles",
          price: "Contact for pricing",
          rating: 5,
          reviewCount: "102",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-granite-texture_23-2147626005.jpg",
        },
        {
          id: "6",
          brand: "DesignTile",
          name: "Patterned Floor Tile",
          price: "Contact for pricing",
          rating: 4,
          reviewCount: "34",
          imageSrc: "http://img.b2bpic.net/free-photo/hexagon-gray-marble-tiles-patterned-background_53876-167246.jpg",
        },
      ]}
      title="Top-Rated Products"
      description="High-performance flooring materials sourced from top manufacturers."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "10k+",
          title: "Floors Installed",
          description: "Residential & commercial projects.",
          imageSrc: "http://img.b2bpic.net/free-photo/architectural-blueprints_1359-441.jpg",
        },
        {
          id: "2",
          value: "25+",
          title: "Years Experience",
          description: "Expertise you can trust.",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-tools-set-damaged-mosquito-wire-screen-which-need-be-fixed_1150-6581.jpg",
        },
        {
          id: "3",
          value: "4.9/5",
          title: "Customer Rating",
          description: "Consistently high reviews.",
          imageSrc: "http://img.b2bpic.net/free-photo/jeweler-hands-using-mechanical-tools_23-2148643242.jpg",
        },
      ]}
      title="Why Choose FloorPro"
      description="Proven results for thousands of satisfied customers across the nation."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          title: "Exceptional Service",
          quote: "The team transformed my living room floor in one day. Highly recommended!",
          name: "Sarah J.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-greyhaired-woman-smiling-confident-drinking-coffee-new-home_839833-34774.jpg",
        },
        {
          id: "2",
          title: "Best in Business",
          quote: "Fantastic selection and even better installation quality.",
          name: "Mark D.",
          role: "Office Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-talking-phone-standing-office-desk_23-2147668760.jpg",
        },
        {
          id: "3",
          title: "Looks Amazing",
          quote: "Our kitchen looks completely different with our new tiles. Thank you!",
          name: "Linda P.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-young-woman-holding-coffee-cup-while-working-laptop-workplace_23-2148204005.jpg",
        },
        {
          id: "4",
          title: "Professional & Fast",
          quote: "Fast, clean, and very professional. Would call again for sure.",
          name: "Robert B.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/realistic-modern-interior-design_23-2151439817.jpg",
        },
        {
          id: "5",
          title: "Great Value",
          quote: "Excellent price for the quality delivered. Very satisfied.",
          name: "Nancy K.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-kitchen-design-interior_23-2150954768.jpg",
        },
      ]}
      title="Hear From Our Customers"
      description="See why homeowners across the USA trust FloorPro with their flooring needs."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How fast can you start?",
          content: "We offer quick scheduling, often starting jobs within 48 hours.",
        },
        {
          id: "2",
          title: "Do you do commercial jobs?",
          content: "Yes, we specialize in both residential and high-traffic commercial flooring.",
        },
        {
          id: "3",
          title: "Is the quote free?",
          content: "Yes, all our site inspections and estimates are completely free.",
        },
      ]}
      title="Common Flooring Questions"
      description="Have questions? We have answers. Get help fast."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Ready to transform your home?"
      title="Get a Free Estimate Today"
      description="Call us to discuss your project or request a free onsite assessment. We're ready when you are."
      buttons={[
        {
          text: "Call Now: 844-508-4100",
          href: "tel:8445084100",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Projects",
              href: "#projects",
            },
          ],
        },
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="FloorPro USA"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
