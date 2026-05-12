"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqGeneral = [
  {
    question: "Welche Leistungen bietet ein Therapiezentrum?",
    answer:
      "Ein Gesundheitszentrum kombiniert häufig Physiotherapie, Logopädie, Ergotherapie und Präventionsangebote wie Rückenschulkurse oder Massagen.",
  },
  {
    question: "Was muss ich zu meiner ersten Behandlung mitbringen?",
    answer:
      "Bitte bringen Sie die ärztliche Verordnung, bequeme Kleidung und eventuell vorhandene Befunde oder Röntgenbilder mit.",
  },
  {
    question: "Ab welchem Alter kann Logopädie sinnvoll sein?",
    answer:
      "Logopädie kann schon im Kleinkindalter bei Sprachentwicklungsstörungen sinnvoll sein, aber auch Erwachsene profitieren bei Stimm-, Sprech- oder Schluckproblemen.",
  },
  {
    question: "Gibt es auch Präventionskurse oder Angebote für Selbstzahler?",
    answer:
      "Ja, viele Therapiezentren bieten Präventionskurse wie Yoga, Pilates oder Rückentraining an, die auch ohne Verordnung genutzt werden können.",
  },
];

const faqBilling = [
  {
    question: "Wie bekomme ich eine Heilmittelverordnung?",
    answer:
      "Eine Heilmittelverordnung wird von Ihrer Hausärztin/Ihrem Hausarzt oder einer Fachärztin/einem Facharzt ausgestellt. Sie ist die Grundlage dafür, dass Sie bei uns behandelt werden können.",
  },
  {
    question: "Wie lange ist eine Verordnung gültig?",
    answer:
      "Die Behandlung muss in der Regel innerhalb von 28 Tagen nach Ausstellung beginnen. Danach verliert die Verordnung ihre Gültigkeit.",
  },
  {
    question: "Wie viele Behandlungen bekomme ich?",
    answer:
      "Die Anzahl der Behandlungen wird von der Ärztin/dem Arzt auf der Verordnung festgelegt. Meist sind es 6–10 Einheiten. Bei Bedarf kann anschließend eine Folgeverordnung ausgestellt werden.",
  },
  {
    question: "Muss ich etwas zuzahlen?",
    answer:
      "Ja, gesetzlich Versicherte zahlen in der Regel:\n– 10 € Verordnungsgebühr pro Rezept\n– 10 % Eigenanteil pro Behandlungseinheit\n\nAusgenommen von der Zuzahlung sind:\n– Kinder und Jugendliche unter 18 Jahren\n– Patient:innen mit gültiger Zuzahlungsbefreiung\n– Schwangere (für Behandlungen im Rahmen der Schwangerschaft).",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-[#FDF5F4] transition-colors"
      >
        <span className="font-semibold text-[#2d2d2d] pr-4">{question}</span>
        <ChevronDown
          size={18}
          className={`text-[#A8281D] flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-6 pb-5 text-[#4a4a4a] text-sm leading-relaxed whitespace-pre-line border-t border-gray-100 pt-4">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-[#A8281D] text-sm font-semibold uppercase tracking-widest">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d] mt-2">
            Meist gestellte Fragen
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* General */}
          <div>
            <h3 className="text-lg font-bold text-[#2d2d2d] mb-5">Allgemeine Fragen</h3>
            <div className="space-y-3">
              {faqGeneral.map((item) => (
                <FAQItem key={item.question} {...item} />
              ))}
            </div>
          </div>

          {/* Billing */}
          <div>
            <h3 className="text-lg font-bold text-[#2d2d2d] mb-5">
              FAQ – Heilmittelverordnungen & Abrechnung
            </h3>
            <div className="space-y-3">
              {faqBilling.map((item) => (
                <FAQItem key={item.question} {...item} />
              ))}
            </div>
          </div>
        </div>

        {/* More FAQs link */}
        <div className="mt-10 text-center">
          <a
            href="/faq"
            className="inline-flex items-center gap-2 text-[#A8281D] font-semibold hover:underline"
          >
            Hier gelangen Sie zu unseren restlichen FAQs
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
