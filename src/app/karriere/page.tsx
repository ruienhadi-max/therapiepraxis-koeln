import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Karriere | TherapiePraxis Köln",
  description:
    "Arbeite mit Leidenschaft im TherapiePraxis Köln Team. Offene Stellen, Benefits und alles über unsere Unternehmenskultur.",
};

const benefits = [
  {
    number: "01 | 02",
    items: [
      "Faire Vergütung mit monatlichem Festgehalt",
      "Klare flexible Arbeitszeiten: Stundenkonto, keine ungefragten Überstunden, feste Strukturen",
    ],
  },
  {
    number: "03 | 04",
    items: [
      "Teamkultur: Wöchentliche Teamsitzungen & regelmäßige Events",
      "Unterstützung: Ein herzliches Verwaltungsteam, das dir den Rücken freihält",
    ],
  },
  {
    number: "05 | 06",
    items: [
      "Fortbildungsurlaub & Kostenbeteiligung: 5 Tage pro Jahr (bei 5-Tage-Woche)",
      "Interne Fortbildungen: Regelmäßige Weiterbildungen mit externen Speakern",
    ],
  },
  {
    number: "07 | 08",
    items: [
      "Moderne Arbeitsbedingungen: Praxis-iPad, helle moderne Räume, strukturierte Einarbeitung",
      "Vieles mehr: Vorträge, Beratungen zu Finanzen & Aktien, immer die besten Snacks 😉",
    ],
  },
];

const departments = [
  "Empfang & Rezeption",
  "Verwaltungsteam",
  "Physiotherapie",
  "Ergotherapie",
  "Logopädie",
  "Kunsttherapie",
];

export default function KarrierePage() {
  return (
    <PageLayout>
      <PageHero
        label="Karriere"
        title="Hast Du Lust, Deinen Job wieder mit Leidenschaft zu machen?"
        subtitle="Bei uns stehst nicht nur Du als Mitarbeiter*in im Mittelpunkt – sondern auch die Zeit, die wir uns füreinander und für unsere Patient*innen nehmen."
        breadcrumbs={[{ label: "Karriere" }]}
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-5">
                Willkommen in der TherapiePraxis Köln!
              </h2>
              <p className="text-[#4a4a4a] leading-relaxed mb-4">
                Wir glauben: Gute Therapie braucht ein gutes Team. Therapie ist mehr als Technik – 
                sie ist Begegnung. Unser Team in Köln arbeitet nach modernen, evidenzbasierten Ansätzen, 
                ohne den Menschen aus dem Blick zu verlieren.
              </p>
              <p className="text-[#4a4a4a] leading-relaxed mb-6">
                Wir bieten Dir die Möglichkeit, Deine eigenen Schwerpunkte einzubringen und Dich 
                kontinuierlich weiterzuentwickeln.
              </p>
              <a
                href="mailto:job@therapiepraxis-koeln.de"
                className="inline-flex items-center gap-2 bg-[#A8281D] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#8B1E14] transition-colors"
              >
                Jetzt bewerben
                <ArrowRight size={16} />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {departments.map((dep) => (
                <div
                  key={dep}
                  className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-xl p-4 text-center"
                >
                  <div className="text-sm font-semibold text-[#2d2d2d]">{dep}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-[#FDF5F4]">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-[#A8281D] text-xs font-semibold uppercase tracking-widest">Wir für Dich</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mt-2">8 Gründe, zu uns zu kommen</h2>
            <p className="text-[#4a4a4a] mt-3 max-w-xl mx-auto">
              Jede*r Mitarbeitende ist einzigartig – mit eigenen Lebensumständen und Bedürfnissen. 
              Deshalb suchen wir gemeinsam immer die beste Lösung, die wirklich passt.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit) => (
              <div key={benefit.number} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="text-[#A8281D] font-bold text-sm mb-4">{benefit.number}</div>
                <div className="space-y-3">
                  {benefit.items.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="text-[#A8281D] flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-[#4a4a4a] text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 bg-[#2d2d2d] text-white">
        <div className="container max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-5">Unsere Philosophie – Dein Arbeitsplatz</h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            In der TherapiePraxis Köln steht der Mensch im Mittelpunkt – mit all seinen Facetten. 
            Wir nehmen Patient*innen in ihrer gesamten Persönlichkeit an und gestalten Therapie, die wirklich wirkt. 
            Dazu arbeiten wir interdisziplinär und eng mit verschiedenen Fachdisziplinen zusammen. 
            Hier darfst Du so sein, wie Du bist – und Deine Stärken aktiv einbringen.
          </p>
          <a
            href="mailto:job@therapiepraxis-koeln.de"
            className="inline-flex items-center gap-2 bg-[#A8281D] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#8B1E14] transition-colors"
          >
            Jetzt Initiativbewerbung senden
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Open positions placeholder */}
      <section className="py-16 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-2xl font-bold text-[#2d2d2d] mb-6">Aktuelle Stellen</h2>
          <div className="bg-[#FDF5F4] border border-[#A8281D]/20 rounded-2xl p-10 text-center">
            <div className="text-4xl mb-4">📋</div>
            <p className="text-[#4a4a4a] mb-5">
              Aktuell sind keine Stellen ausgeschrieben. Wir freuen uns jedoch jederzeit 
              über eine <strong>Initiativbewerbung</strong>!
            </p>
            <a
              href="mailto:job@therapiepraxis-koeln.de"
              className="inline-flex items-center gap-2 bg-[#A8281D] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#8B1E14] transition-colors"
            >
              job@therapiepraxis-koeln.de
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
