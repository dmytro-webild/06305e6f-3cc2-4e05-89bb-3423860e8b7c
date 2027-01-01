import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import AxisAiHub from "@/components/sections/ai-hub/AxisAiHub";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StudioBackdrop from "@/components/background/StudioBackdrop";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Box, Code2, Compass, Hexagon, Layers, Triangle } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StudioBackdrop />

      <LoaderStrandRing
        brand="AXIS AGENT"
        introDelay={1.25}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.25}
          badge={{
            label: "Studio",
            text: "Custom web design and development",
            href: "#services"
          }}
          title="Websites built to win more work"
          description="Fast, clear websites built to grow your business. Send your project details by email or WhatsApp."
          primaryButton={{
            text: "Send project details",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View pricing",
            href: "#pricing"
          }}
          whatsappButton={{
            text: "Get More Information"
          }}
          images={[
            {
              title: "Watch Maison",
              category: "Luxury",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
              imageAlt: "Watch Maison luxury timepiece website template"
            },
            {
              title: "Bakery",
              category: "E-commerce",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
              imageAlt: "Artisan bakery e-commerce website template"
            },
            {
              title: "Keel",
              category: "SaaS",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              imageAlt: "Keel SaaS product website template"
            },
            {
              title: "Seaside Residences",
              category: "Real Estate",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/seaside-hotel.mp4",
              imageAlt: "Coastal villas and residences real estate website template"
            },
            {
              title: "Creative Portfolio",
              category: "Creative Portfolio",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio-16-10.webp?v=2026110902",
              imageAlt: "Creative portfolio website template"
            },
            {
              title: "Car Showroom",
              category: "Luxury",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
              imageAlt: "Luxury automotive showroom website template"
            },
            {
              title: "Soda Brand",
              category: "E-commerce",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
              imageAlt: "Weeby soda brand e-commerce website template"
            },
            {
              title: "Essentia Safari",
              category: "Luxury",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
              imageAlt: "Essentia Safari luxury travel website template",
              fit: "cover"
            },
            {
              title: "Joe's Coffee",
              category: "E-commerce",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/coffee-shop-16-10.webp",
              previewSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/joes-coffee.mp4",
              imageAlt: "Joe's Coffee e-commerce website template"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Why AXIS AGENT"
          title="Built for clarity, speed,"
          titleMuted="and real business goals."
          otherTitle="The usual way"
          otherItems={[
            "Vague timelines with no launch date",
            "Bloated templates that load slowly",
            "Cluttered layouts that hide your offer",
            "Slow replies through layers of middlemen",
            "Sites built for looks, not inquiries"
          ]}
          brandName="AXIS AGENT"
          brandIcon={Code2}
          items={[
            "Clear scope from layout to launch",
            "Custom code tuned for fast loading",
            "Clean structure that explains your offer",
            "Direct communication at every project step",
            "Built to turn visitors into inquiries"
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="What we build"
          title="Three things"
          titleMuted="every site needs"
          items={[
            {
              title: "Responsive design",
              description: "Layouts tested for phones, tablets, and desktops so nothing breaks.",
              imageSrc: "https://img.b2bpic.net/free-photo/web-design-template-copy-space-concept_53876-120756.jpg",
              imageAlt: "Web Design Template Copy Space Concept",
              button: {
                text: "View packages",
                href: "#pricing"
              }
            },
            {
              title: "Custom development",
              description: "Code written around your brand, your content, and your goals.",
              imageSrc: "https://img.b2bpic.net/free-photo/programming-code-pc-display-used-developing-software_482257-122979.jpg",
              imageAlt: "Programming code on PC display used for developing software",
              button: {
                text: "View packages",
                href: "#pricing"
              }
            },
            {
              title: "Speed and structure",
              description: "Fast load times and clean pages so customers can find and read what matters.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-server-facility-operating-advanced-ai-tasks-3d-rendering_482257-124597.jpg",
              imageAlt: "Modern server facility operating advanced AI tasks 3D rendering",
              button: {
                text: "View packages",
                href: "#pricing"
              }
            }
          ]}
        />
      </div>

      <div id="ai-hub" data-webild-section="AxisAiHub" data-webild-section-id="AxisAiHub-1" data-section="ai-hub">
        <AxisAiHub
          tag="AXIS AI Hub"
          title="Searchable AI models,"
          titleMuted="built for private API access."
          description="Browse models by capability, compare monthly and yearly plans, and reach out through the contact section for API access or a custom build until external portal links are connected."
          portalNote="Login, checkout, usage, billing, key generation, and renewal links currently route to the contact section until external client portal URLs are connected."
          yearlyBadge="Save 20%"
          getApiAccessLabel="Get API Access"
          buildForMeLabel="Build It For Me"
          buildForMeHref="#contact"
          portalUrls={{
            login: "#contact",
            checkout: "#contact",
            dashboard: "#contact",
            usage: "#contact",
            billing: "#contact",
            apiKeys: "#contact",
            renewal: "#contact"
          }}
          models={[
            {
              id: "axis-nova-pro",
              name: "AXIS Nova Pro",
              category: "Reasoning",
              description: "Multi-step analysis, structured planning, and crisp long-context synthesis for complex business workflows.",
              imageSrc: "https://img.b2bpic.net/free-photo/transparent-sphere-shimmers-illuminated-wooden-table-generated-by-ai_188544-30553.jpg",
              imageAlt: "floating obsidian glass sphere golden light",
              capabilities: ["Deep Reasoning", "128K Context", "Structured JSON", "Tool Calling"],
              monthlyPrice: "$49",
              yearlyPrice: "$39",
              yearlyTotal: "$468 / yr",
              usageLimit: "2M tokens / mo",
              usagePercent: 72,
              featured: true
            },
            {
              id: "axis-vision-ultra",
              name: "AXIS Vision Ultra",
              category: "Multimodal",
              description: "Reads charts, layouts, product photos, and scanned documents with fast structured extraction.",
              imageSrc: "https://img.b2bpic.net/free-photo/colorful-light-prisms-reflection_23-2148898147.jpg",
              imageAlt: "abstract dark prism light refraction gold",
              capabilities: ["Image Analysis", "Document OCR", "Layout Review", "Chart Reading"],
              monthlyPrice: "$69",
              yearlyPrice: "$55",
              yearlyTotal: "$660 / yr",
              usageLimit: "1.5M tokens / mo",
              usagePercent: 60
            },
            {
              id: "axis-code-engine",
              name: "AXIS Code Engine",
              category: "Coding",
              description: "Purpose-tuned model for full-stack generation, debugging, refactors, and automated code review pipelines.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-computer-monitor-display_23-2150757438.jpg",
              imageAlt: "sleek dark monitor glowing amber light",
              capabilities: ["Code Generation", "PR Review", "Test Suites", "Refactoring"],
              monthlyPrice: "$59",
              yearlyPrice: "$47",
              yearlyTotal: "$564 / yr",
              usageLimit: "3M tokens / mo",
              usagePercent: 80
            },
            {
              id: "axis-voice-studio",
              name: "AXIS Voice Studio",
              category: "Voice & Audio",
              description: "Low-latency speech synthesis, call transcription, and multilingual voice routing for customer support.",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-golden-textured-material_23-2148943375.jpg",
              imageAlt: "brushed black gold acoustic wave sculpture",
              capabilities: ["Low-Latency Voice", "Transcription", "Speaker Tags", "Multilingual"],
              monthlyPrice: "$79",
              yearlyPrice: "$63",
              yearlyTotal: "$756 / yr",
              usageLimit: "400 audio hrs / mo",
              usagePercent: 52
            },
            {
              id: "axis-render-flux",
              name: "AXIS Render Flux",
              category: "Image & Video",
              description: "Generate campaign imagery, product mockups, and clean brand-matched visual concepts on demand.",
              imageSrc: "https://img.b2bpic.net/free-photo/dark-brown-fabric-motion-texture-background_53876-97238.jpg",
              imageAlt: "cinematic dark bronze liquid metal wave",
              capabilities: ["High-Res Imagery", "Style Control", "Batch Renders", "Upscaling"],
              monthlyPrice: "$89",
              yearlyPrice: "$71",
              yearlyTotal: "$852 / yr",
              usageLimit: "1,200 renders / mo",
              usagePercent: 66
            },
            {
              id: "axis-agent-flow",
              name: "AXIS Agent Flow",
              category: "Reasoning",
              description: "Fast orchestration model built to route inquiries, call external apps, and automate recurring handoffs.",
              imageSrc: "https://img.b2bpic.net/free-photo/golden-candle-illuminates-dark-night-symbolizes-spirituality-generated-by-ai_188544-26756.jpg",
              imageAlt: "futuristic dark glass corridor champagne light",
              capabilities: ["Fast Routing", "Function Calls", "Low Latency", "Webhooks"],
              monthlyPrice: "$39",
              yearlyPrice: "$31",
              yearlyTotal: "$372 / yr",
              usageLimit: "5M tokens / mo",
              usagePercent: 86
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Simple pricing"
          title="Pick a website package"
          titleMuted="with clear fixed prices."
          primaryButton={{
            text: "Get started",
            href: "#contact"
          }}
          items={[
            {
              title: "Starter",
              price: "$1,999",
              unit: "one-time",
              description: "Essential website package for new ventures.",
              features: [
                "Responsive layout",
                "Speed optimization",
                "Contact form setup",
                "Email support"
              ]
            },
            {
              title: "Professional",
              price: "$3,999",
              unit: "one-time",
              description: "Expanded site for growing brands.",
              features: [
                "Everything in Starter",
                "Multi-page custom layout",
                "Conversion optimization",
                "Priority support",
                "Basic analytics"
              ]
            },
            {
              title: "Custom",
              price: "$6,999",
              unit: "one-time",
              description: "Tailored build for larger projects.",
              features: [
                "Everything in Professional",
                "Full custom design system",
                "Advanced performance tuning",
                "Dedicated launch support"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Client stories"
          title="What clients say"
          titleMuted="after launch"
          secondaryButton={{
            text: "Start your project",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "AXIS AGENT gave our business a sharp new site that brings in better leads.",
              name: "James Kelly",
              role: "CEO at Kestrel Supply",
              company: "Kestrel Supply",
              icon: Hexagon
            },
            {
              quote: "Direct communication, fast turnaround, and no wasted steps.",
              name: "Leah Shaw",
              role: "Founder at Alder Studio",
              company: "Alder Studio",
              icon: Triangle
            },
            {
              quote: "Our new pages load quickly and look great on every phone we tested.",
              name: "Caleb Hayes",
              role: "Director at Harborview Tech",
              company: "Harborview Tech",
              icon: Layers
            },
            {
              quote: "Clear pricing and strong work from first draft to launch.",
              name: "Abigail Hughes",
              role: "Partner at Bramwell Legal",
              company: "Bramwell Legal",
              icon: Box
            },
            {
              quote: "Smooth process from the first message to going live.",
              name: "Luke Price",
              role: "Owner at Fieldstone Goods",
              company: "Fieldstone Goods",
              icon: Compass
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="Support"
          title="Before you reach out."
          titleMuted="Clear answers to common questions."
          items={[
            {
              title: "What does AXIS AGENT build?",
              description: "We design and develop responsive custom websites for businesses."
            },
            {
              title: "How do we start a project?",
              description: "Send your project details by email or WhatsApp and we will reply within 24 hours."
            },
            {
              title: "Do all plans include mobile layouts?",
              description: "Yes. Every website package is built to work cleanly on phones, tablets, and desktops."
            },
            {
              title: "How long does a build take?",
              description: "Most custom websites launch in two to four weeks, depending on page count and how quickly your content is ready."
            },
            {
              title: "What should I share when inquiring?",
              description: "Tell us your business goals, rough page count, preferred package, and any example sites you like so we can confirm scope and timeline."
            },
            {
              title: "Do I own the website after launch?",
              description: "Yes. Once the build is finished and paid in full, the website files and code belong completely to you."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Share your website project,"
          titleMuted="we reply with clear next steps."
          labels={{
            name: "Full name",
            email: "Work email",
            budget: "Estimated budget",
            timeline: "Preferred timeline",
            requirements: "Project requirements"
          }}
          placeholders={{
            name: "Your name",
            email: "hello@example.com",
            budget: "Select a budget range",
            timeline: "Select a timeline",
            requirements: "Goals, pages needed, key features, and preferred launch date."
          }}
          primaryButton={{
            text: "Send project details"
          }}
          whatsAppButton={{
            text: "Get More Information"
          }}
          note="Or reach us directly via WhatsApp for more information. We reply within one working day."
          successText="Thanks. We received your project details and will reply within one working day."
          imageSrc="https://img.b2bpic.net/free-photo/white-modern-working-place-interior-with-light-colored-wooden-wall_176420-6576.jpg?_wi=2"
          imageAlt="White modern working place interior with light-colored wooden wall"
          sendingText="Sending..."
          errorText="Enquiry not sent. Please try again."
        />
      </div>
    </>
  );
}
