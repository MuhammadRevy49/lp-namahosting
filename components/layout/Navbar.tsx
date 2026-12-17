"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVBAR_ITEMS, type NavItem } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";

function DropdownLink({
  href,
  label,
  onClick,
  className,
}: {
  href: string;
  label: string;
  onClick: () => void;
  className: string;
}) {
  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {label}
    </Link>
  );
}

function DesktopDropdown({
  item,
  isOpen,
  onClose,
}: {
  item: NavItem;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!item.items) return null;

  const hasNested = item.items.some((sub) => sub.children && sub.children.length > 0);

  return (
    <div
      aria-hidden={!isOpen}
      className={`absolute left-0 top-full pt-2 z-50 transition-[opacity,visibility] duration-200 ease-out ${
        hasNested ? "w-[460px]" : "w-[260px]"
      } ${
        isOpen
          ? "opacity-100 visible pointer-events-auto"
          : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div className="rounded-2xl border border-[#E3E9F4] bg-white p-3 shadow-xl shadow-[#14243D]/10 text-[#1E3452]">
        <div className={hasNested ? "grid grid-cols-2 gap-1.5" : "flex flex-col gap-1"}>
          {item.items.map((sub) => (
            <div
              key={sub.label}
              className="rounded-xl p-2.5 transition-colors hover:bg-[#F5F8FD]"
            >
              {sub.href ? (
                <DropdownLink
                  href={sub.href}
                  label={sub.label}
                  onClick={onClose}
                  className="block text-sm font-semibold text-[#1E3452] hover:text-[#D91F26] transition-colors"
                />
              ) : (
                <span className="block text-sm font-semibold text-[#1E3452]">
                  {sub.label}
                </span>
              )}
              {sub.description && !sub.children && (
                <p className="mt-0.5 text-xs leading-snug text-[#4A5B7F]">
                  {sub.description}
                </p>
              )}
              {sub.children && sub.children.length > 0 && (
                <div className="mt-1.5 flex flex-col gap-1 border-l-2 border-[#E3E9F4] pl-2.5">
                  {sub.children.map((child) => (
                    <DropdownLink
                      key={child.label}
                      href={child.href}
                      label={child.label}
                      onClick={onClose}
                      className="text-xs font-semibold text-[#4A5B7F] hover:text-[#D91F26] transition-colors py-0.5"
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const isSolid = !isHome || scrolled || mobileOpen;

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-white/95 backdrop-blur-md border-b border-[#E3E9F4] shadow-sm text-[#1E3452]"
          : "bg-transparent text-white"
      }`}
    >
      <Container>
        <div className="flex h-[76px] items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="relative flex items-center shrink-0 focus:outline-none"
            aria-label={SITE_CONFIG.brand}
          >
            <Image
              src={isSolid ? SITE_CONFIG.logoDark : SITE_CONFIG.logoLight}
              alt={`${SITE_CONFIG.brand} logo`}
              width={168}
              height={40}
              className="h-9 w-auto object-contain transition-opacity duration-200"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {NAVBAR_ITEMS.map((item) => {
              const hasItems = Boolean(item.items?.length);
              const isOpen = openMenu === item.label;

              if (!hasItems) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-[14px] font-semibold transition-colors ${
                      isSolid
                        ? "text-[#33456B] hover:text-[#D91F26] hover:bg-[#F5F8FD]"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenMenu((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer ${
                      isSolid
                        ? "text-[#33456B] hover:text-[#D91F26] hover:bg-[#F5F8FD]"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <DesktopDropdown
                    item={item}
                    isOpen={isOpen}
                    onClose={() => setOpenMenu(null)}
                  />
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://namahosting.id/hosting-directadmin.php"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center rounded-[10px] bg-[#D91F26] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#D91F26]/25 transition-colors hover:bg-[#b8191f]"
            >
              Daftar Sekarang
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center rounded-lg p-2 transition-colors cursor-pointer ${
                isSolid
                  ? "text-[#1E3452] hover:bg-[#F5F8FD]"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`lg:hidden grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100 visible"
            : "grid-rows-[0fr] opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="overflow-hidden border-t border-[#E3E9F4] bg-white text-[#1E3452] shadow-lg">
          <Container className="max-h-[calc(100vh-76px)] overflow-y-auto py-4 flex flex-col gap-1">
            {NAVBAR_ITEMS.map((item) => {
              const hasItems = Boolean(item.items?.length);
              const isExpanded = mobileExpanded === item.label;

              if (!hasItems) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-[15px] font-semibold text-[#1E3452] hover:bg-[#F5F8FD] transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="rounded-xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className="flex w-full items-center justify-between px-3 py-2.5 text-[15px] font-semibold text-[#1E3452] hover:bg-[#F5F8FD] transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-3 mb-2 flex flex-col gap-1 border-l-2 border-[#E3E9F4] pl-3 pt-1">
                        {item.items?.map((sub) => (
                          <div key={sub.label} className="py-1">
                            {sub.href ? (
                              <DropdownLink
                                href={sub.href}
                                label={sub.label}
                                onClick={() => setMobileOpen(false)}
                                className="block text-sm font-medium text-[#33456B] hover:text-[#D91F26] transition-colors"
                              />
                            ) : (
                              <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#7D8CA8]">
                                {sub.label}
                              </span>
                            )}
                            {sub.children && (
                              <div className="mt-1 ml-2 flex flex-col gap-1">
                                {sub.children.map((child) => (
                                  <DropdownLink
                                    key={child.label}
                                    href={child.href}
                                    label={child.label}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-xs font-medium text-[#4A5B7F] hover:text-[#D91F26] transition-colors py-0.5"
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="pt-3 mt-2 border-t border-[#E3E9F4]">
              <a
                href="https://namahosting.id/hosting-directadmin.php"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center rounded-xl bg-[#D91F26] px-4 py-3 text-sm font-semibold text-white hover:bg-[#b8191f] transition-colors"
              >
                Daftar Sekarang
              </a>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
