import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  breadcrumbs: Breadcrumb[];
}

export default function PageHero({ label, title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-[#FDF5F4] border-b border-[#A8281D]/10 py-12 md:py-16">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-5">
          <Link href="/" className="hover:text-[#A8281D] transition-colors">
            Startseite
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight size={14} className="text-gray-300" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#A8281D] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#2d2d2d] font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <span className="text-[#A8281D] text-xs font-semibold uppercase tracking-widest">
          {label}
        </span>
        <h1 className="text-3xl md:text-5xl font-bold text-[#2d2d2d] mt-2 mb-4">{title}</h1>
        {subtitle && (
          <p className="text-[#4a4a4a] text-lg max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
