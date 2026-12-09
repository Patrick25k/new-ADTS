"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type NavItem = {
  name: string;
  href: string;
  dropdown?: { name: string; href: string }[];
};

const navigation: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    href: "/about",
    dropdown: [
      {
        name: "What Makes Us Different?",
        href: "/about/what-makes-us-different",
      },
      { name: "Who we are & What we do", href: "/about/who-we-are" },
      { name: "Why we exist", href: "/about/why-we-exist" },
      { name: "Where we work", href: "/about/where-we-work" },
      { name: "Historical Background", href: "/about/historical-background" },
      { name: "About ADTS Rwanda", href: "/about/adts" },
      { name: "Our Leadership Team", href: "/about/leadership-team" },
    ],
  },
  {
    name: "Get Involved",
    href: "/get-involved",
    dropdown: [
      { name: "Get Involved", href: "/get-involved" },
      { name: "Protect a child", href: "/get-involved/protect-a-child" },
    ],
  },
  {
    name: "Media",
    href: "/media",
    dropdown: [
      { name: "Gallery", href: "/gallery" },
      { name: "Videos", href: "/media/videos" },
      { name: "Compassion Stories", href: "/media/stories" },
      { name: "Blog", href: "/media/blog" },
    ],
  },
  {
    name: "Publications",
    href: "/publications",
    dropdown: [
      { name: "Tender", href: "/publications/tender" },
      { name: "Jobs", href: "/publications/jobs" },
      { name: "Reports", href: "/publications/reports" },
    ],
  },
  { name: "Contact Us", href: "/contact" },
];

function isActive(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  if (pathname === item.href || pathname.startsWith(item.href + "/")) return true;
  return !!item.dropdown?.some(
    (sub) => pathname === sub.href || pathname.startsWith(sub.href + "/"),
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Elevate the header once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setDesktopOpen(null);
    setOpenDropdown(null);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close desktop dropdowns on outside click / Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDesktopOpen(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDesktopOpen(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      {/* Top bar with contact info */}
      <div className="bg-ink text-white/85">
        <div className="site-container flex h-10 items-center justify-center gap-5 text-[13px] sm:justify-end sm:gap-7">
          <a
            href="tel:+250788308255"
            className="flex items-center gap-2 transition-colors hover:text-gold"
          >
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden />
            <span>+250 788 308 255</span>
          </a>
          <a
            href="mailto:rwandaadts@gmail.com"
            className="flex items-center gap-2 transition-colors hover:text-gold"
          >
            <Mail className="h-3.5 w-3.5 text-gold" aria-hidden />
            <span>rwandaadts@gmail.com</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 transition-shadow duration-300",
          scrolled
            ? "border-border shadow-[0_8px_24px_-18px_rgba(11,28,48,0.45)]"
            : "border-transparent",
        )}
      >
        <div className="site-container">
          <div className="flex h-[72px] items-center justify-between gap-6">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-md"
              aria-label="ADTS Rwanda — Home"
            >
              <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full ring-1 ring-border">
                <Image
                  src="/images/ADTS LOGO.jpg"
                  alt="ADTS Rwanda Logo"
                  fill
                  sizes="48px"
                  priority
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-[1.6rem] font-bold leading-none text-ink">
                  ADTS
                </span>
                <span className="mt-1 text-[11px] font-bold tracking-[0.32em] text-primary">
                  RWANDA
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              ref={navRef}
              aria-label="Main"
              className="hidden lg:flex items-center gap-1"
            >
              {navigation.map((item) => {
                const active = isActive(pathname, item);
                const open = desktopOpen === item.name;
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => item.dropdown && setDesktopOpen(item.name)}
                    onMouseLeave={() => item.dropdown && setDesktopOpen(null)}
                  >
                    {item.dropdown ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-haspopup="true"
                          onClick={() => setDesktopOpen(open ? null : item.name)}
                          className={cn(
                            "relative flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium transition-colors hover:cursor-pointer hover:text-primary",
                            active ? "text-ink" : "text-foreground/75",
                          )}
                        >
                          {item.name}
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-200",
                              open && "rotate-180",
                            )}
                            aria-hidden
                          />
                          {active && (
                            <span className="absolute inset-x-3 -bottom-[17px] h-[3px] rounded-full bg-gold" />
                          )}
                        </button>
                        <div
                          className={cn(
                            "absolute left-0 top-full pt-4 transition-all duration-200",
                            open
                              ? "visible translate-y-0 opacity-100"
                              : "invisible -translate-y-1 opacity-0",
                          )}
                        >
                          <div className="w-72 overflow-hidden rounded-xl border border-border bg-white p-2 shadow-[0_24px_48px_-20px_rgba(11,28,48,0.35)]">
                            {item.dropdown.map((subItem) => {
                              const subActive = pathname === subItem.href;
                              return (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  className={cn(
                                    "block rounded-lg px-4 py-2.5 text-sm transition-colors",
                                    subActive
                                      ? "bg-brand-blue-soft font-semibold text-primary"
                                      : "text-foreground/80 hover:bg-sand hover:text-ink",
                                  )}
                                >
                                  {subItem.name}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative block rounded-md px-3 py-2 text-[15px] font-medium transition-colors hover:text-primary",
                          active ? "text-ink" : "text-foreground/75",
                        )}
                      >
                        {item.name}
                        {active && (
                          <span className="absolute inset-x-3 -bottom-[17px] h-[3px] rounded-full bg-gold" />
                        )}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-muted lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="lg:hidden max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-white"
          >
            <div className="site-container py-4">
              {navigation.map((item) => {
                const active = isActive(pathname, item);
                return (
                  <div key={item.name} className="border-b border-border/70 last:border-b-0">
                    {item.dropdown ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={openDropdown === item.name}
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === item.name ? null : item.name,
                            )
                          }
                          className={cn(
                            "flex w-full items-center justify-between py-4 text-base font-semibold transition-colors",
                            active ? "text-primary" : "text-ink",
                          )}
                        >
                          {item.name}
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform",
                              openDropdown === item.name && "rotate-180",
                            )}
                            aria-hidden
                          />
                        </button>
                        {openDropdown === item.name && (
                          <div className="mb-3 space-y-1 border-l-2 border-gold pl-4">
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className={cn(
                                  "block rounded-md px-2 py-2.5 text-[15px] transition-colors",
                                  pathname === subItem.href
                                    ? "font-semibold text-primary"
                                    : "text-foreground/75 hover:text-ink",
                                )}
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "block py-4 text-base font-semibold transition-colors",
                          active ? "text-primary" : "text-ink",
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
