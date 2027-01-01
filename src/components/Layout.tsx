import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="AXIS AGENT"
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
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          contact={{
            text: "Email us",
            href: "#contact"
          }}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/06305e6f-3cc2-4e05-89bb-3423860e8b7c-1798783383550.svg"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="AXIS AGENT"
          links={[
            {
              text: "Services",
              href: "#services"
            },
            {
              text: "Pricing",
              href: "#pricing"
            },
            {
              text: "Privacy",
              href: "#"
            },
            {
              text: "Terms",
              href: "#"
            }
          ]}
          tagline="Bespoke web craft. Built to endure."
          copyright="© 2027 AXIS AGENT. All rights reserved."
          logoSrc="https://storage.googleapis.com/webild/generated/logos/06305e6f-3cc2-4e05-89bb-3423860e8b7c-1798783383550.svg"
        />
      </footer>
    </div>
  );
}
