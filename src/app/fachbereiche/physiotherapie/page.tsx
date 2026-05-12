import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Physiotherapie | TherapiePraxis Köln",
  description:
    "Physiotherapie in der TherapiePraxis Köln – Krankengymnastik, Manuelle Therapie, Lymphdrainage, Atemtherapie und vieles mehr. Jetzt Termin anfragen.",
};

const leistungen = [
  "Befunderhebung",
  "Krankengymnastik auf neurophysiologischer Basis (PNF)",
  "Atemtherapie",
  "Sekretmobilisation & Lagerungstechniken",
  "Klassische Massagetherapie",
  "Triggerpunkt-Behandlung",
  "Bindegewebsmassage",
  "Beckenbodentraining",
  "Manuelle Lymphdrainage",
  "Kinesio-Tape",
  "Wärmetherapie (Fango, Heißluft)",
  "Interdisziplinäre Prävention und Vorsorgecheck",
  "Hüft- und Kniegelenkprophylaxe",
  "Sturzprävention (in Zusammenarbeit mit Ergotherapeuten)",
  "Rollatorschule",
  "Faszientherapie bei Schmerzen",
  "Krankengymnastik am Gerät",
  "Rückenschule",
];

const ziele = [
  "Schmerzreduktion",
  "Erhalt / Wiederherstellung / Verbesserung der Beweglichkeit",
  "Erhalt / Wiederherstellung / Verbesserung der Selbständigkeit im Alltag",
];

const team = [
  { name: "Thomas I.", role: "Physiotherapie" },
  { name: "Lea L.", role: "Physiotherapie" },
  { name: "Esther S.", role: "Physiotherapie" },
  { name: "Lars K.", role: "Physiotherapie" },
  { name: "Hannah S.", role: "Physiotherapie" },
];

export default function PhysiotherapiePage() {
  return (
    <PageLayout>
      <PageHero
        label="Fachbereich"
        title="Physiotherapie"
        subtitle="Als natürliches Heilverfahren nutzt die Physiotherapie natürliche Anpassungsmechanismen des Körpers, um Störungen körperlicher Funktionen gezielt zu behandeln oder präventiv zu vermeiden."
        breadcrumbs={[{ label: "Fachbereiche" }, { label: "Physiotherapie" }]}
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#2d2d2d] mb-5">Physiotherapie in der TherapiePraxis Köln</h2>
              <p className="text-[#4a4a4a] leading-relaxed mb-5">
                Physiotherapie umfasst eine große Vielzahl von Heil- und Therapiemethoden. Das Spektrum 
                für den Einsatz von Physiotherapie ist sehr groß und umfasst alle medizinischen Fachbereiche. 
                Von der Kinderheilkunde bis zur Geriatrie, von der Psychiatrie bis zur Chirurgie.
              </p>
              <p className="text-[#4a4a4a] leading-relaxed mb-6">
                Entsprechend vielseitig sind die Methoden, die in der Physiotherapie zum Einsatz kommen. 
                Krankengymnastik, Physio- und Massagetherapie stellen lediglich Eckpfeiler dar – hinter 
                ihnen verbergen sich zahlreiche spezielle Therapiemethoden.
              </p>

              <h3 className="font-bold text-[#2d2d2d] mb-4">Unsere Ziele</h3>
              <div className="space-y-3">
                {ziele.map((ziel) => (
                  <div key={ziel} className="flex items-start gap-3">
                    <CheckCircle className="text-[#A8281D] flex-shrink-0 mt-0.5" size={17} />
                    <span className="text-[#4a4a4a] text-sm">{ziel}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Leistungen */}
            <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-7">
              <h3 className="font-bold text-[#2d2d2d] mb-5">Wir bieten folgende therapeutische Maßnahmen an:</h3>
              <div className="grid grid-cols-1 gap-2">
                {leistungen.map((l) => (
                  <div key={l} className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8281D] flex-shrink-0" />
                    {l}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-14 bg-[#f5f5f5]">
        <div className="container">
          <h2 className="text-2xl font-bold text-[#2d2d2d] mb-8 text-center">Wir in der Physiotherapie</h2>
          <div className="grid sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-3xl mx-auto">
            {team.map((m) => (
              <div key={m.name} className="bg-white rounded-2xl p-5 text-center border border-gray-100">
                <div className="w-14 h-14 bg-[#A8281D]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-[#A8281D] font-bold text-lg">{m.name.charAt(0)}</span>
                </div>
                <div className="font-semibold text-[#2d2d2d] text-sm">{m.name}</div>
                <div className="text-xs text-[#A8281D] mt-1">{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#A8281D] text-white text-center">
        <div className="container">
          <h2 className="text-2xl font-bold mb-3">Termin anfragen</h2>
          <p className="text-white/80 mb-6">Wir freuen uns, Sie in unserer Praxis begrüßen zu dürfen.</p>
          <a
            href="/kontakt"
            className="inline-flex items-center gap-2 bg-white text-[#A8281D] px-7 py-3.5 rounded-xl font-semibold hover:bg-[#FDF5F4] transition-colors"
          >
            Jetzt Termin anfragen <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
