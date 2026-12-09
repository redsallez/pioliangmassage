import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Flower2,
  Home,
  Leaf,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";

import logo from "@/assets/logo-pioliang.png.asset.json";
import spaRoom from "@/assets/spa-room.jpg";
import spaKit from "@/assets/spa-kit.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  areas,
  brand,
  faqs,
  heroPoints,
  highlights,
  navLinks,
  packages,
  popular,
  priceList,
  services,
  steps,
  therapists,
  transportNote,
  trust,
  whatsappLink,
} from "@/lib/site";

const title = "Pioliang Spa & Massage — Massage Panggilan 24 Jam Jakarta & Tangerang";
const description =
  "Layanan pijat dan spa panggilan ke rumah, hotel, dan apartemen di Jakarta & Tangerang. Buka 24 jam, terapis tiba ±30–60 menit, bayar setelah sesi.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const btnPrimary = `${btnBase} bg-primary text-primary-foreground hover:bg-primary-deep`;
const btnSoft = `${btnBase} border border-border bg-secondary text-foreground hover:bg-gold-soft/60`;
const tag =
  "inline-flex items-center rounded-full border border-border bg-secondary px-3.5 py-1.5 text-xs font-medium text-foreground";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title: heading,
  children,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-medium leading-tight text-foreground sm:text-4xl">
        {heading}
      </h2>
      <span
        aria-hidden="true"
        className={`mt-5 block h-px w-14 bg-gold ${align === "center" ? "mx-auto" : ""}`}
      />
      {children ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">{children}</p>
      ) : null}
    </div>
  );
}

const highlightIcons = [Clock, Home, Sparkles] as const;
const trustIcons = [ShieldCheck, Leaf, Check] as const;

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#beranda" className="shrink-0" aria-label={brand.name}>
          <img src={logo.url} alt={brand.name} width={640} height={221} className="h-11 w-auto" />
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className={`${btnPrimary} px-5 py-2.5 max-sm:hidden`}
          >
            Pesan Sekarang
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-secondary text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-border bg-background px-5 py-4 lg:hidden"
        >
          <ul className="grid gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-secondary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className={`${btnPrimary} mt-3 w-full`}
          >
            Pesan Sekarang
          </a>
        </nav>
      ) : null}
    </header>
  );
}

