"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardEleven from '@/components/sections/feature/FeatureCardEleven';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Award, Heart, Users, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="mediumSizeExtraSmallSpacing"
      background="fluid"
      cardStyle="gradient-radial"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Serene Yoga"
          navItems={[
            { name: "Classes", id: "classes" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{
            text: "Book a Class",
            href: "contact"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Find Your Inner Peace"
          description="Experience transformative yoga practices designed to nurture your body, calm your mind, and elevate your spirit. Join our welcoming community today."
          tag="Wellness & Mindfulness"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835848979-vpqjcnna.jpg"
          imageAlt="Peaceful yoga meditation practice in serene studio"
          buttons={[
            { text: "Book Your First Class", href: "contact" },
            { text: "View Schedule", href: "classes" }
          ]}
        />
      </div>
      
      <div id="about" data-section="about">
        <AboutMetric
          title="Yoga for Everyone - Transform Your Life Through Practice"
          metrics={[
            { icon: Heart, label: "Years of Experience", value: "15+" },
            { icon: Users, label: "Active Members", value: "500+" },
            { icon: Zap, label: "Classes Per Week", value: "20" },
            { icon: Award, label: "Certified Instructors", value: "8" }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>
      
      <div id="classes" data-section="classes">
        <FeatureCardEleven
          title="Our Yoga Classes"
          description="Discover our diverse range of yoga practices tailored for every level and intention"
          tag="Class Offerings"
          features={[
            {
              id: 1,
              title: "Hatha Yoga",
              description: "Build strength and flexibility with this foundational practice. Perfect for beginners, Hatha focuses on holding poses and controlled breathing to develop balance and stability.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835849845-njuhcq9z.jpg",
              imageAlt: "Hatha yoga practice demonstrating foundational poses"
            },
            {
              id: 2,
              title: "Vinyasa Flow",
              description: "Experience dynamic movement synchronized with breath. Vinyasa classes flow smoothly from one pose to another, building endurance and creating a moving meditation.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835850877-7plxcga8.jpg",
              imageAlt: "Vinyasa flow yoga demonstrating dynamic movement sequences"
            },
            {
              id: 3,
              title: "Restorative Yoga",
              description: "Relax deeply and restore your nervous system. Using props and gentle poses held for longer periods, Restorative yoga is perfect for stress relief and recovery.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835851929-cke69kci.jpg",
              imageAlt: "Restorative yoga practice in peaceful relaxation"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          usePrimaryButtonImage={false}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Trusted by Our Community"
          description="Hear from our dedicated students about their yoga journey and transformation"
          testimonials={[
            {
              id: "1",
              title: "Life-Changing Practice",
              quote: "The yoga classes here completely transformed how I feel daily. I have more energy, better sleep, and a sense of calm I never had before. The instructors are truly passionate about what they do.",
              name: "Sarah Mitchell",
              role: "Marketing Professional",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835852979-f4oj6zsy.jpg",
              imageAlt: "Sarah Mitchell testimonial"
            },
            {
              id: "2",
              title: "Perfect for Beginners",
              quote: "I was nervous about starting yoga, but the welcoming atmosphere made me feel comfortable from day one. The instructors modify poses for all levels and really care about proper form.",
              name: "Michael Chen",
              role: "Corporate Executive",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835854251-z8pywg6x.jpg",
              imageAlt: "Michael Chen testimonial"
            },
            {
              id: "3",
              title: "Community & Connection",
              quote: "Beyond the physical practice, I've found an amazing community here. The studio feels like a sanctuary where everyone supports each other on their wellness journey.",
              name: "Emily Rodriguez",
              role: "Wellness Coach",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835855503-zoqva455.jpg",
              imageAlt: "Emily Rodriguez testimonial"
            },
            {
              id: "4",
              title: "Stress Relief & Balance",
              quote: "After dealing with chronic stress, yoga gave me tools to manage anxiety naturally. The combination of movement, breathing, and meditation has been incredibly healing.",
              name: "David Kim",
              role: "Software Engineer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835856526-92cddmha.jpg",
              imageAlt: "David Kim testimonial"
            }
          ]}
          variant="card"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>
      
      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about our yoga classes and studio"
          tag="Help & Support"
          faqs={[
            {
              id: "1",
              title: "Do I need prior yoga experience?",
              content: "Not at all! Our classes welcome students of all levels, from complete beginners to advanced practitioners. Instructors provide modifications for every pose, so you can practice at your own pace."
            },
            {
              id: "2",
              title: "What should I wear and bring?",
              content: "Wear comfortable, breathable clothing that allows freedom of movement. Bring a yoga mat, water bottle, and a towel. Props like blocks and straps are provided at the studio. Leave shoes at the door."
            },
            {
              id: "3",
              title: "How long are the classes?",
              content: "Most of our classes are 60 minutes long, with some beginner classes at 45 minutes and longer restorative sessions at 90 minutes. Check our schedule for specific durations."
            },
            {
              id: "4",
              title: "Can I attend if I'm pregnant?",
              content: "Yes! We offer prenatal yoga classes specifically designed for pregnancy. Please inform your instructor about your pregnancy so they can provide appropriate modifications."
            },
            {
              id: "5",
              title: "What is your cancellation policy?",
              content: "We understand life happens. You can cancel class bookings up to 24 hours before without penalty. Classes cancelled less than 24 hours before may incur a charge."
            },
            {
              id: "6",
              title: "Do you offer private sessions?",
              content: "Yes, we offer private one-on-one yoga sessions tailored to your specific needs and goals. Contact us for pricing and availability."
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835857560-3rlzq9iq.jpg"
          imageAlt="Serene yoga studio space"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          mediaPosition="right"
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Book Your First Class"
          description="Ready to start your yoga journey? Fill out the form below and we'll get back to you within 24 hours to confirm your booking."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Full Name", required: true },
            { name: "email", type: "email", placeholder: "your.email@example.com", required: true },
            { name: "phone", type: "tel", placeholder: "Your Phone Number", required: true },
            { name: "classType", type: "text", placeholder: "Preferred Class (Hatha, Vinyasa, etc.)", required: false }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your yoga experience and goals...",
            rows: 5,
            required: false
          }}
          useInvertedBackground="noInvert"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835857560-3rlzq9iq.jpg"
          imageAlt="Welcoming yoga studio interior"
          buttonText="Book My Class"
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SzEkxKoNyIbQ4hnQYui6BHsfB/uploaded-1765835848979-vpqjcnna.jpg"
          imageAlt="Yoga studio background"
          logoText="Serene Yoga"
          copyrightText="© 2025 Serene Yoga Studio. All rights reserved."
          columns={[
            {
              title: "Classes",
              items: [
                { label: "Hatha Yoga", href: "classes" },
                { label: "Vinyasa Flow", href: "classes" },
                { label: "Restorative Yoga", href: "classes" },
                { label: "View Full Schedule", href: "classes" }
              ]
            },
            {
              title: "Studio",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Instructors", href: "about" },
                { label: "Contact Us", href: "contact" },
                { label: "Testimonials", href: "testimonials" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "FAQ", href: "faq" },
                { label: "Booking Info", href: "contact" },
                { label: "Membership Plans", href: "classes" },
                { label: "Blog & Tips", href: "about" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}