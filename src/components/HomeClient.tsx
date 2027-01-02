"use client";

import { useState, useEffect, useCallback, useRef, createContext, useContext } from "react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import AddToHomeScreen from "@/components/AddToHomeScreen";
import type { SiteData, ReviewItem } from "@/sanity/lib/defaults";

/* ───────────────── CONTEXT ───────────────── */
interface HomeData {
  site: SiteData;
  reviews: ReviewItem[];
}
const HomeContext = createContext<HomeData | null>(null);
function useHome(): HomeData {
  const ctx = useContext(HomeContext);
  if (!ctx) throw new Error("useHome must be used within HomeClient");
  return ctx;
}
const waLink = (phone: string) => `https://wa.me/${phone.replace(/[^0-9]/g, "")}`;
/** Pretty-print an Indian number: "+918495895957" → "+91 84958 95957". */
function formatPhone(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    const n = digits.slice(2);
    return `+91 ${n.slice(0, 5)} ${n.slice(5)}`;
  }
  return phone;
}
/** Render a title with a responsive line break before the last word (matches the original hero). */
function titleWithBreak(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return title;
  const last = words[words.length - 1];
  const head = words.slice(0, -1).join(" ");
  return (
    <>
      {head}
      <br className="hidden sm:block" /> {last}
    </>
  );
}

/* ───────────────── ICON COMPONENTS ───────────────── */
function ShareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
    </svg>
  );
}
function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  );
}
function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
function PrayerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21c0 0-3-2.5-3-6V9l3-3 3 3v6c0 3.5-3 6-3 6z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 15c-2 0-4-1-4-3V9l4-2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 15c2 0 4-1 4-3V9l-4-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function StarIcon({ className, filled }: { className?: string; filled?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.396 13l2.302-2.492zM5.864 2.658L16.8 8.99l-2.302 2.303L5.864 2.658z" />
    </svg>
  );
}
function RadioIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" /><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4" />
      <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.4" /><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function GiveIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  );
}
function BibleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
      <line x1="12" y1="6" x2="12" y2="13" /><line x1="8.5" y1="9.5" x2="15.5" y2="9.5" />
    </svg>
  );
}

/* ───────────────── HELPERS ───────────────── */
/** Scroll to the live/radio section accordion and auto-play the video. */
function scrollToLive(target: "radio" | "prayer") {
  const id = target === "radio" ? "accordion-ccn-radio" : "accordion-live-services";
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.dispatchEvent(new CustomEvent("ccn-autoplay", { detail: target }));
  }
}

/* ───────────────── SECTION COMPONENTS ───────────────── */

