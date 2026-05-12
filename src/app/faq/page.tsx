import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ | TherapiePraxis Köln",
  description:
    "Häufig gestellte Fragen zur TherapiePraxis Köln: Heilmittelverordnungen, Zuzahlung, Behandlungsablauf und mehr.",
};

const faqExtended = [
  {
    category: "Allgemeines",
    items: [
      {
        question: "Welche Leistungen bietet ein Therapiezentrum?",
        answer: "Ein Gesundheitszentrum kombiniert häufig Physiotherapie, Logopädie, Ergotherapie und Präventionsangebote wie Rückenschulkurse oder Massagen.",
      },
      {
        question: "Was muss ich zu meiner ersten Behandlung mitbringen?",
        answer: "Bitte bringen Sie die ärztliche Verordnung, bequeme Kleidung und eventuell vorhandene Befunde oder Röntgenbilder mit.",
      },
      {
        question: "Ab welchem Alter kann Logopädie sinnvoll sein?",
        answer: "Logopädie kann schon im Kleinkindalter bei Sprachentwicklungsstörungen sinnvoll sein, aber auch Erwachsene profitieren bei Stimm-, Sprech- oder Schluckproblemen.",
      },
      {
        question: "Gibt es auch Präventionskurse oder Angebote für Selbstzahler?",
        answer: "Ja, viele Therapiezentren bieten Präventionskurse wie Yoga, Pilates oder Rückentraining an, die auch ohne Verordnung genutzt werden können.",
      },
      {
        question: "Bieten Sie auch Hausbesuche an?",
        answer: "Ja, wir bieten nach Bedarf Hausbesuche an. Bitte geben Sie dies bei Ihrer Terminanfrage an, damit wir alles entsprechend planen können.",
      },
      {
        question: "Welche Sprachen werden in der Praxis gesprochen?",
        answer: "Wir sind eine multilinguale Praxis. Unser Team spricht Deutsch, Englisch, Griechisch, Spanisch und Türkisch.",
      },
    ],
  },
  {
    category: "Heilmittelverordnungen & Abrechnung",
    items: [
      {
        question: "Wie bekomme ich eine Heilmittelverordnung?",
        answer: "Eine Heilmittelverordnung wird von Ihrer Hausärztin/Ihrem Hausarzt oder einer Fachärztin/einem Facharzt ausgestellt. Sie ist die Grundlage dafür, dass Sie bei uns behandelt werden können.",
      },
      {
        question: "Wie lange ist eine Verordnung gültig?",
        answer: "Die Behandlung muss in der Regel innerhalb von 28 Tagen nach Ausstellung beginnen. Danach verliert die Verordnung ihre Gültigkeit.",
      },
      {
        question: "Wie viele Behandlungen bekomme ich?",
        answer: "Die Anzahl der Behandlungen wird von der Ärztin/dem Arzt auf der Verordnung festgelegt. Meist sind es 6–10 Einheiten. Bei Bedarf kann anschließend eine Folgeverordnung ausgestellt werden.",
      },
      {
        question: "Muss ich etwas zuzahlen?",
        answer: "Ja, gesetzlich Versicherte zahlen in der Regel:\n– 10 € Verordnungsgebühr pro Rezept\n– 10 % Eigenanteil pro Behandlungseinheit\n\nAusgenommen von der Zuzahlung sind:\n– Kinder und Jugendliche unter 18 Jahren\n– Patient:innen mit gültiger Zuzahlungsbefreiung\n– Schwangere (für Behandlungen im Rahmen der Schwangerschaft).",
      },
      {
        question: "Gibt es auch Präventionskurse oder Angebote für Selbstzahler?",
        answer: "Ja, viele Therapiezentren bieten Präventionskurse wie Yoga, Pilates oder Rückentraining an, die auch ohne Verordnung genutzt werden können.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <PageLayout>
      <PageHero
        label="FAQ"
        title="Häufig gestellte Fragen"
        subtitle="Hier finden Sie Antworten auf die meistgestellten Fragen rund um unsere Praxis, Therapien und Abrechnungsmodalitäten."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          {faqExtended.map((section) => (
            <div key={section.category} className="mb-14">
              <h2 className="text-xl font-bold text-[#2d2d2d] mb-6 pb-3 border-b border-gray-200">
                {section.category}
              </h2>
              <div className="space-y-3">
                {section.items.map((item) => (
                  <FAQItem key={item.question} question={item.question} answer={item.answer} />
                ))}
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="bg-[#FDF5F4] border border-[#A8281D]/20 rounded-2xl p-8 text-center mt-8">
            <h3 className="text-xl font-bold text-[#2d2d2d] mb-2">Ihre Frage war nicht dabei?</h3>
            <p className="text-[#4a4a4a] mb-5">
              Wir helfen Ihnen gerne persönlich weiter – einfach anrufen oder schreiben.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="/kontakt"
                className="inline-flex items-center gap-2 bg-[#A8281D] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#8B1E14] transition-colors"
              >
                Kontakt aufnehmen
              </a>
              <a
                href="tel:+492212004027"
                className="inline-flex items-center gap-2 border-2 border-[#A8281D] text-[#A8281D] px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#A8281D] hover:text-white transition-colors"
              >
                0221 / 20044027
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border border-gray-200 rounded-xl overflow-hidden">
      <summary className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-[#FDF5F4] transition-colors list-none">
        <span className="font-semibold text-[#2d2d2d] pr-4 text-sm">{question}</span>
        <span className="text-[#A8281D] text-lg flex-shrink-0 group-open:rotate-45 transition-transform">+</span>
      </summary>
      <div className="px-6 pb-5 pt-2 text-[#4a4a4a] text-sm leading-relaxed whitespace-pre-line border-t border-gray-100">
        {answer}
      </div>
    </details>
  );
}
