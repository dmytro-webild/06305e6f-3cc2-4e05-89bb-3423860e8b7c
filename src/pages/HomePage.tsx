import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="AXIS AGENT"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="Digital studio"
          title="Websites built for brands that lead"
          description="AXIS AGENT designs and codes bespoke, high-performance websites for ambitious companies."
          primaryButton={{
            text: "Send project details",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore services",
            href: "#services"
          }}
          scrollLabel="Scroll to discover"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / Our philosophy"
          title="Architecture and speed decide whether a visitor trusts your brand before reading a single line."
          description="“A website is not decoration. It is architecture, speed, and intent working together so your brand commands attention the moment it loads.”. Hannah Fletcher, Founder, AXIS AGENT"
          button={{
            text: "Explore services",
            href: "#services"
          }}
          visionTag="02 / Principles"
          items={[
            {
              title: "STRUCTURE"
            },
            {
              title: "SPEED"
            },
            {
              title: "INTENT"
            }
          ]}
          line="✦ Built to load in 45ms."
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="What we build"
          items={[
            {
              title: "Brand Strategy",
              description: "Clear positioning, site structure, and conversion paths mapped before a single pixel is drawn."
            },
            {
              title: "Custom Development",
              description: "Hand-coded websites engineered for speed, security, and a refined visual finish."
            },
            {
              title: "Responsive Design",
              description: "Layouts tailored for desktop, tablet, and phone so every visitor gets the same sharp experience.",
              button: {
                text: "See project tiers",
                href: "#pricing"
              }
            }
          ]}
          description="Every site is scoped, designed, and coded around your business goals."
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="04 / Client words"
          title="Trusted by ambitious brands."
          items={[
            {
              quote: "AXIS AGENT rebuilt our entire online presence from the ground up. Inquiries doubled in the first quarter after launch.",
              name: "James Kelly",
              role: "Founder, Mercer Watch",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-businessman-sitting-sofa-waiting-area_107420-95816.jpg",
              imageAlt: "Portrait of smiling businessman sitting on sofa in waiting area"
            },
            {
              quote: "Every screen feels deliberate and remarkably fast across mobile and desktop. Since launching our new flagship site, serious client inquiries arrive far more consistently.",
              name: "Leah Shaw",
              role: "Partner, Alder Architecture",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-female-model-posing-studio-jacket-suit-new-feminity-concept_23-2148951032.jpg",
              imageAlt: "Elegant female model posing in studio in jacket suit. new feminity concept"
            },
            {
              quote: "The clear scope and direct updates made the entire build effortless. Our site finally reflects the quality of the pieces we present in our showroom.",
              name: "Caleb Hayes",
              role: "Managing Director, Northbridge",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-16037.jpg",
              imageAlt: "Portrait of bearded black man in a wool suit."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Investment"
          title="Fixed project tiers"
          description="Transparent pricing for the scope your brand needs."
          items={[
            {
              title: "Essentials",
              description: "A sharp, fast foundation for growing brands.",
              price: "$12,000",
              period: "once",
              specs: [
                {
                  label: "Architecture",
                  value: "Responsive layout structure"
                },
                {
                  label: "Performance",
                  value: "Fast managed hosting"
                },
                {
                  label: "Motion",
                  value: "Clean essential transitions"
                },
                {
                  label: "Launch",
                  value: "Technical SEO setup"
                }
              ],
              button: {
                text: "Ask about Essentials",
                href: "#contact"
              }
            },
            {
              title: "Elite",
              description: "Custom architecture with bespoke motion and CMS.",
              price: "$28,000",
              period: "once",
              specs: [
                {
                  label: "Architecture",
                  value: "Custom CMS architecture"
                },
                {
                  label: "Performance",
                  value: "Speed optimization included"
                },
                {
                  label: "Motion",
                  value: "Bespoke animations included"
                },
                {
                  label: "Launch",
                  value: "All Essentials plus CMS"
                }
              ],
              button: {
                text: "Ask about Elite",
                href: "#contact"
              }
            },
            {
              title: "Flagship",
              description: "Full-scale digital presence for category leaders.",
              price: "$45,000",
              period: "once",
              specs: [
                {
                  label: "Architecture",
                  value: "Custom e-commerce build"
                },
                {
                  label: "Performance",
                  value: "Multi-region deployment"
                },
                {
                  label: "Motion",
                  value: "Bespoke animations throughout"
                },
                {
                  label: "Launch",
                  value: "Priority launch support"
                }
              ],
              button: {
                text: "Ask about Flagship",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / Questions"
          title="Questions clients ask first"
          items={[
            {
              title: "How do we start a project?",
              description: "Send us your project details on WhatsApp or by email. We review your scope and reply with next steps."
            },
            {
              title: "How long does a build take?",
              description: "Elite builds typically take 4 to 8 weeks depending on page count and custom functionality."
            },
            {
              title: "Do you offer maintenance?",
              description: "Yes. We offer ongoing support retainers to keep your site fast, secure, and up to date."
            },
            {
              title: "Will we own the finished website?",
              description: "Yes. Upon launch you receive full ownership of your site, codebase, and visual assets, plus a structured handover guide so your team can update content with ease."
            },
            {
              title: "What should we send in our first message?",
              description: "Include your brand overview, key goals, target launch window, and any websites you admire. Those details let us evaluate scope and respond with a tailored plan."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Send us your project details."
          fields={[
            {
              name: "name",
              label: "Full name",
              placeholder: "How should we address you?",
              required: true
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              placeholder: "hello@example.com",
              required: true
            },
            {
              name: "whatsapp",
              label: "WhatsApp number",
              type: "tel",
              placeholder: "Optional, include country code"
            },
            {
              name: "company",
              label: "Brand or site",
              placeholder: "Your company name or current URL"
            },
            {
              name: "message",
              label: "Project brief",
              type: "textarea",
              placeholder: "Goals, scope, target launch window, and budget tier",
              required: true
            }
          ]}
          servicesLabel="Project scope"
          services={[
            "New website",
            "Site redesign",
            "Web architecture",
            "Ongoing care",
            "Custom build"
          ]}
          button={{
            text: "Send brief"
          }}
          successText="Brief received. We will reply by email or WhatsApp."
          sendingText="Sending brief..."
          errorText="Message not sent. Please try again."
        />
      </div>
    </>
  );
}
