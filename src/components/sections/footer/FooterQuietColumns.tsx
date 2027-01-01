import SiteLogo from "@/components/SiteLogo";
import type { MouseEvent } from "react";
import { Workflow, type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ColumnItem = {
  label: string;
  href: string;
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};
type Column = { title: string; items: ColumnItem[] };

type FooterQuietColumnsProps = {
  brand?: string;
  logoSrc?: string;
  brandIcon?: LucideIcon;
  description?: string;
  columns?: Column[];
  copyright?: string;
  className?: string;
};

const DEFAULT_COLUMNS: Column[] = [
  { title: "Studio", items: [{ label: "Services", href: "#services" }, { label: "Process", href: "#process" }, { label: "Pricing", href: "#pricing" }, { label: "FAQ", href: "#faq" }] },
  { title: "Company", items: [{ label: "About", href: "#about" }, { label: "Journal", href: "#blog" }, { label: "Contact", href: "#contact" }, { label: "Privacy", href: "#" }] },
  { title: "Social", items: [{ label: "LinkedIn", href: "#" }, { label: "GitHub", href: "#" }, { label: "Instagram", href: "#" }] },
];

const FooterQuietColumns = ({
  brand = "Switchyard",
  logoSrc,
  brandIcon: BrandIcon = Workflow,
  description = "A Lisbon studio that builds and runs automation, so your team can focus on the work that matters.",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 Switchyard, Lisbon",
  className,
}: FooterQuietColumnsProps) => (
  <section aria-label="Footer" className={cn("relative pt-[var(--section-space)] pb-[var(--gutter)] text-foreground", className)}>
    <div className="kit-card mx-auto w-[var(--container)] overflow-hidden rounded-[calc(var(--radius-card)*1.25)] px-7 pt-12 pb-7 lg:px-12 lg:pt-14 lg:pb-8">
      <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 h-px opacity-55" />
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-12">
        <div className="flex flex-col gap-4 lg:w-[18rem] lg:shrink-0">
          {logoSrc ? (
            <SiteLogo src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2.2rem] w-auto max-w-[14rem] object-contain text-foreground" />
          ) : (
            <div className="flex items-center gap-2.5">
              <div aria-hidden="true" className="flex size-7 items-center justify-center rounded-[0.5rem] bg-foreground text-background">
                <BrandIcon className="size-4" strokeWidth={2} />
              </div>
              <p className="text-[length:var(--text-h2)] font-medium leading-[1.2] tracking-[var(--heading-tracking)]">{brand}</p>
            </div>
          )}
          {description && <p className="max-w-[17rem] text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{description}</p>}
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:max-w-[44rem] lg:flex-1 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {columns.map((column, i) => (
            <div key={column.title + i} className="flex flex-col gap-4">
              <h3 className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{column.title}</h3>
              <ul className="flex flex-col gap-3">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={item.onClick}
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="btn-link pb-0.5 text-[length:var(--text-body)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {copyright && (
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
          <p className="text-[length:var(--text-small)] text-muted-foreground">{copyright}</p>
          <div aria-hidden="true" className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-accent animate-signal-dot" />
            <span className="h-px w-10 bg-gradient-to-r from-accent/60 to-transparent" />
          </div>
        </div>
      )}
    </div>
  </section>
);

export default FooterQuietColumns;
