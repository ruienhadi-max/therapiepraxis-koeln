"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";

const navItems = [
  { href: "/", label: "Startseite" },
  {
    label: "Fachbereiche",
    children: [
      { href: "/fachbereiche/physiotherapie", label: "Physiotherapie" },
      { href: "/fachbereiche/logopaedie", label: "Logopädie" },
      { href: "/fachbereiche/ergotherapie", label: "Ergotherapie" },
      { href: "/fachbereiche/kunsttherapie", label: "Kunsttherapie" },
    ],
  },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/team", label: "Team" },
  { href: "/karriere", label: "Karriere" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
];

function DropdownMenu({ items, onClose }: { items: { href: string; label: string }[]; onClose: () => void }) {
  return (
    <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className="block px-4 py-2.5 text-sm text-[#4a4a4a] hover:text-[#A8281D] hover:bg-[#FDF5F4] transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top info bar */}
      <div className="bg-[#2d2d2d] text-white text-sm py-2 hidden md:block">
        <div className="container flex items-center justify-between">
          <span className="text-gray-300">TherapiePraxis Köln GmbH · Neusser Str. 617, 50737 Köln</span>
          <div className="flex items-center gap-6">
            <a href="tel:+492212004027" className="flex items-center gap-1.5 text-gray-300 hover:text-[#A8281D] transition-colors">
              <Phone size={13} />
              <span>0221 / 20044027</span>
            </a>
            <a href="mailto:info@therapiepraxis-koeln.de" className="flex items-center gap-1.5 text-gray-300 hover:text-[#A8281D] transition-colors">
              <Mail size={13} />
              <span>info@therapiepraxis-koeln.de</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        ref={navRef}
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-[#A8281D] rounded-lg">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <div>
              <div className="font-bold text-[#2d2d2d] text-base leading-tight">TherapiePraxis</div>
              <div className="text-[#A8281D] text-sm font-semibold leading-tight">Köln</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="relative">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-[#4a4a4a] hover:text-[#A8281D] transition-colors rounded-md hover:bg-[#f5f5f5]"
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openDropdown === item.label && (
                    <DropdownMenu items={item.children} onClose={() => setOpenDropdown(null)} />
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="px-4 py-2 text-sm font-medium text-[#4a4a4a] hover:text-[#A8281D] transition-colors rounded-md hover:bg-[#f5f5f5]"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 bg-[#A8281D] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#8B1E14] transition-colors"
            >
              Termin anfragen
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden p-2 text-[#2d2d2d]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menü öffnen"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 max-h-[75vh] overflow-y-auto">
            <div className="container flex flex-col gap-1">
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <button
                      onClick={() => setMobileOpen(mobileOpen === item.label ? null : item.label)}
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-[#4a4a4a] hover:text-[#A8281D] hover:bg-[#f5f5f5] rounded-md transition-colors"
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${mobileOpen === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {mobileOpen === item.label && (
                      <div className="ml-4 border-l-2 border-[#A8281D]/20 pl-3 space-y-1 mt-1 mb-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-3 py-2 text-sm text-[#4a4a4a] hover:text-[#A8281D] rounded transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href!}
                    className="px-4 py-3 text-sm font-medium text-[#4a4a4a] hover:text-[#A8281D] hover:bg-[#f5f5f5] rounded-md transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <Link
                href="/kontakt"
                className="mt-3 mx-4 text-center bg-[#A8281D] text-white px-5 py-3 rounded-lg text-sm font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Termin anfragen
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
