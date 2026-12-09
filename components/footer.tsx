import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Get Involved", href: "/get-involved" },
  { name: "Gallery", href: "/gallery" },
];

const socials = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/profile.php?id=61574066652041",
    icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/adts_rwanda250/",
    icon: Instagram,
  },
  { name: "X (Twitter)", href: "https://x.com/AdtsrwandaAdts", icon: Twitter },
];

export function Footer() {
  return (
    <footer className="relative bg-ink text-white">
      {/* Brand accent */}
      <div className="h-1 w-full bg-gradient-to-r from-gold via-[#f7c04a] to-primary" />

      <div className="site-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* About */}
          <div className="lg:col-span-4">
            <Link href="/" className="mb-6 inline-flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-white/10">
                <Image
                  src="/images/ADTS LOGO.jpg"
                  alt="ADTS Rwanda Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold">ADTS</span>
                <span className="mt-1 text-[11px] font-bold tracking-[0.32em] text-[#7fb3ea]">
                  RWANDA
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-[15px] leading-relaxed text-white/70">
              Transforming lives and empowering communities through social
              transformation, sustainable and equitable development.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Quick Links
            </h3>
            <ul className="space-y-3 text-[15px]">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Contact Us
            </h3>
            <ul className="space-y-4 text-[15px]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-white/50" aria-hidden />
                <span className="text-white/75">
                  Muhima, KN 55 St
                  <br />
                  Kigali, Rwanda
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-white/50" aria-hidden />
                <a
                  href="tel:+250788308255"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  +250 788 308 255
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-white/50" aria-hidden />
                <a
                  href="mailto:rwandaadts@gmail.com"
                  className="break-all text-white/75 transition-colors hover:text-white"
                >
                  rwandaadts@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Follow Us
            </h3>
            <div className="flex gap-3">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} ADTS Rwanda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
