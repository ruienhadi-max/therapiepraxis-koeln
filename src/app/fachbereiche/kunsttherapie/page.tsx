import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Kunsttherapie | TherapiePraxis Köln",
  description:
    "Kunsttherapie in der TherapiePraxis Köln – kreativtherapeutisches Verfahren zur emotionalen, neurologischen und psychosozialen Förderung.",
};

const zielgruppen = [
  "Psychische Belastungen, Depressionen, Angststörungen, Burnout, psychosomatische Beschwerden",
  "Traumafolgestörungen (nonverbale Verarbeitung und Stabilisierung)",
  "Neurologische Erkrankungen (Schlaganfall, Demenz, Parkinson – Ressourcenorientierung & Aktivierung)",
  "Kinder- und Jugendtherapie (Entwicklungsverzögerungen, Verhaltensauffälligkeiten, emotionale Störungen)",
  "Onkologie & chronische Erkrankungen (Krankheitsbewältigung, Selbstwirksamkeit)",
  "Persönlichkeitsentwicklung & Prävention (Stressabbau, Selbstreflexion, Resilienz)",
];

const methoden = [
  "Malerei, Zeichnung, Collage, plastisches Gestalten und andere kreative Medien",
  "Ziel ist nicht das Kunstwerk, sondern der Prozess: Ausdruck, Reflexion, neue Perspektiven",
  "Therapeut:in begleitet den Gestaltungsprozess, bietet Anregung, Rahmung und Reflexion",
];

const team = [
  { name: "Constanza C. L.", role: "Kunsttherapie" },
  { name: "Kathrina S.", role: "Fachliche Leitung" },
  { name: "Christina H.", role: "Kunsttherapie" },
  { name: "Katharina G.", role: "Kunsttherapie" },
  { name: "Laure M.", role: "Kunsttherapie" },
];

export default function KunsttherapiePage() {
  return (
    <PageLayout>
      <PageHero
        label="Fachbereich"
        title="Kunsttherapie"
        subtitle="Die Kunsttherapie ist ein kreativtherapeutisches Verfahren und integrierter Bestandteil in der Ergotherapie – mit sowohl präventivem als auch rehabilitierendem Charakter."
        breadcrumbs={[{ label: "Fachbereiche" }, { label: "Kunsttherapie" }]}
      />

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#2d2d2d] mb-5">Kunsttherapie in der TherapiePraxis Köln</h2>
              <p className="text-[#4a4a4a] leading-relaxed mb-4">
                Die kunsttherapeutische Vorgehensweise orientiert sich u.a. an tiefenpsychologischen, 
                verhaltenstherapeutisch-lerntheoretischen, systemischen und ganzheitlich-humanistischen Ansätzen.
              </p>
              <p className="text-[#4a4a4a] leading-relaxed mb-4">
                Kunsttherapie wird insbesondere im Bereich der neuropsychologisch orientierten Behandlung 
                (Hirnleistungstraining) sowie in der psychisch funktionellen Behandlung eingesetzt.
              </p>
              <p className="text-[#4a4a4a] leading-relaxed mb-6">
                Der non-verbale Einsatz künstlerischer Mittel bietet die Möglichkeit, Gefühle unmittelbar 
                am Werk auszudrücken. Über die Kreativität werden Teilleistungen trainiert.
              </p>

              {/* Status info box */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                <div className="font-semibold text-amber-800 mb-2 text-sm">Hinweis zur Abrechnung</div>
                <p className="text-amber-700 text-xs leading-relaxed">
                  Kunsttherapie ist kein zugelassenes Heilmittel nach Heilmittelrichtlinie. 
                  Sie kann als therapeutische Methode in interdisziplinären Settings oder als 
                  ergänzendes Angebot (Selbstzahler, Prävention) eingesetzt werden.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-6">
                <h3 className="font-bold text-[#2d2d2d] mb-4">Methodische Umsetzung</h3>
                <div className="space-y-3">
                  {methoden.map((m) => (
                    <div key={m} className="flex items-start gap-3">
                      <CheckCircle className="text-[#A8281D] flex-shrink-0 mt-0.5" size={15} />
                      <span className="text-[#4a4a4a] text-sm">{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-6">
                <h3 className="font-bold text-[#2d2d2d] mb-4">Zielgruppen & Schwerpunkte</h3>
                <div className="space-y-2">
                  {zielgruppen.map((z) => (
                    <div key={z} className="flex items-start gap-2 text-sm text-[#4a4a4a]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A8281D] flex-shrink-0 mt-1.5" />
                      {z}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-14 bg-[#f5f5f5]">
        <div className="container">
          <h2 className="text-2xl font-bold text-[#2d2d2d] mb-8 text-center">Wir in der Kunsttherapie</h2>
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
