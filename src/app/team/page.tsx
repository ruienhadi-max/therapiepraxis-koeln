import type { Metadata } from "next";
import PageLayout from "@/components/shared/PageLayout";
import PageHero from "@/components/shared/PageHero";
import { Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Unser Team | TherapiePraxis Köln",
  description:
    "Lernen Sie das interdisziplinäre Team der TherapiePraxis Köln kennen – erfahrene Therapeut:innen aus Physiotherapie, Ergotherapie, Logopädie und Kunsttherapie.",
};

const teams = [
  {
    department: "Physiotherapie",
    color: "#A8281D",
    members: [
      { name: "Thomas I.", role: "Physiotherapie" },
      { name: "Lea L.", role: "Physiotherapie" },
      { name: "Esther S.", role: "Physiotherapie" },
      { name: "Lars K.", role: "Physiotherapie" },
      { name: "Hannah S.", role: "Physiotherapie" },
    ],
  },
  {
    department: "Ergotherapie",
    color: "#A8281D",
    members: [
      { name: "Celina S.", role: "Fachliche Leitung Ergotherapie" },
    ],
  },
  {
    department: "Logopädie / Sprachtherapie",
    color: "#A8281D",
    members: [
      { name: "Julia F.", role: "Stellvertretende Fachliche Leitung Logopädie" },
      { name: "Alicia Sch.", role: "Logopädie / Sprachtherapie" },
      { name: "Dagmar M.", role: "Sprachtherapie" },
      { name: "Charlotte K.", role: "Logopädie / Sprachtherapie" },
      { name: "Mailin K.", role: "Logopädin in Ausbildung" },
    ],
  },
  {
    department: "Kunsttherapie",
    color: "#A8281D",
    members: [
      { name: "Constanza C. L.", role: "Kunsttherapie" },
      { name: "Kathrina S.", role: "Fachliche Leitung Kunsttherapie" },
      { name: "Christina H.", role: "Kunsttherapie" },
      { name: "Katharina G.", role: "Kunsttherapie" },
      { name: "Laure M.", role: "Kunsttherapie" },
    ],
  },
  {
    department: "Empfang & Verwaltung",
    color: "#A8281D",
    members: [
      { name: "Marla", role: "Anti-Stress-Manager 🐾" },
    ],
  },
];

export default function TeamPage() {
  return (
    <PageLayout>
      <PageHero
        label="Das Herzstück der Praxis"
        title="Unser Team"
        subtitle="Ein interdisziplinäres Team aus erfahrenen Therapeut:innen und freundlichen Verwaltungsmitarbeiter:innen – kompetent, empathisch und mehrsprachig."
        breadcrumbs={[{ label: "Team" }]}
      />

      {/* Stats */}
      <section className="py-10 bg-[#A8281D]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            {[
              { value: "15+", label: "Therapeut:innen" },
              { value: "5", label: "Fachbereiche" },
              { value: "5", label: "Sprachen" },
              { value: "1000+", label: "Patient:innen" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-bold mb-1">{s.value}</div>
                <div className="text-white/80 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team sections */}
      <section className="py-16 bg-white">
        <div className="container">
          {teams.map((team) => (
            <div key={team.department} className="mb-14">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 bg-[#A8281D]/10 rounded-xl flex items-center justify-center">
                  <Users className="text-[#A8281D]" size={18} />
                </div>
                <h2 className="text-xl font-bold text-[#2d2d2d]">{team.department}</h2>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {team.members.map((member) => (
                  <div
                    key={member.name}
                    className="bg-[#FDF5F4] border border-[#A8281D]/15 rounded-2xl p-6 text-center hover:shadow-md transition-all"
                  >
                    <div className="w-16 h-16 bg-[#A8281D]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-[#A8281D] font-bold text-xl">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                    <div className="font-bold text-[#2d2d2d]">{member.name}</div>
                    <div className="text-xs text-[#A8281D] mt-1 font-medium">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section className="py-14 bg-[#FDF5F4]">
        <div className="container text-center">
          <h2 className="text-2xl font-bold text-[#2d2d2d] mb-3">Multilinguale Praxis</h2>
          <p className="text-[#4a4a4a] mb-7">Wir sprechen mehrere Sprachen – damit Sie sich bei uns wohlfühlen.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Deutsch", "Englisch", "Griechisch", "Spanisch", "Türkisch"].map((lang) => (
              <span
                key={lang}
                className="bg-white border border-[#A8281D]/20 text-[#2d2d2d] font-medium px-5 py-2.5 rounded-full text-sm"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Kooperationspartner */}
      <section className="py-14 bg-white">
        <div className="container">
          <h2 className="text-xl font-bold text-[#2d2d2d] text-center mb-8">Unsere Kooperationspartner:innen</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              "Universität zu Köln",
              "Heilig-Geist-Krankenhaus Köln",
              "Korian Pflegeheime",
              "Döpfer-Schulen",
            ].map((partner) => (
              <div key={partner} className="border border-gray-200 rounded-xl p-4 text-center">
                <div className="text-xs text-[#A8281D] font-medium mb-1">Kooperationspartner</div>
                <div className="font-semibold text-[#2d2d2d] text-sm">{partner}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
