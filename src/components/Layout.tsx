import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import WhatsAppFloat from "@/components/contact/WhatsAppFloat";
import { EnquiryModalProvider } from "@/components/contact/EnquiryModalContext";
import { useEnquiryModal } from "@/components/contact/enquiryModalState";
import { buildEmailHref, buildWhatsAppHref } from "@/utils/enquiryConfig";
import { Compass, Hexagon } from "lucide-react";

function LayoutShell() {
  const enquiryModal = useEnquiryModal();
  const emailHref = buildEmailHref();
  const whatsAppHref = buildWhatsAppHref();

  const handleOpenEnquiry = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!enquiryModal) return;
    e.preventDefault();
    enquiryModal.openEnquiry();
  };

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="AXIS AGENT"
          logoIcon={Hexagon}
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "AI Hub",
              href: "#ai-hub"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Start a project",
            href: "#contact",
            onClick: handleOpenEnquiry
          }}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/06305e6f-3cc2-4e05-89bb-3423860e8b7c-1798749333153.svg"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterQuietColumns
          brand="AXIS AGENT"
          brandIcon={Compass}
          description="Custom website design and development for growing businesses, with clear packages and direct project communication."
          columns={[
            {
              title: "Studio",
              items: [
                {
                  label: "About",
                  href: "#about"
                },
                {
                  label: "Services",
                  href: "#services"
                },
                {
                  label: "AI Hub",
                  href: "#ai-hub"
                },
                {
                  label: "Pricing",
                  href: "#pricing"
                },
                {
                  label: "FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Client reviews",
                  href: "#testimonial"
                },
                {
                  label: "Start a project",
                  href: "#contact",
                  onClick: handleOpenEnquiry
                },
                {
                  label: "Email us",
                  href: emailHref
                },
                {
                  label: "WhatsApp",
                  href: whatsAppHref ?? "#contact",
                  external: Boolean(whatsAppHref)
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy policy",
                  href: "#"
                },
                {
                  label: "Terms of service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 AXIS AGENT"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/06305e6f-3cc2-4e05-89bb-3423860e8b7c-1798749333153.svg"
        />
      </footer>
      <WhatsAppFloat />
    </div>
  );
}

export default function Layout() {
  return (
    <EnquiryModalProvider>
      <LayoutShell />
    </EnquiryModalProvider>
  );
}
