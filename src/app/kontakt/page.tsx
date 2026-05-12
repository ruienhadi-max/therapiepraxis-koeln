import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import AppointmentForm from "@/components/AppointmentForm";
import { MapPin, Phone, Mail, Clock, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Kontakt | TherapiePraxis Köln",
  description:
    "Kontaktieren Sie die TherapiePraxis Köln. Termin anfragen, anrufen oder per E-Mail melden. Neusser Str. 617, 50737 Köln.",
};

const floors = [
  { name: "Empfang / Rezeption", floor: "Erdgeschoss (EG)" },
  { name: "Physiotherapie", floor: "1. Obergeschoss (1.OG)" },
  { name: "Logopädie", floor: "1. Obergeschoss (1.OG)" },
  { name: "Ergotherapie", floor: "2. Obergeschoss (2.OG)" },
  { name: "Kunsttherapie", floor: "3. Obergeschoss (3.OG)" },
  { name: "Verwaltungszentrale", floor: "5. Obergeschoss (5.OG)" },
];

export default function KontaktPage() {
  return (
    <PageLayout>
      <PageHero
        label="Ihr einfacher Kontakt zu uns"
        title="Kontakt"
        subtitle="Termin anfragen, anrufen oder per E-Mail – wir melden uns schnellstmöglich bei Ihnen."
        breadcrumbs={[{ label: "Kontakt" }]}
      />

      {/* Contact info cards */}
      <section className="py-14 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-6">
              <div className="w-11 h-11 bg-[#A8281D]/10 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="text-[#A8281D]" size={20} />
              </div>
              <div className="font-bold text-[#2d2d2d] mb-2">Adresse</div>
              <div className="text-[#4a4a4a] text-sm leading-relaxed">
                Neusser Str. 617<br />D-50737 Köln
              </div>
            </div>

            <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-6">
              <div className="w-11 h-11 bg-[#A8281D]/10 rounded-xl flex items-center justify-center mb-4">
                <Phone className="text-[#A8281D]" size={20} />
              </div>
              <div className="font-bold text-[#2d2d2d] mb-2">Anrufen</div>
              <div className="text-[#4a4a4a] text-sm space-y-1">
                <div>
                  <span className="text-xs text-gray-400">Festnetz</span><br />
                  <a href="tel:+492212004027" className="hover:text-[#A8281D] transition-colors font-medium">
                    0221 / 20044027
                  </a>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Mobil / WhatsApp</span><br />
                  <a href="tel:+4917851302870" className="hover:text-[#A8281D] transition-colors font-medium">
                    0178 / 5130287
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-6">
              <div className="w-11 h-11 bg-[#A8281D]/10 rounded-xl flex items-center justify-center mb-4">
                <Mail className="text-[#A8281D]" size={20} />
              </div>
              <div className="font-bold text-[#2d2d2d] mb-2">E-Mail</div>
              <div className="text-[#4a4a4a] text-sm space-y-1">
                <a href="mailto:info@therapiepraxis-koeln.de" className="hover:text-[#A8281D] transition-colors block">
                  info@therapiepraxis-koeln.de
                </a>
                <a href="mailto:job@therapiepraxis-koeln.de" className="hover:text-[#A8281D] transition-colors block text-xs text-gray-400">
                  job@therapiepraxis-koeln.de (Karriere)
                </a>
              </div>
            </div>

            <div className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-6">
              <div className="w-11 h-11 bg-[#A8281D]/10 rounded-xl flex items-center justify-center mb-4">
                <Clock className="text-[#A8281D]" size={20} />
              </div>
              <div className="font-bold text-[#2d2d2d] mb-2">Öffnungszeiten</div>
              <div className="text-[#4a4a4a] text-sm space-y-1">
                <div className="flex justify-between gap-3">
                  <span>Mo – Do</span>
                  <span className="font-medium">08:00 – 18:30</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Freitag</span>
                  <span className="font-medium">08:00 – 16:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Haus der Gesundheit floors */}
      <section className="py-14 bg-[#f5f5f5]">
        <div className="container">
          <div className="text-center mb-10">
            <span className="text-[#A8281D] text-xs font-semibold uppercase tracking-widest">Haus der Gesundheit</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mt-2">Neusser Str. 617 – Etagen Übersicht</h2>
            <p className="text-[#4a4a4a] mt-2 text-sm">Alle Fachbereiche unter einem Dach – Mo–Do 08:00–18:30, Fr 08:00–16:00</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {floors.map((floor) => (
              <div key={floor.name} className="bg-white rounded-xl p-5 border border-gray-200 flex items-start gap-4">
                <div className="w-10 h-10 bg-[#A8281D]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="text-[#A8281D]" size={18} />
                </div>
                <div>
                  <div className="font-semibold text-[#2d2d2d] text-sm">{floor.name}</div>
                  <div className="text-xs text-[#A8281D] mt-0.5">{floor.floor}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment form */}
      <AppointmentForm />
    </PageLayout>
  );
}
