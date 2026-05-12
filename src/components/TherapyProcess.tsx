"use client";

import { MessageCircle, ClipboardList, Target, Users, Heart, Repeat } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Individuelles Erstgespräch",
    desc: "In ruhiger Atmosphäre zur Klärung Ihres Anliegens",
  },
  {
    icon: ClipboardList,
    title: "Erste Befundung",
    desc: "Durch erfahrene Therapeut*innen",
  },
  {
    icon: Target,
    title: "Therapieplan nach Maß",
    desc: "Abgestimmt auf Ihre persönlichen Bedürfnisse",
  },
  {
    icon: Users,
    title: "Interdisziplinäre Zusammenarbeit",
    desc: "Mit Ergotherapie, Logopädie & Medizin",
  },
  {
    icon: Heart,
    title: "Ganzheitlicher Ansatz",
    desc: "Der Mensch steht im Mittelpunkt",
  },
  {
    icon: Repeat,
    title: "Nachhaltige Behandlung",
    desc: "Individuell angepasste Therapieeinheiten",
  },
];

export default function TherapyProcess() {
  return (
    <section id="ablauf" className="py-20 md:py-28 bg-[#2d2d2d]">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left */}
          <div>
            <span className="text-[#A8281D] text-sm font-semibold uppercase tracking-widest">
              Therapeutischer Ablauf
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">
              Ganzheitlicher Einstieg
            </h2>
            <p className="text-gray-300 leading-relaxed mb-8">
              Zu Beginn führen wir ein Erstgespräch durch. Hier wird der Grund Ihres Kommens 
              geklärt und eine erste Befundung durchgeführt, bei der der Therapeut die vorliegende 
              Störung feststellt und Aussagen über den weiteren Therapieverlauf trifft. Die 
              Behandlungseinheit gestaltet sich je nach Störungsbild individuell.
            </p>

            {/* CTA */}
            <div className="bg-[#A8281D]/10 border border-[#A8281D]/30 rounded-xl p-5">
              <p className="text-[#A8281D] font-semibold mb-1">Interdisziplinär, gemeinsam stark</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Unsere Fachbereiche arbeiten eng zusammen und stimmen sich regelmäßig ab. 
                So entstehen ganzheitliche Behandlungskonzepte, die individuell auf unsere 
                Patient:innen zugeschnitten sind – für nachhaltige Erfolge.
              </p>
              <p className="text-gray-400 text-sm mt-3">
                Haben Sie noch Fragen? Einfach anrufen oder via Mail kontaktieren.
              </p>
            </div>
          </div>

          {/* Right: steps grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#A8281D]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#A8281D] transition-colors">
                      <Icon
                        className="text-[#A8281D] group-hover:text-white transition-colors"
                        size={18}
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm mb-1">{step.title}</div>
                      <div className="text-gray-400 text-xs leading-relaxed">{step.desc}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
