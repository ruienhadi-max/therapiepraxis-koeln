import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Ergotherapie | TherapiePraxis Köln",
  description:
    "Ergotherapie in der TherapiePraxis Köln – ganzheitliche Unterstützung für Kinder, Erwachsene und Senioren in den Bereichen Selbstversorgung, Produktivität und Freizeit.",
};

const bereiche = [
  "Selbstversorgung (ADL – Activities of Daily Living)",
  "Produktivität (Arbeit, Schule, Haushalt)",
  "Freizeit und soziale Teilhabe",
  "Motorisch-funktionelle Behandlung",
  "Sensomotorisch-perzeptive Behandlung",
  "Neuropsychologisch orientierte Behandlung",
  "Psychisch-funktionelle Behandlung",
  "Hirnleistungstraining",
  "Beratung und Angehörigentraining",
];

const altersgruppen = [
  {
    group: "Kinder",
    desc: "Entwicklungsförderung, Schreibkompetenz, Wahrnehmung, Konzentration, Verhaltensauffälligkeiten",
  },
  {
    group: "Erwachsene",
    desc: "Neurologie, Orthopädie, Psychiatrie, Arbeitsreintegration, Alltagskompetenz",
  },
  {
    group: "Senioren",
    desc: "Demenz, Parkinson, Schlaganfall, Sturzprävention, selbstständiges Wohnen",
  },
];

export default function ErgotherapiePage() {
  return (
    <PageLayout>
      <PageHero
        label="Fachbereich"
        title="Ergotherapie"
        subtitle="Die Ergotherapie unterstützt und begleitet Menschen jeden Alters. Ziel ist es, die Menschen bei der Durchführung von Betätigungen in den Bereichen Selbstversorgung, Produktivität und Freizeit zu stärken."
        breadcrumbs={[{ label: "Fachbereiche" }, { label: "Ergotherapie" }]}
      />

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#2d2d2d] mb-5">Ergotherapie in der TherapiePraxis Köln</h2>
              <p className="text-[#4a4a4a] leading-relaxed mb-5">
                Ergotherapie ist ein Heilmittel nach Heilmittelrichtlinie und wird ärztlich verordnet. 
                Sie ist ein anerkanntes Therapieverfahren, das Menschen dabei unterstützt, trotz 
                körperlicher, kognitiver oder psychischer Einschränkungen ein selbstständiges und 
                sinnerfülltes Leben zu führen.
              </p>
              <p className="text-[#4a4a4a] leading-relaxed mb-6">
                Der Schwerpunkt liegt auf der Wiederherstellung, Verbesserung und dem Erhalt von 
                Handlungsfähigkeit im Alltag – zum Beispiel nach Verletzungen, bei neurologischen 
                Erkrankungen oder im orthopädischen Bereich.
              </p>

              <h3 className="font-bold text-[#2d2d2d] mb-4">Behandlungsbereiche</h3>
              <div className="space-y-2">
                {bereiche.map((b) => (
                  <div key={b} className="flex items-start gap-3">
                    <CheckCircle className="text-[#A8281D] flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-[#4a4a4a] text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Altersgruppen */}
            <div>
              <h3 className="font-bold text-[#2d2d2d] mb-5">Für alle Altersgruppen</h3>
              <div className="space-y-4">
                {altersgruppen.map((ag) => (
                  <div key={ag.group} className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-xl p-5">
                    <div className="font-bold text-[#A8281D] mb-2">{ag.group}</div>
                    <div className="text-[#4a4a4a] text-sm leading-relaxed">{ag.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#A8281D] text-white text-center">
        <div className="container">
          <h2 className="text-2xl font-bold mb-3">Termin anfragen</h2>
          <p className="text-white/80 mb-6">Wir freuen uns, Sie in unserer Praxis begrüßen zu dürfen.</p>
          <a href="/kontakt" className="inline-flex items-center gap-2 bg-white text-[#A8281D] px-7 py-3.5 rounded-xl font-semibold hover:bg-[#FDF5F4] transition-colors">
            Jetzt Termin anfragen <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
