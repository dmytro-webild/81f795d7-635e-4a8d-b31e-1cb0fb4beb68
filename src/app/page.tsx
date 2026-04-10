"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="grid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        { name: "Services", id: "services" },
        { name: "Portfolio", id: "portfolio" },
        { name: "Reviews", id: "reviews" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="TintPro"
      button={{
        text: "Book Now",        href: "#booking"}}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{ variant: "gradient-bars" }}
      title="Premium Window Tinting"
      description="We provide high-quality automotive window tinting designed to enhance your vehicle’s appearance, comfort, and protection. As a locally trusted business, we focus on precision, durability, and customer satisfaction—delivering clean installs and reliable service every time. Whether you’re looking to reduce heat, block UV rays, or upgrade your car’s look, we make the process fast, simple, and professional.."
      tag="5-Star Local Service"
      buttons={[
        { text: "Book Your Tint", href: "#booking" },
        { text: "Get a Quote", href: "#contact" },
      ]}
      carouselItems={[
        { id: "h1", imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-door-handle-modern-red-car_181624-12744.jpg", imageAlt: "luxury sports car dark studio" },
        { id: "h2", imageSrc: "http://img.b2bpic.net/free-photo/person-working-car-wrapping_23-2149342621.jpg", imageAlt: "window tinting professional finish" },
        { id: "h3", imageSrc: "http://img.b2bpic.net/free-photo/groom-bride-sitting-red-vintage-car_181624-30620.jpg", imageAlt: "car window tinting service professional" },
        { id: "h4", imageSrc: "http://img.b2bpic.net/free-photo/taxi-driver-getting-ready-customer_23-2149273201.jpg", imageAlt: "luxury car rainy night" },
        { id: "h5", imageSrc: "http://img.b2bpic.net/free-photo/direction-wheel-speedometer-black-car_114579-6113.jpg", imageAlt: "high performance car detail" },
        { id: "h6", imageSrc: "http://img.b2bpic.net/free-photo/car-buyer-choosing-his-favorite-vehicle-car-dealership_342744-715.jpg", imageAlt: "professional window tint shop" },
      ]}
      tagIcon={Star}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        { id: "f1", title: "Car Window Tinting", descriptions: ["Industry-leading, long-lasting tint films that block 99% of UV rays", "Industry leading standard"], imageSrc: "http://img.b2bpic.net/free-vector/neon-car-wash-sign-collection_23-2148158998.jpg" },
        { id: "f2", title: "Ceramic Tint", descriptions: ["Advanced nano-ceramic technology for superior heat rejection", "Maximum UV protection"], imageSrc: "http://img.b2bpic.net/free-photo/artistic-blurry-colorful-wallpaper-background_58702-8584.jpg" },
        { id: "f3", title: "Tint Removal", descriptions: ["Professional and safe film removal to protect your glass", "Restoring factory glass"], imageSrc: "http://img.b2bpic.net/free-vector/performance-meter-fire_78370-8346.jpg" },
      ]}
      title="Our Professional Services"
      description="We use high-quality materials to ensure your car looks great and stays cool."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Alex R.", role: "Owner", company: "Driver", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-holding-each-other-s-hand_23-2147891266.jpg" },
        { id: "2", name: "Sarah K.", role: "Client", company: "Driver", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-man-with-his-new-car_23-2148332983.jpg" },
        { id: "3", name: "Mike D.", role: "Enthusiast", company: "Driver", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/driver-dressed-elegant-costume_23-2149184243.jpg" },
        { id: "4", name: "Jessica B.", role: "Mom", company: "Driver", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/smiley-business-man-outdoor_23-2148479594.jpg" },
        { id: "5", name: "John S.", role: "Pro", company: "Driver", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/smiley-delivery-man-signing-paper_23-2148546131.jpg" },
      ]}
      kpiItems={[
        { value: "500+", label: "Cars Tinted" },
        { value: "100%", label: "Satisfied" },
        { value: "5.0", label: "Avg Rating" },
      ]}
      title="What Our Customers Say"
      description="Join hundreds of happy local drivers."
    />
  </div>

  <div id="booking" data-section="booking">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get Your Free Tinting Quote"
      description="We are ready to tint your vehicle. Fill out the details below to secure your appointment time."
      inputs={[
        { name: "name", type: "text", placeholder: "Full Name", required: true },
        { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
        { name: "vehicle", type: "text", placeholder: "Vehicle Make & Model", required: true },
      ]}
      textarea={{
        name: "notes",        placeholder: "What date and time works best for you? Any specific tint requests?",        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-new-car-available-selling_23-2148332890.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="TintPro"
      leftLink={{ text: "Privacy Policy", href: "#" }}
      rightLink={{ text: "Terms of Service", href: "#" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}