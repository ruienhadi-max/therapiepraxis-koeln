"use client";

import { Globe, Building, Award, Home } from "lucide-react";

const facts = [
  {
    icon: Globe,
    title: "Multilinguale Praxis",
    description: "Wir sprechen mehrere Sprachen: Englisch, Griechisch, Spanisch, Türkisch",
  },
  {
    icon: Building,
    title: "Starke Kooperationspartner",
    description:
      "Universität zu Köln, Heilig-Geist-Krankenhaus Köln, Korian Pflegeheime, Döpfer-Schulen",
  },
  {
    icon: Award,
    title: "Bundesverband Mitglied",
    description: "Wir sind Mitglied im Bundesverband für Kindertagespflege",
  },
  {
    icon: Home,
    title: "Hausbesuche möglich",
    description: "Wir bieten nach Bedarf Hausbesuche in Ihrer gewohnten Umgebung an",
  },
];

export default function Facts() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-[#A8281D] text-sm font-semibold uppercase tracking-widest">
            Sie haben Fragen?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d] mt-2 mb-4">
            Wissenswertes über unsere Praxis
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.title}
                className="text-center p-6 bg-[#FDF5F4] border border-[#A8281D]/20 rounded-2xl hover:shadow-md transition-all"
              >
                <div className="w-14 h-14 bg-[#A8281D]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-[#A8281D]" size={26} />
                </div>
                <h3 className="font-bold text-[#2d2d2d] mb-2">{fact.title}</h3>
                <p className="text-[#4a4a4a] text-sm leading-relaxed">{fact.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
