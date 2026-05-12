"use client";

import { Quote } from "lucide-react";

export default function Philosophy() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container">
        {/* Section label */}
        <div className="text-center mb-12">
          <span className="text-[#A8281D] text-sm font-semibold uppercase tracking-widest">Über uns</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d] mt-2">Unsere Philosophie</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Quote */}
          <div className="relative">
            <div className="bg-[#FDF5F4] border border-[#A8281D]/20 rounded-2xl p-8 md:p-10">
              <Quote className="text-[#A8281D] mb-4" size={36} />
              <blockquote className="text-lg md:text-xl font-semibold text-[#2d2d2d] leading-relaxed italic">
                Wir arbeiten interdisziplinär und kooperieren entsprechend den Patientenbedürfnissen 
                mit den relevanten Fachdisziplinen. Unsere Therapien basieren auf evidenzbasierten 
                Kriterien und aktuellen wissenschaftlichen Testverfahren – als Grundlage für eine 
                gezielte Befundung und Therapieplanung.
              </blockquote>
              <div className="mt-6 pt-6 border-t border-[#A8281D]/20">
                <div className="font-semibold text-[#2d2d2d]">Das Team der TherapiePraxis Köln</div>
              </div>
            </div>

            {/* Decoration */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#A8281D]/10 rounded-full -z-10" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#A8281D]/10 rounded-full -z-10" />
          </div>

          {/* Right: Text */}
          <div>
            <h3 className="text-2xl font-bold text-[#2d2d2d] mb-5">
              Jeder Mensch wird in seiner gesamten Persönlichkeit angenommen
            </h3>
            <div className="space-y-4 text-[#4a4a4a] leading-relaxed">
              <p>
                Jeder Mensch, der zu uns kommt, wird in seiner gesamten Persönlichkeit angenommen. 
                Grundlage ist für uns zum einen die kompetente Zusammenarbeit mit anderen 
                Berufsgruppen, aber auch die jeweilige Situation der Betroffenen und Angehörigen 
                oder mit der Pflege und Erziehung beauftragten Personen.
              </p>
              <p>
                Durch regelmäßige Teilnahme an Fort- und Weiterbildungen, die das Team auf dem 
                aktuellen Forschungs- und Wissensstand halten, gewährleisten wir eine 
                evidenzbasierte Behandlung und damit ein hohes Qualitätsniveau.
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Interdisziplinäres Team", desc: "Enge Zusammenarbeit aller Fachdisziplinen" },
                { label: "Evidenzbasiert", desc: "Therapie auf wissenschaftlicher Grundlage" },
                { label: "Ganzheitlich", desc: "Der Mensch im Mittelpunkt" },
                { label: "Individuell", desc: "Maßgeschneiderte Therapiepläne" },
              ].map((item) => (
                <div key={item.label} className="bg-[#f5f5f5] rounded-xl p-4">
                  <div className="font-semibold text-[#2d2d2d] text-sm mb-1">{item.label}</div>
                  <div className="text-[#4a4a4a] text-xs">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
