"use client";

import { ArrowRight, Users } from "lucide-react";

export default function Team() {
  return (
    <section id="team" className="py-20 md:py-28 bg-white">
      <div className="container">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d]">Unser Team</h2>
          <p className="text-[#4a4a4a] mt-3 max-w-xl mx-auto">
            Lernen Sie die Menschen kennen, die mit Leidenschaft und Expertise für Ihre Gesundheit da sind.
          </p>
        </div>

        {/* Team teaser card */}
        <div className="relative bg-[#FDF5F4] border border-[#A8281D]/20 rounded-2xl overflow-hidden p-10 md:p-16 flex flex-col md:flex-row items-center gap-8">
          {/* Icon */}
          <div className="w-24 h-24 bg-[#A8281D]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Users size={48} className="text-[#A8281D]" />
          </div>

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#2d2d2d] mb-2">
              Das Herzstück der Praxis
            </h3>
            <p className="text-[#4a4a4a] leading-relaxed mb-6">
              Unser interdisziplinäres Team aus erfahrenen Therapeut:innen und freundlichen 
              Verwaltungsmitarbeiter:innen steht Ihnen mit Kompetenz, Empathie und Fachwissen zur Seite. 
              Wir sprechen mehrere Sprachen: Deutsch, Englisch, Griechisch, Spanisch und Türkisch.
            </p>

            {/* Language badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
              {["Deutsch", "Englisch", "Griechisch", "Spanisch", "Türkisch"].map((lang) => (
                <span
                  key={lang}
                  className="text-xs font-medium bg-white border border-[#A8281D]/30 text-[#2d2d2d] px-3 py-1.5 rounded-full"
                >
                  {lang}
                </span>
              ))}
            </div>

            <a
              href="/team"
              className="inline-flex items-center gap-2 bg-[#A8281D] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#8B1E14] transition-all"
            >
              Gesamtes Team kennenlernen
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#A8281D]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-20 w-24 h-24 bg-[#A8281D]/5 rounded-full translate-y-1/2" />
        </div>

        {/* Partner / memberships */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "Universität zu Köln", type: "Kooperationspartner" },
            { title: "Heilig-Geist-Krankenhaus Köln", type: "Kooperationspartner" },
            { title: "Korian Pflegeheime", type: "Kooperationspartner" },
            { title: "Döpfer-Schulen", type: "Kooperationspartner" },
          ].map((partner) => (
            <div
              key={partner.title}
              className="bg-[#f5f5f5] rounded-xl p-4 text-center"
            >
              <div className="text-xs text-[#A8281D] font-medium mb-1">{partner.type}</div>
              <div className="text-sm font-semibold text-[#2d2d2d] leading-tight">{partner.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