function Navbar() {
  const { site } = useHome();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0F172A]/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5" aria-label="CCN Christ's Calvary — home">
          <Image src="/png-logo.png" alt="CCN Christ's Calvary Telugu Church logo" width={1280} height={640} priority className="h-9 w-auto" />
          <span className="text-white font-semibold text-sm hidden sm:block">Christ&apos;s Calvary</span>
        </a>
        <div className="flex items-center gap-3">
          <a href="https://rzp.io/rzp/9DLHx42x" target="_blank" rel="noopener noreferrer" className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5">
            <GiveIcon className="w-4 h-4" /> Give
          </a>
          <a href={waLink(site.contact.phone)} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5">
            <WhatsAppIcon className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const { site } = useHome();
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] md:min-h-[640px] flex items-end md:items-center overflow-hidden bg-[#0F172A]"
    >
      <div
        className="absolute inset-0 bg-no-repeat bg-[length:100%_auto] bg-top md:bg-[length:180%_auto] md:bg-[position:88%_42%]"
        style={{ backgroundImage: "url('/images/hero-2g-poster.webp')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0F172A] via-[#0F172A]/90 to-transparent md:from-42% md:via-[#0F172A]/88 md:via-70%" />
      <div className="absolute inset-0 bg-[#0F172A]/25" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pb-12 pt-28 md:py-24 w-full">
        <div className="max-w-xl">
          <p className="text-blue-400 text-xs sm:text-sm tracking-[0.3em] uppercase mb-2 font-semibold">{site.hero.eyebrow}</p>
          <p className="text-gray-300 text-[11px] sm:text-xs tracking-[0.25em] uppercase mb-4">{site.hero.subtitle}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-[1.05] tracking-tight">
            {titleWithBreak(site.hero.title)}
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-lg leading-relaxed mb-7">
            {site.hero.description}
          </p>
          <div className="flex gap-2.5 sm:gap-3">
            <button onClick={() => scrollToLive("radio")} className="liquid-glass liquid-glass-blue flex-1 sm:flex-none justify-center text-white px-3 sm:px-6 py-3 rounded-full text-[13px] sm:text-sm font-semibold flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <RadioIcon className="w-4 h-4" /> CCN Radio
            </button>
            <button onClick={() => scrollToLive("prayer")} className="liquid-glass liquid-glass-green flex-1 sm:flex-none justify-center text-white px-3 sm:px-6 py-3 rounded-full text-[13px] sm:text-sm font-semibold flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <PlayIcon className="w-4 h-4" /> Watch Live
            </button>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-red flex-1 sm:flex-none justify-center text-white px-3 sm:px-6 py-3 rounded-full text-[13px] sm:text-sm font-semibold flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <YouTubeIcon className="w-4 h-4" /> YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo() {
  const { site } = useHome();
  const { email, website, phone } = site.contact;
  const websiteLabel = website.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <section className="bg-[#1E293B]/60 border-y border-[#2a3a4e]">
      <div className="max-w-5xl mx-auto px-4 py-5 flex flex-wrap items-center gap-4 sm:gap-8 justify-center text-sm text-gray-300">
        <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-white transition-colors"><MailIcon className="w-4 h-4 text-blue-400" />{email}</a>
        <a href={website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors"><GlobeIcon className="w-4 h-4 text-blue-400" />{websiteLabel}</a>
        <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-white transition-colors"><PhoneIcon className="w-4 h-4 text-blue-400" />{formatPhone(phone)}</a>
      </div>
    </section>
  );
}

function QRCodeSection() {
  const { site } = useHome();
  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-[#1E293B] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 border border-[#2a3a4e]">
        <div className="bg-white rounded-xl p-3">
          <QRCodeSVG value={site.contact.website} size={120} bgColor="#ffffff" fgColor="#0F172A" level="H" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Scan to open</h3>
          <p className="text-gray-400 text-sm">Share this card anywhere — scan the QR code to visit our website instantly.</p>
          <div className="mt-4">
            <AddToHomeScreen />
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLinks() {
  const { site } = useHome();
  const { website } = site.contact;
  const { youtube, facebook, instagram } = site.social;
  const links = [
    { href: website, label: "Website", icon: <GlobeIcon className="w-5 h-5" />, bg: "bg-gray-600" },
    { href: youtube, label: "YouTube", icon: <YouTubeIcon className="w-5 h-5" />, bg: "bg-red-600" },
    { href: instagram, label: "Instagram", icon: <InstagramIcon className="w-5 h-5" />, bg: "bg-pink-600" },
    { href: facebook, label: "Facebook", icon: <FacebookIcon className="w-5 h-5" />, bg: "bg-blue-700" },
    { href: waLink(site.contact.phone), label: "WhatsApp", icon: <WhatsAppIcon className="w-5 h-5" />, bg: "bg-green-600" },
  ];
  return (
    <section className="max-w-5xl mx-auto px-4 pb-10">
      <div className="flex justify-center gap-4">
        {links.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className={`${l.bg} hover:opacity-80 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all shadow-lg`}>{l.icon}</a>
        ))}
      </div>
    </section>
  );
}

function AccordionSection({ title, children, defaultOpen = false, id }: { title: string; children: React.ReactNode; defaultOpen?: boolean; id?: string }) {
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    if (!id) return;
    const onAutoplay = (e: Event) => {
      const target = (e as CustomEvent).detail;
      if ((target === "radio" && id === "accordion-ccn-radio") || (target === "prayer" && id === "accordion-live-services")) {
        setOpen(true);
      }
    };
    window.addEventListener("ccn-autoplay", onAutoplay);
    return () => window.removeEventListener("ccn-autoplay", onAutoplay);
  }, [id]);

  return (
    <div id={id} className="max-w-5xl mx-auto px-4 mb-4">
      <button onClick={() => setOpen(!open)} className="w-full liquid-glass-panel rounded-xl px-6 py-4 flex items-center justify-between transition-all">
        <div className="flex items-center gap-3">
          <div className="w-8 h-[2px] bg-blue-500 rounded" />
          <span className="text-sm font-semibold tracking-wider uppercase text-white">{title}</span>
        </div>
        <ChevronIcon className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`accordion-content ${open ? "open" : ""}`}><div className="pt-4">{children}</div></div>
    </div>
  );
}

