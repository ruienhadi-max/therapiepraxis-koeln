"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Kristina L.",
    rating: 5,
    text: "Ich bin rundum zufrieden mit der Praxis. Schon beim Betreten fühlt man sich willkommen – das Team ist freundlich, kompetent und nimmt sich wirklich Zeit für die individuellen Bedürfnisse. Die Räumlichkeiten sind modern und sauber. Meine Beschwerden wurden ernst genommen, und der Therapieplan war exakt auf mich abgestimmt. Schon nach wenigen Sitzungen habe ich spürbare Fortschritte gemacht. Klare Empfehlung!",
  },
  {
    name: "Michael Mühlberg",
    rating: 5,
    text: "Ich danke dem Therapeutenteam für die tolle Behandlung. Ich habe mich rundherum wohlgefühlt und mir geht es deutlich besser! Das Verwaltungsteam war immer sehr offen gegenüber meinen Anliegen. Danke!",
  },
  {
    name: "Rojhat Kizilirmak",
    rating: 5,
    text: "Die Praxis macht einen super Eindruck - modern, freundlich und mit einem echt sympathischen Team. Man merkt direkt, dass hier professionell gearbeitet wird und trotzdem eine entspannte Atmosphäre herrscht. Würde ich auf jeden Fall empfehlen, wenn man auf der Suche nach guter Therapie in Köln ist!",
  },
  {
    name: "Jos Gesenhues",
    rating: 5,
    text: "Tolle Praxis, unser Sohn macht große Fortschritte, seit er hier Ergotherapie erhält. Er freut sich jede Woche auf seine Behandlung und ist hier genau richtig aufgehoben. Freundliche Mitarbeiter:innen und moderne Räumlichkeiten. Sehr zu empfehlen.",
  },
  {
    name: "Erik K.",
    rating: 5,
    text: "Sehr zu empfehlen. Freundliche sowie kompetente Mitarbeiter und schöne Räumlichkeiten. Ich bin rundum zufrieden",
  },
  {
    name: "Suzan Cakiroglu",
    rating: 5,
    text: "Ich bin mit der Praxis super zufrieden. So gefühlsvolle und liebe Menschen müsste es öfters geben! Die Physiotherapie hilft mir sehr. Ich fühle mich richtig gut. Es wird immer auf meine Terminwünsche Rücksicht genommen. Die Therapeuten und die Verwaltungsmitarbeiterinnen sind super lieb. Sehr empfehlenswert.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-[#FDF5F4]">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d]">Patientengeschichten</h2>
          <p className="text-[#4a4a4a] mt-3">Ihre Meinung ist uns wichtig!</p>
          {/* Overall rating */}
          <div className="inline-flex items-center gap-3 mt-4 bg-white border border-gray-200 rounded-xl px-5 py-3">
            <div className="text-3xl font-bold text-[#2d2d2d]">5/5</div>
            <div>
              <Stars count={5} />
              <div className="text-xs text-[#4a4a4a] mt-0.5">Durchschnittsbewertung</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              {/* Stars + rating */}
              <div className="flex items-center justify-between mb-4">
                <Stars count={t.rating} />
                <span className="text-sm font-semibold text-[#4a4a4a]">{t.rating}/5</span>
              </div>

              {/* Text */}
              <p className="text-[#4a4a4a] text-sm leading-relaxed mb-5 line-clamp-5">{t.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-9 h-9 bg-[#A8281D]/20 rounded-full flex items-center justify-center">
                  <span className="text-[#A8281D] font-bold text-sm">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div className="font-semibold text-[#2d2d2d] text-sm">{t.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
