import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import { ArrowRight, Activity, Hand, MessageSquare, Palette, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Leistungen | TherapiePraxis Köln",
  description:
    "Übersicht aller Leistungen der TherapiePraxis Köln – Physiotherapie, Ergotherapie, Logopädie, Kunsttherapie und Tiergestützte Therapie auf Rezept und als Selbstzahler.",
};

const fachbereiche = [
  {
    icon: Activity,
    title: "Physiotherapie",
    href: "/fachbereiche/physiotherapie",
    beschreibung:
      "Krankengymnastik, Manuelle Therapie, Lymphdrainage, Atemtherapie, Faszientherapie, Rückenschule und mehr.",
    leistungen: ["Krankengymnastik (KG)", "KG-ZNS nach Bobath/Vojta/PNF", "Manuelle Lymphdrainage", "Klassische Massagetherapie", "Wärmetherapie / Fango", "Beckenbodentraining", "Kinesio-Tape"],
    rezept: true,
  },
  {
    icon: Hand,
    title: "Ergotherapie",
    href: "/fachbereiche/ergotherapie",
    beschreibung:
      "Motorisch-funktionelle, sensomotorisch-perzeptive und neuropsychologisch orientierte Behandlung für alle Altersgruppen.",
    leistungen: ["Motorisch-funktionelle Behandlung", "Sensomotorisch-perzeptive Behandlung", "Hirnleistungstraining", "Psychisch-funktionelle Behandlung", "ADL-Training", "Beratung & Hilfsmittelversorgung"],
    rezept: true,
  },
  {
    icon: MessageSquare,
    title: "Logopädie / Sprachtherapie",
    href: "/fachbereiche/logopaedie",
    beschreibung:
      "Diagnostik und Behandlung von Sprach-, Stimm- und Schluckstörungen für Kinder und Erwachsene.",
    leistungen: ["Sprachentwicklungsstörungen", "Stimmtherapie", "Stottertherapie", "Schlucktherapie (Dysphagie)", "LSVT (Parkinson)", "Trachealkanülenmanagement"],
    rezept: true,
  },
  {
    icon: Palette,
    title: "Kunsttherapie",
    href: "/fachbereiche/kunsttherapie",
    beschreibung:
      "Kreativtherapeutisches Verfahren zur emotionalen, neurologischen und psychosozialen Förderung.",
    leistungen: ["Neuropsychologisch orientierte Behandlung", "Psychisch-funktionelle Behandlung", "Prävention & Selbstzahler", "Onkologische Begleitung", "Kinder- & Jugendtherapie"],
    rezept: false,
  },
  {
    icon: Heart,
    title: "Tiergestützte Therapie",
    href: "/kontakt",
    beschreibung:
      "Durch den gezielten Einsatz von Tieren werden physisches und psychisches Wohlbefinden sowie soziale Kompetenzen gefördert.",
    leistungen: ["Motorische Förderung", "Emotionale Stabilisierung", "Soziale Kompetenz", "Kognitive Aktivierung"],
    rezept: false,
  },
];

export default function LeistungenPage() {
  return (
    <PageLayout>
      <PageHero
        label="Übersicht zulassungsrelevanter Heilmittel"
        title="Unsere Leistungen"
        subtitle="Alle therapeutischen Leistungen der TherapiePraxis Köln im Überblick – auf Rezept (GKV/PKV) und als Selbstzahlerangebot."
        breadcrumbs={[{ label: "Leistungen" }]}
      />

      <section className="py-16 bg-white">
        <div className="container">
          <div className="space-y-6">
            {fachbereiche.map((fb) => {
              const Icon = fb.icon;
              return (
                <div
                  key={fb.title}
                  className="border border-gray-200 rounded-2xl p-7 hover:border-[#A8281D]/30 hover:shadow-md transition-all group"
                >
                  <div className="grid md:grid-cols-3 gap-6 items-start">
                    {/* Left */}
                    <div className="md:col-span-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-[#A8281D]/10 rounded-xl flex items-center justify-center group-hover:bg-[#A8281D] transition-colors">
                          <Icon className="text-[#A8281D] group-hover:text-white transition-colors" size={22} />
                        </div>
                        <div>
                          <h2 className="font-bold text-[#2d2d2d] text-lg">{fb.title}</h2>
                          {fb.rezept ? (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                              Auf Rezept (GKV/PKV)
                            </span>
                          ) : (
                            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                              Selbstzahler / Prävention
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-[#4a4a4a] text-sm leading-relaxed mb-4">{fb.beschreibung}</p>
                      <a
                        href={fb.href}
                        className="inline-flex items-center gap-1.5 text-[#A8281D] text-sm font-semibold hover:underline"
                      >
                        Mehr erfahren <ArrowRight size={14} />
                      </a>
                    </div>

                    {/* Right: Leistungen list */}
                    <div className="md:col-span-2">
                      <div className="text-xs font-semibold text-[#A8281D] uppercase tracking-wider mb-3">
                        Behandlungsmethoden (Auswahl)
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {fb.leistungen.map((l) => (
                          <div key={l} className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A8281D] flex-shrink-0" />
                            {l}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hinweis Kassenabrechnung */}
      <section className="py-12 bg-[#FDF5F4]">
        <div className="container max-w-3xl text-center">
          <h2 className="text-xl font-bold text-[#2d2d2d] mb-3">Kassenärztliche Abrechnung</h2>
          <p className="text-[#4a4a4a] text-sm leading-relaxed mb-6">
            Die TherapiePraxis Köln rechnet mit allen gesetzlichen (GKV) und privaten (PKV) Krankenkassen ab. 
            Für die Behandlung benötigen Sie eine ärztliche Verordnung (Heilmittelverordnung). 
            Bitte bringen Sie diese zu Ihrer ersten Behandlung mit.
          </p>
          <a
            href="/faq"
            className="inline-flex items-center gap-2 border-2 border-[#A8281D] text-[#A8281D] px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#A8281D] hover:text-white transition-colors"
          >
            FAQ zur Abrechnung <ArrowRight size={15} />
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