/* Detects an HLS stream link (…/stream.m3u8, optionally with a query string). */
function isHlsUrl(url: string): boolean {
  return /\.m3u8(\?.*)?$/i.test(url.trim());
}

/* Adds autoplay=1 to an embed URL so the stream starts once the poster is clicked. */
function withAutoplay(url: string): string {
  try {
    const u = new URL(url);
    u.searchParams.set("autoplay", "1");
    return u.toString();
  } catch {
    return url;
  }
}

/* HLS (.m3u8) player: hls.js where supported, native HLS (Safari/iOS) as fallback. */
function HlsVideo({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    let hls: import("hls.js").default | null = null;

    import("hls.js")
      .then(({ default: Hls }) => {
        if (cancelled || !videoRef.current) return;
        if (Hls.isSupported()) {
          hls = new Hls();
          hls.loadSource(src);
          hls.attachMedia(video);
          video.play().catch(() => {});
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = src;
          video.play().catch(() => {});
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (hls) hls.destroy();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return <video ref={videoRef} poster={poster} controls autoPlay playsInline className="w-full h-full" />;
}

/* Thumbnail poster with a play button; on click, loads the iframe/HLS player. */
function LivePlayer({ streamUrl, thumbnailUrl, label, forcePlay }: { streamUrl: string; thumbnailUrl: string; label: string; forcePlay?: boolean }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (forcePlay && streamUrl) setPlaying(true);
  }, [forcePlay, streamUrl]);

  if (streamUrl && playing) {
    return (
      <div className="rounded-xl overflow-hidden border border-[#2a3a4e] aspect-video bg-black">
        {isHlsUrl(streamUrl) ? (
          <HlsVideo src={streamUrl} poster={thumbnailUrl || undefined} />
        ) : (
          <iframe
            src={withAutoplay(streamUrl)}
            className="w-full h-full"
            scrolling="no"
            referrerPolicy="origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={label}
          />
        )}
      </div>
    );
  }

  return (
    <div className="relative rounded-xl overflow-hidden border border-[#2a3a4e] aspect-video bg-black">
      {thumbnailUrl ? (
        <a href={thumbnailUrl} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumbnailUrl} alt={label} className="w-full h-full object-cover" />
        </a>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">{label}</div>
      )}
      {streamUrl && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${label}`}
          className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors group"
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 group-hover:bg-red-500 flex items-center justify-center shadow-lg shadow-black/40 transition-colors">
            <PlayIcon className="w-8 h-8 sm:w-10 sm:h-10 text-white translate-x-0.5" />
          </span>
        </button>
      )}
    </div>
  );
}

function LiveServicesSection() {
  const { site } = useHome();
  const { countdownTarget, streamUrl, thumbnailUrl } = site.live;
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLive, setIsLive] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      if ((e as CustomEvent).detail === "prayer") setAutoPlay(true);
    };
    window.addEventListener("ccn-autoplay", handler);
    return () => window.removeEventListener("ccn-autoplay", handler);
  }, []);

  const calculateCountdown = useCallback(() => {
    if (!countdownTarget) return;
    const diff = new Date(countdownTarget).getTime() - Date.now();
    if (diff <= 0) { setIsLive(true); setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
    setIsLive(false);
    setCountdown({
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    });
  }, [countdownTarget]);

  useEffect(() => { calculateCountdown(); const i = setInterval(calculateCountdown, 1000); return () => clearInterval(i); }, [calculateCountdown]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">{isLive ? "🔴 We Are Live!" : "Live Service Starts in"}</h3>
        {!isLive && countdownTarget && (
          <div className="flex justify-center gap-3 sm:gap-4">
            {[
              { val: countdown.days, label: "Days", cls: "countdown-box-red", color: "text-red-400" },
              { val: countdown.hours, label: "Hours", cls: "countdown-box-orange", color: "text-orange-400" },
              { val: countdown.minutes, label: "Minutes", cls: "countdown-box-blue", color: "text-blue-400" },
              { val: countdown.seconds, label: "Seconds", cls: "countdown-box-purple", color: "text-purple-400" },
            ].map((b) => (
              <div key={b.label} className={`${b.cls} rounded-xl px-4 py-3 sm:px-6 sm:py-4 bg-[#0F172A] min-w-[70px]`}>
                <div className="text-2xl sm:text-4xl font-bold text-white">{pad(b.val)}</div>
                <div className={`text-[10px] sm:text-xs uppercase tracking-wider ${b.color} mt-1`}>{b.label}</div>
              </div>
            ))}
          </div>
        )}
        {!countdownTarget && <p className="text-gray-500 text-sm">No upcoming live service scheduled</p>}
      </div>
      {(streamUrl || thumbnailUrl) && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full pulse-red" />
            <span className="text-sm font-semibold uppercase tracking-wider text-white">Live Screen</span>
          </div>
          <LivePlayer streamUrl={streamUrl} thumbnailUrl={thumbnailUrl} label="Live service" forcePlay={autoPlay} />
        </div>
      )}
      <div className="text-center">
        <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
          <YouTubeIcon className="w-5 h-5" /> Watch on YouTube
        </a>
      </div>
    </div>
  );
}

