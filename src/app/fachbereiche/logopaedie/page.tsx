import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Logopädie / Sprachtherapie | TherapiePraxis Köln",
  description:
    "Logopädie und Sprachtherapie in der TherapiePraxis Köln – Diagnostik und Behandlung von Sprach-, Stimm- und Schluckstörungen für alle Altersgruppen.",
};

const stoerungsbilder = [
  "Sprachentwicklungsstörungen",
  "Störungen der Mundmotorik und des Redeflusses",
  "Störungen der Kommunikationsfähigkeit bei neurologischen Erkrankungen",
  "Kindliche Dysphagien (Schluckstörungen)",
  "Auditive Wahrnehmungsstörungen (Hörstörungen)",
  "LRS (Lese-Rechtschreib-Störung)",
  "Dyskalkulie (Rechenschwäche)",
];

const leistungen = [
  "Trachealkanülenmanagement (auch Wachkomapatienten)",
  "Myofunktionelle Therapie und Behandlung von Lippen-Kiefer-Gaumenspalten",
  "F.O.T.T. (orale Ernährung, Mundhygiene, nonverbale Kommunikation, Atmung-Stimme-Sprechen)",
  "PNF (Stimulation der reizverarbeitenden Sensoren)",
  "LSVT (Therapieprogramm für Parkinson-Patienten)",
  "Patholinguistische Therapie",
  "Unterstützte Kommunikation (fehlende Lautsprache ersetzen oder ergänzen)",
  "Sprachförderung (Sprachverständnis, Sprachausdruck)",
  "Lerntherapie",
  "Cochlear-Implantat-Audiotherapie",
  "Stimmtraining",
  "Elternberatung zur sprachlichen Entwicklung",
  "Unterstützung für bilinguale Kinder",
  "Rhetorikkurse & Kommunikationstraining",
];

const team = [
  { name: "Julia F.", role: "Stv. Fachliche Leitung Logopädie" },
  { name: "Alicia Sch.", role: "Logopädie / Sprachtherapie" },
  { name: "Dagmar M.", role: "Sprachtherapie" },
  { name: "Charlotte K.", role: "Logopädie / Sprachtherapie" },
  { name: "Mailin K.", role: "Logopädin in Ausbildung" },
];

export default function LogopaediePage() {
  return (
    <PageLayout>
      <PageHero
        label="Fachbereich Sprachtherapie"
        title="Logopädie"
        subtitle="Sprachtherapie im Haus der Gesundheit – Diagnostik und Behandlung von Sprach-, Stimm- und Schluckstörungen für alle Altersgruppen."
        breadcrumbs={[{ label: "Fachbereiche" }, { label: "Logopädie" }]}
      />

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#2d2d2d] mb-5">Logopädie in der TherapiePraxis Köln</h2>
              <p className="text-[#4a4a4a] leading-relaxed mb-4">
                Im Rahmen der Sprachtherapie bieten wir die Diagnostik und Behandlung von Sprach-, Stimm- 
                und Schluckstörungen (inkl. Trachealkanülenmanagement) an. Das Ziel der sprachtherapeutischen 
                Behandlung ist die Wiederherstellung, Verbesserung oder Kompensation der entwicklungs- oder 
                krankheitsbedingten Störungen.
              </p>
              <p className="text-[#4a4a4a] leading-relaxed mb-6">
                Die therapeutische Behandlung kann bei Personen aller Altersgruppen durchgeführt werden. 
                Die Sprachtherapie wird als Einzel- oder Gruppentherapie (Haus- und Institutionsbesuche), 
                kontinuierlich oder als Intervalltherapie durchgeführt.
              </p>

              <h3 className="font-bold text-[#2d2d2d] mb-4">Störungsbilder & Ziele</h3>
              <div className="space-y-2">
                {stoerungsbilder.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle className="text-[#A8281D] flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-[#4a4a4a] text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-7">
              <h3 className="font-bold text-[#2d2d2d] mb-5">Unsere Leistungen</h3>
              <div className="space-y-2">
                {leistungen.map((l) => (
                  <div key={l} className="flex items-start gap-2 text-sm text-[#4a4a4a]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8281D] flex-shrink-0 mt-1.5" />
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
          <h2 className="text-2xl font-bold text-[#2d2d2d] mb-8 text-center">Wir in der Sprachtherapie / Logopädie</h2>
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