function Index() {
  return (
    <div id="beranda" className="min-h-screen bg-background text-foreground">
      <div className="bg-secondary text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-5 py-2 text-xs sm:justify-between sm:px-8">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            Melayani area {brand.area}
          </span>
          <a
            href={brand.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-foreground"
          >
            <Phone className="size-3.5 text-primary" aria-hidden="true" />
            {brand.phoneDisplay}
          </a>
        </div>
      </div>

      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Flower2 className="size-3.5" aria-hidden="true" />
                Home Service · {brand.area}
              </p>
              <h1 className="mt-6 text-4xl font-medium leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
                Massage panggilan 24 jam, langsung ke tempat Anda.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                {brand.name} menghadirkan pengalaman relaksasi setara spa ke rumah, hotel, atau
                apartemen Anda. Terapis profesional tiba dalam ±30–60 menit.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className={btnPrimary}>
                  <WhatsAppIcon className="size-4" />
                  Pesan via WhatsApp
                </a>
                <a href="#layanan" className={btnSoft}>
                  Lihat Layanan
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-9 grid gap-3">
                {heroPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-full w-full rounded-t-full rounded-b-3xl border border-gold/60"
              />
              <img
                src={spaRoom}
                alt="Ruang perawatan spa yang cerah dengan handuk dan minyak pijat"
                width={960}
                height={1200}
                fetchPriority="high"
                className="relative aspect-[4/5] w-full rounded-t-full rounded-b-3xl object-cover shadow-soft"
              />
              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft sm:left-[-1.5rem]">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Buka 24 Jam</p>
                  <p className="text-xs text-muted-foreground">Terapis tiba ±30–60 menit</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Keunggulan */}
        <section id="keunggulan" className="scroll-mt-24 bg-secondary py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading eyebrow="Mengapa Pioliang" title="Relaksasi tanpa harus keluar rumah" />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {highlights.map((h, i) => {
                const Icon = highlightIcons[i] ?? Sparkles;
                return (
                  <article
                    key={h.title}
                    className="rounded-2xl border border-border bg-card p-8 text-center"
                  >
                    <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full border border-gold/50 bg-gold-soft/50 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium text-foreground">{h.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Cara pesan */}
        <section id="cara-pesan" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading eyebrow="Cara Pesan" title="Cara pesan, mudah & cepat">
              Tanpa aplikasi dan tanpa ribet. Cukup satu percakapan singkat di WhatsApp.
            </SectionHeading>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-border bg-card p-7">
                  <span className="font-display text-4xl font-medium text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-medium text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Terapis */}
        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading eyebrow="Pilihan Terapis" title="Pilih terapis sesuai kenyamanan Anda">
              Sampaikan preferensi Anda saat memesan, kami sesuaikan dengan terapis yang tersedia di
              sekitar lokasi Anda.
            </SectionHeading>
            <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
              {therapists.map((t) => (
                <article
                  key={t.title}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card p-7"
                >
                  <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold-soft/50 text-primary">
                    <UserRound className="size-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-medium text-foreground">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {t.tags.map((x) => (
                        <li key={x} className={tag}>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Layanan terpopuler kami
              </p>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {popular.map((x) => (
                  <li key={x} className={`${tag} bg-card`}>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Layanan */}
        <section id="layanan" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading eyebrow="Layanan Kami" title="Layanan pijat & spa panggilan">
              Pilih dari berbagai layanan pijat premium. Terapis kami menyesuaikan teknik dan
              tekanan untuk relaksasi yang maksimal.
            </SectionHeading>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <article
                  key={s.title}
                  className="flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-gold"
                >
                  <Leaf className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-medium text-foreground">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                  <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    {s.from}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Harga */}
        <section id="harga" className="scroll-mt-24 bg-secondary py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading eyebrow="Daftar Harga" title="Daftar harga transparan">
              Harga jujur tanpa biaya tersembunyi. {transportNote}
            </SectionHeading>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {packages.map((p) => (
                <article
                  key={p.name}
                  className={`relative flex flex-col rounded-2xl border bg-card p-6 ${
                    p.featured ? "border-primary shadow-soft lg:-my-3 lg:py-9" : "border-border"
                  }`}
                >
                  {p.label ? (
                    <span
                      className={`absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        p.featured
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-gold-soft text-foreground"
                      }`}
                    >
                      {p.label}
                    </span>
                  ) : null}
                  <h3 className="text-xl font-medium text-foreground">{p.name}</h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{p.duration}</p>
                  <p className="mt-5 font-display text-2xl font-medium text-foreground">
                    {p.price}
                  </p>
                  <span aria-hidden="true" className="mt-5 block h-px w-full bg-border" />
                  <ul className="mt-5 grid flex-1 content-start gap-3">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink(
                      `Halo ${brand.name}, saya ingin memesan paket ${p.name} (${p.duration}).`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Pesan paket ${p.name}`}
                    className={`${p.featured ? btnPrimary : btnSoft} mt-7 w-full px-4`}
                  >
                    Pesan
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-16 overflow-hidden rounded-2xl border border-border bg-card">
              <div className="border-b border-border px-6 py-5">
                <h3 className="text-xl font-medium text-foreground">Harga per jenis layanan</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead>
                    <tr className="text-xs uppercase tracking-wider text-muted-foreground">
                      <th scope="col" className="px-6 py-4 font-semibold">
                        Layanan
                      </th>
                      <th scope="col" className="px-4 py-4 font-semibold">
                        60 menit
                      </th>
                      <th scope="col" className="px-4 py-4 font-semibold">
                        90 menit
                      </th>
                      <th scope="col" className="px-4 py-4 font-semibold">
                        120 menit
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {priceList.map((r) => (
                      <tr key={r.name} className="border-t border-border">
                        <th scope="row" className="px-6 py-4 font-medium text-foreground">
                          {r.name}
                        </th>
                        <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                          {r.m60}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                          {r.m90}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                          {r.m120}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Kepercayaan */}
        <section className="py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <img
              src={spaKit}
              alt="Perlengkapan pijat: minyak, handuk, dan batu pijat"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
            />
            <div>
              <SectionHeading
                align="left"
                eyebrow="Komitmen Kami"
                title="Aman, profesional, dan terpercaya"
              >
                Kami menjaga standar layanan di setiap kunjungan agar Anda bisa benar-benar
                beristirahat dengan tenang.
              </SectionHeading>
              <ul className="mt-8 grid gap-4">
                {trust.map((t, i) => {
                  const Icon = trustIcons[i] ?? Check;
                  return (
                    <li
                      key={t.title}
                      className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl border border-border bg-secondary p-5"
                    >
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground">{t.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Area */}
        <section id="area" className="scroll-mt-24 bg-secondary py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading eyebrow="Area Layanan" title={`Melayani ${brand.area}`}>
              Lokasi Anda belum tercantum? Hubungi kami, kemungkinan besar masih dalam jangkauan.
            </SectionHeading>
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="grid content-start gap-6">
                {areas.map((a) => (
                  <div key={a.region}>
                    <h3 className="flex items-center gap-2 text-lg font-medium text-foreground">
                      <MapPin className="size-4 text-primary" aria-hidden="true" />
                      {a.region}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {a.places.map((p) => (
                        <li
                          key={p}
                          className="inline-flex items-center rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="overflow-hidden rounded-3xl border border-border bg-card">
                <iframe
                  title="Peta area layanan Jakarta dan Tangerang"
                  src="https://www.google.com/maps?q=Jakarta%2C%20Indonesia&z=10&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-96"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionHeading eyebrow="FAQ" title="Pertanyaan yang sering diajukan" />
            <Accordion type="single" collapsible className="mt-10">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-border">
                  <AccordionTrigger className="py-5 text-left font-display text-lg font-medium text-foreground hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 pb-20 sm:px-8">
          <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-secondary px-6 py-14 text-center sm:px-12">
            <Flower2 className="mx-auto size-7 text-gold" aria-hidden="true" />
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-medium leading-tight text-foreground sm:text-4xl">
              Saatnya tubuh Anda beristirahat.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              Hubungi kami dan terapis {brand.name} akan datang ke lokasi Anda di {brand.area}.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className={btnPrimary}>
                <WhatsAppIcon className="size-4" />
                Pesan via WhatsApp
              </a>
              <a href={brand.phoneHref} className={`${btnSoft} bg-card`}>
                <Phone className="size-4" aria-hidden="true" />
                {brand.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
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
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Menu</p>
            <ul className="mt-4 grid gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Kontak</p>
            <ul className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {brand.area}
              </li>
              <li>
                <a
                  href={brand.phoneHref}
                  className="flex items-start gap-2.5 hover:text-foreground"
                >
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
        </div>
        <div className="border-t border-border">
          <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
            © {brand.name}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </footer>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Pesan lewat WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