function RadioSection() {
  const { site } = useHome();
  const { streamUrl, thumbnailUrl } = site.radio;
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      if ((e as CustomEvent).detail === "radio") setAutoPlay(true);
    };
    window.addEventListener("ccn-autoplay", handler);
    return () => window.removeEventListener("ccn-autoplay", handler);
  }, []);

  if (!streamUrl && !thumbnailUrl) {
    return <p className="text-gray-500 text-sm text-center py-2">CCN Radio is currently off air.</p>;
  }

  return (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm">
        Tune in to CCN Radio — Sunday live worship and the Word, streaming online.
      </p>
      <LivePlayer streamUrl={streamUrl} thumbnailUrl={thumbnailUrl} label="CCN Radio" forcePlay={autoPlay} />
    </div>
  );
}

function ServiceTimesSection() {
  const { site } = useHome();
  return (
    <div className="py-4">
      <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {site.serviceTimes.map((s, i) => (
          <div key={i} className="bg-[#1E293B] rounded-xl p-6 border border-[#2a3a4e] text-center">
            <div className="w-12 h-12 mx-auto bg-yellow-500/10 rounded-full flex items-center justify-center mb-3">
              {s.kind === "prayer" ? <PrayerIcon className="w-6 h-6 text-yellow-400" /> : <CalendarIcon className="w-6 h-6 text-yellow-400" />}
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">{s.title}</h3>
            <p className="text-2xl font-bold gold-text">{s.time}</p>
            <p className="text-gray-400 text-sm mt-1">{s.frequency}</p>
          </div>
        ))}
      </div>
      {site.officeHours && <p className="text-center text-gray-500 text-xs mt-4">{site.officeHours}</p>}
    </div>
  );
}

