"use client";

import { Activity, Hand, MessageSquare, Palette, Heart } from "lucide-react";

const services = [
  {
    icon: Activity,
    title: "Physiotherapie",
    description:
      "Als natürliches Heilverfahren nutzt die Physiotherapie natürliche Anpassungsmechanismen des Körpers, um Störungen körperlicher Funktionen gezielt zu behandeln oder diese präventiv zu vermeiden.",
    color: "#A8281D",
  },
  {
    icon: Hand,
    title: "Ergotherapie",
    description:
      "Die Ergotherapie unterstützt und begleitet Menschen jeden Alters. Ziel ist es, die Menschen bei der Durchführung von Betätigungen in den Bereichen Selbstversorgung, Produktivität und Freizeit zu stärken.",
    color: "#A8281D",
  },
  {
    icon: MessageSquare,
    title: "Logopädie",
    description:
      "Die Sprachtherapie unterstützt bei allen Störungen der Sprache, des Sprechens, der Stimme, des Sprechablaufs und des Schluckens.",
    color: "#A8281D",
  },
  {
    icon: Palette,
    title: "Kunsttherapie",
    description:
      "Die Kunsttherapie ist ein kreatives Verfahren innerhalb der Ergotherapie, das mit künstlerischen Mitteln Gefühle ausdrücken lässt und neuropsychologische, motorische sowie sozio-emotionale Fähigkeiten fördert.",
    color: "#A8281D",
  },
  {
    icon: Heart,
    title: "Tiergestützte Therapie",
    description:
      "Tiergestützte Therapie fördert durch den gezielten Einsatz von Tieren das physische und psychische Wohlbefinden sowie die sozialen Kompetenzen unserer Patient:innen auf einzigartige Weise.",
    color: "#A8281D",
  },
];

export default function Services() {
  return (
    <section id="leistungen" className="py-20 md:py-28 bg-[#FDF5F4]">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#A8281D] text-sm font-semibold uppercase tracking-widest">
            Übersicht zulassungsrelevanter Heilmittel in unserer Praxis
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d] mt-2 mb-4">
            Unsere Fachbereiche im Haus der Gesundheit
          </h2>
          <p className="text-[#4a4a4a] max-w-2xl mx-auto">
            Wir bieten ein breites Spektrum an therapeutischen Leistungen unter einem Dach – 
            damit Sie die bestmögliche Versorgung erhalten.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-[#A8281D]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#A8281D] transition-colors">
                  <Icon
                    className="text-[#A8281D] group-hover:text-white transition-colors"
                    size={26}
                  />
                </div>

                {/* Label */}
                <div className="text-xs font-semibold text-[#A8281D] uppercase tracking-wider mb-2">
                  {service.title}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#2d2d2d] mb-3">{service.title}</h3>

                {/* Description */}
                <p className="text-[#4a4a4a] text-sm leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
