import { MapPin, Phone } from "lucide-react";

import logo from "@/assets/logo-pioliang.png.asset.json";
import { brand, footerNav, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.25fr_0.75fr]">
        <div>
          <img
            src={logo.url}
            alt={brand.name}
            width={640}
            height={221}
            loading="lazy"
            className="h-12 w-auto"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Layanan massage dan spa panggilan 24 jam untuk rumah, hotel, dan apartemen di area{" "}
            {brand.area}.
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {brand.area}
            </li>
            <li>
              <a href={brand.phoneHref} className="flex items-start gap-2.5 hover:text-foreground">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {brand.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 hover:text-foreground"
              >
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {col.title}
            </p>
            <ul className="mt-4 grid gap-2.5">
              {col.items.map((label) => (
                <li key={label} className="cursor-default text-sm text-muted-foreground">
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
          © {brand.name}. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