function ReviewsSection() {
  const { site, reviews } = useHome();
  const { rating, count, googleUrl } = site.reviewsSummary;
  const writeReviewUrl = "https://search.google.com/local/writereview?placeid=ChIJdTBDhNkRrjsRrbGrYUzCcyM";
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-yellow-400" filled />)}</div>
        <span className="text-white font-semibold">{rating}</span>
        <span className="text-gray-400 text-sm">({count} reviews on Google)</span>
      </div>
      <div className="grid gap-4">
        {reviews.map((r, i) => (
          <div key={i} className="bg-[#0F172A] rounded-xl p-5 border border-[#2a3a4e]">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">{r.name[0]}</div>
                <div><p className="text-white font-medium text-sm">{r.name}</p><p className="text-gray-500 text-xs">{r.date}</p></div>
              </div>
              <div className="flex gap-0.5">{[...Array(r.rating)].map((_, j) => <StarIcon key={j} className="w-3.5 h-3.5 text-yellow-400" filled />)}</div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">{r.text}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-2 pt-2">
        <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">See all reviews on Google →</a>
        <a href={writeReviewUrl} target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-blue inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-full text-sm font-semibold">
          <StarIcon className="w-4 h-4 text-yellow-400" filled /> Write a Review
        </a>
      </div>
    </div>
  );
}

function DailyBibleVerseSection() {
  return (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm">Today&apos;s daily Bible verse from CCN Christ&apos;s Calvary.</p>
      <div className="rounded-xl overflow-hidden border border-[#2a3a4e]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://ccntelugu.christcalvary.com/daily%20verse/jan%202027/ccn%20daily%20bible%20verse.webp" alt="CCN Daily Bible Verse" className="w-full h-auto" />
      </div>
    </div>
  );
}

function GiveNowSection() {
  return (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm">
        At CCN Christ&apos;s Calvary (TGS CCN Ministries), we believe that giving is not a burden but a blessing. Your offerings and tithes help us continue spreading God&apos;s love.
      </p>
      <div className="rounded-xl overflow-hidden border border-[#2a3a4e]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://ccntelugu.christcalvary.com/daily%20verse/jan%202027/Give%20now%202027.webp" alt="Give Now - CCN Ministries" className="w-full h-auto" />
      </div>
      <div className="text-center">
        <a href="https://rzp.io/rzp/9DLHx42x" target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-green inline-flex items-center gap-2 text-white px-8 py-3 rounded-full text-sm font-semibold">
          <GiveIcon className="w-5 h-5" /> Give Now
        </a>
      </div>
    </div>
  );
}

function LocationSection() {
  const { site } = useHome();
  const [activeLocation, setActiveLocation] = useState<"horamavu" | "krpuram">("horamavu");

  const horanavuMapsUrl = "https://maps.google.com/?cid=2554599046961148333";
  const krPuramMapsUrl = "https://www.google.com/maps/search/CCN+Christ's+Calvary+KR+Puram+Bangalore";

  const shareLocation = async (name: string, url: string) => {
    const text = `${name} — ${url}`;
    if (navigator.share) {
      try { await navigator.share({ title: name, url }); } catch {}
    } else {
      await navigator.clipboard.writeText(text);
      alert("Location link copied!");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-3 justify-center">
        <button onClick={() => setActiveLocation("horamavu")} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${activeLocation === "horamavu" ? "bg-blue-600 text-white shadow-lg" : "bg-[#0F172A] text-gray-300 border border-[#334155] hover:border-blue-500"}`}>
          <LocationIcon className="w-4 h-4" /> Horamavu
        </button>
        <button onClick={() => setActiveLocation("krpuram")} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${activeLocation === "krpuram" ? "bg-blue-600 text-white shadow-lg" : "bg-[#0F172A] text-gray-300 border border-[#334155] hover:border-blue-500"}`}>
          <LocationIcon className="w-4 h-4" /> KR Puram
        </button>
      </div>

      {activeLocation === "horamavu" && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2"><LocationIcon className="w-5 h-5 text-red-400" /> Horamavu Campus</h3>
          <p className="text-gray-400 text-sm mb-4">CCN Christ&apos;s Calvary Telugu Church Campus, near Riyan International School Academy, Horamavu Agara, Horamavu, Bengaluru, Karnataka 560113, India</p>
          <div className="rounded-xl overflow-hidden border border-[#2a3a4e] aspect-video">
            <iframe src="https://www.google.com/maps?q=CCN%20Christ%27s%20Calvary%20Telugu%20Church%20Campus%2C%20Horamavu%20Agara%2C%20Horamavu%2C%20Bengaluru%2C%20Karnataka%20560113&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="CCN Christ's Calvary Horamavu Campus Map" />
          </div>
          <div className="flex flex-wrap gap-3 mt-3">
            <a href={horanavuMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"><LocationIcon className="w-4 h-4" /> Open in Maps</a>
            <a href={`tel:${site.contact.phone}`} className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"><PhoneIcon className="w-4 h-4" /> {formatPhone(site.contact.phone)}</a>
            <button onClick={() => shareLocation("CCN Christ's Calvary — Horamavu Campus", horanavuMapsUrl)} className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"><ShareIcon className="w-4 h-4" /> Share</button>
          </div>
        </div>
      )}

      {activeLocation === "krpuram" && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2"><LocationIcon className="w-5 h-5 text-red-400" /> KR Puram Location</h3>
          <p className="text-gray-400 text-sm mb-4">CCN Christ&apos;s Calvary Telugu Church, Krishnarajapuram (KR Puram), Bengaluru, Karnataka, India</p>
          <div className="rounded-xl overflow-hidden border border-[#2a3a4e] aspect-video">
            <iframe src="https://www.google.com/maps?q=CCN%20Christ%27s%20Calvary%20Telugu%20Church%2C%20KR%20Puram%2C%20Bengaluru%2C%20Karnataka&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="CCN Christ's Calvary KR Puram Map" />
          </div>
          <div className="flex flex-wrap gap-3 mt-3">
            <a href={krPuramMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"><LocationIcon className="w-4 h-4" /> Open in Maps</a>
            <button onClick={() => shareLocation("CCN Christ's Calvary — KR Puram", krPuramMapsUrl)} className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"><ShareIcon className="w-4 h-4" /> Share</button>
          </div>
        </div>
      )}
    </div>
  );
}

function ConnectSection() {
  const { site } = useHome();
  return (
    <section id="contact" className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-[#1E293B] rounded-2xl p-6 sm:p-8 border border-[#2a3a4e] max-w-xl mx-auto text-center">
        <h2 className="text-xl font-bold text-white mb-2">Connect with Us</h2>
        <p className="text-gray-400 text-sm mb-6">Reach out to us directly on WhatsApp — we&apos;d love to hear from you.</p>
        <a href={waLink(site.contact.phone)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-full text-sm font-semibold transition-colors shadow-lg shadow-green-900/40">
          <WhatsAppIcon className="w-5 h-5" /> Connect Us
        </a>
      </div>
    </section>
  );
}

function AboutSection() {
  const { site } = useHome();
  const { paragraphs, offerings, areasServed, accessibility } = site.about;
  return (
    <div className="max-w-3xl mx-auto">
      {paragraphs.map((p, i) => (
        <p key={i} className="text-gray-300 text-sm leading-relaxed mb-4">{p}</p>
      ))}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-white mb-2 uppercase tracking-wider">What We Offer</h3>
        <div className="flex flex-wrap gap-2">
          {offerings.map((tag) => (
            <span key={tag} className="bg-[#0F172A] text-gray-300 text-xs px-3 py-1.5 rounded-full border border-[#334155]">{tag}</span>
          ))}
        </div>
      </div>
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-white mb-2 uppercase tracking-wider">Areas We Serve</h3>
        <p className="text-gray-400 text-xs leading-relaxed">{areasServed.join(" · ")}</p>
      </div>
      {accessibility.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-white mb-2 uppercase tracking-wider">Accessibility</h3>
          <div className="flex flex-wrap gap-3 text-gray-400 text-xs">
            {accessibility.map((a) => (
              <span key={a}>♿ {a}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Footer() {
  const { site } = useHome();
  const { youtube, facebook, instagram } = site.social;
  return (
    <footer className="bg-[#0a1120] border-t border-[#1a2a3e] mt-10">
      <div className="max-w-5xl mx-auto px-4 py-8 text-center">
        <div className="flex justify-center mb-4">
          <Image src="/png-logo.png" alt="CCN Christ's Calvary Telugu Church logo" width={1280} height={640} className="h-12 w-auto" />
        </div>
        <h3 className="text-white font-semibold text-lg">{site.hero.title}</h3>
        <p className="text-gray-500 text-sm mt-1">{site.hero.subtitle}</p>
        <div className="flex justify-center gap-4 mt-4">
          {[
            { href: youtube, icon: <YouTubeIcon className="w-4 h-4" /> },
            { href: instagram, icon: <InstagramIcon className="w-4 h-4" /> },
            { href: facebook, icon: <FacebookIcon className="w-4 h-4" /> },
            { href: waLink(site.contact.phone), icon: <WhatsAppIcon className="w-4 h-4" /> },
          ].map((l, i) => (
            <a key={i} href={l.href} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">{l.icon}</a>
          ))}
        </div>
        <div className="mt-5">
          <a href="https://play.google.com/store/apps/details?id=com.christscalvary_mobile_app&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-green inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-full text-sm font-semibold">
            <GooglePlayIcon className="w-5 h-5" /> Get it on Google Play
          </a>
        </div>
        <p className="text-gray-600 text-xs mt-6">© 2026 {site.hero.title}. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ───────────────── CLIENT ROOT ───────────────── */
export default function HomeClient({ site, reviews }: HomeData) {
  return (
    <HomeContext.Provider value={{ site, reviews }}>
      <Navbar />
      <main>
        <HeroSection />
        <ContactInfo />
        <QRCodeSection />
        <SocialLinks />
        <div className="section-divider" />
        <div className="py-6">
          <AccordionSection title="Live Services" defaultOpen id="accordion-live-services">
            <LiveServicesSection />
          </AccordionSection>
          <AccordionSection title="CCN Radio" id="accordion-ccn-radio">
            <RadioSection />
          </AccordionSection>
          <AccordionSection title="CCN Today's Bible Verse" defaultOpen>
            <DailyBibleVerseSection />
          </AccordionSection>
          <AccordionSection title="Service Time" defaultOpen>
            <ServiceTimesSection />
          </AccordionSection>
          <AccordionSection title="About Us">
            <AboutSection />
          </AccordionSection>
          <AccordionSection title="Google Reviews" defaultOpen>
            <ReviewsSection />
          </AccordionSection>
          <AccordionSection title="Give Now">
            <GiveNowSection />
          </AccordionSection>
          <AccordionSection title="Location">
            <LocationSection />
          </AccordionSection>
        </div>
        <ConnectSection />
      </main>
      <Footer />
    </HomeContext.Provider>
  );
}
