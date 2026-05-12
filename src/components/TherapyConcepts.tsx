"use client";

import { Users, User, UserCheck, ArrowRight } from "lucide-react";

const overallConcepts = [
  {
    icon: Users,
    title: "Ganzheitliches Therapiekonzept Kinder",
    subtitle: "Gesamtkonzept",
    description:
      "Unser interdisziplinäres Therapiekonzept für Kinder. \u201eDie Reise der kleinen Held:innen \u2013 Gemeinsam stark wachsen.\u201c",
    tag: "Kinder",
  },
  {
    icon: User,
    title: "Ganzheitliches Therapiekonzept Erwachsene",
    subtitle: "Gesamtkonzept",
    description: "Zurück in Bewegung – mit gezielter Therapie für Körper, Alltag & Stimme",
    tag: "Erwachsene",
  },
  {
    icon: UserCheck,
    title: "Ganzheitliches Therapiekonzept Senior*innen",
    subtitle: "Gesamtkonzept",
    description:
      "\u201eGemeinsam in Bewegung bleiben \u2013 f\u00fcr mehr Kraft, Gleichgewicht und Lebensqualit\u00e4t.\u201c",
    tag: "Senioren",
  },
];

const specificConcepts = [
  {
    title: "Therapiekonzept Orthopädie & Neurologie",
    tags: ["Kinder", "Erwachsene", "Senioren"],
    href: "#",
  },
  {
    title: "Therapiekonzept LSVT®BIG",
    tags: ["Erwachsene", "Senioren"],
    href: "#",
  },
  {
    title: "Therapiekonzept Krebspatienten",
    tags: ["Erwachsene"],
    href: "#",
  },
  {
    title: "Therapiekonzept Depressionen",
    tags: ["Erwachsene"],
    href: "#",
  },
];

export default function TherapyConcepts() {
  return (
    <section id="konzepte" className="py-20 md:py-28 bg-white">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#A8281D] text-sm font-semibold uppercase tracking-widest">
            Unsere Therapiekonzepte
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d] mt-2 mb-4">
            Ganzheitlicher Therapieansatz
          </h2>
          <p className="text-[#4a4a4a] max-w-2xl mx-auto">
            Bei uns stehen Sie im Mittelpunkt – mit einem ganzheitlichen, individuellen 
            Therapiekonzept, das zu Ihrem Leben passt. So vermeiden wir durchschnittliche 
            Behandlungen und schaffen stattdessen einen klaren Plan, der Ihre Stärken fördert.
          </p>
        </div>

        {/* Main concept cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {overallConcepts.map((concept) => {
            const Icon = concept.icon;
            return (
              <div
                key={concept.title}
                className="bg-[#FDF5F4] rounded-2xl p-8 border border-[#A8281D]/20 hover:border-[#A8281D]/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 bg-[#A8281D]/10 rounded-xl flex items-center justify-center group-hover:bg-[#A8281D] transition-colors">
                    <Icon
                      className="text-[#A8281D] group-hover:text-white transition-colors"
                      size={22}
                    />
                  </div>
                  <span className="text-xs font-semibold bg-[#A8281D] text-white px-3 py-1 rounded-full">
                    {concept.tag}
                  </span>
                </div>
                <div className="text-xs text-[#A8281D] font-medium uppercase tracking-wider mb-2">
                  {concept.subtitle}
                </div>
                <h3 className="font-bold text-[#2d2d2d] text-lg mb-3">{concept.title}</h3>
                <p className="text-[#4a4a4a] text-sm leading-relaxed">{concept.description}</p>
              </div>
            );
          })}
        </div>

        {/* Specific concepts */}
        <div>
          <h3 className="text-xl font-bold text-[#2d2d2d] mb-6">Unsere Therapiekonzepte</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {specificConcepts.map((concept) => (
              <a
                key={concept.title}
                href={concept.href}
                className="flex items-center justify-between p-5 bg-white border border-gray-200 rounded-xl hover:border-[#A8281D] hover:shadow-md transition-all group"
              >
                <div>
                  <div className="font-semibold text-[#2d2d2d] mb-2">{concept.title}</div>
                  <div className="flex flex-wrap gap-2">
                    {concept.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-[#A8281D]/10 text-[#A8281D] px-2 py-0.5 rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowRight
                  size={18}
                  className="text-gray-300 group-hover:text-[#A8281D] transition-colors flex-shrink-0 ml-4"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
