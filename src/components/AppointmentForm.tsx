"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    birthdate: "",
    phone: "",
    email: "",
    street: "",
    city: "",
    zip: "",
    specialty: "",
    remedy: "",
    availability: "",
    date: "",
    visitType: "praxis",
    referral: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="py-20 md:py-28 bg-[#FDF5F4]">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d]">Termin anfragen</h2>
            <p className="text-[#4a4a4a] mt-3">
              Füllen Sie das Formular aus – wir melden uns schnellstmöglich bei Ihnen.
            </p>
          </div>

          {submitted ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-[#A8281D]/30 shadow-sm">
              <CheckCircle className="text-[#A8281D] mx-auto mb-4" size={56} />
              <h3 className="text-2xl font-bold text-[#2d2d2d] mb-2">Anfrage gesendet!</h3>
              <p className="text-[#4a4a4a]">
                Vielen Dank für Ihre Anfrage. Wir werden uns so schnell wie möglich bei Ihnen melden.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm text-[#A8281D] underline"
              >
                Neue Anfrage stellen
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm"
            >
              <div className="grid md:grid-cols-2 gap-5">
                {/* Vollständiger Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Vollständiger Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Max Mustermann"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Geburtsdatum */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Geburtsdatum
                  </label>
                  <input
                    type="date"
                    name="birthdate"
                    value={form.birthdate}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all"
                  />
                </div>

                {/* Rufnummer */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Rufnummer
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+49 221 ..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* E-Mail */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    E-Mail-Adresse <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="max@mustermann.de"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Straße */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Straße und Hausnummer
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={form.street}
                    onChange={handleChange}
                    placeholder="Musterstr. 1"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Stadt */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">Stadt</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Köln"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* PLZ */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    ZIP / Postleitzahl
                  </label>
                  <input
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    placeholder="50737"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Fachrichtung */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Fachrichtung / Therapie
                  </label>
                  <select
                    name="specialty"
                    value={form.specialty}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all bg-white"
                  >
                    <option value="">Fachrichtung / Therapie</option>
                    <option>Ergotherapie</option>
                    <option>Sprachtherapie</option>
                    <option>Physiotherapie</option>
                    <option>Kunsttherapie</option>
                  </select>
                </div>

                {/* Heilmittel */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Heilmittel
                  </label>
                  <input
                    type="text"
                    name="remedy"
                    value={form.remedy}
                    onChange={handleChange}
                    placeholder="Heilmittel nach Maßgabe des Katalogs (auf Rezept)"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Erreichbarkeit */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Erreichbarkeit
                  </label>
                  <textarea
                    name="availability"
                    value={form.availability}
                    onChange={handleChange}
                    rows={3}
                    placeholder="An welchen Tagen und Zeiten können wir Sie einplanen?"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400 resize-none"
                  />
                </div>

                {/* Datumsanfrage */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Datumsanfrage
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all"
                  />
                </div>

                {/* Visit type */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Hausbesuch oder Praxisbesuch?
                  </label>
                  <div className="flex gap-3">
                    {[
                      { val: "haus", label: "Hausbesuch" },
                      { val: "praxis", label: "Praxisbesuch" },
                    ].map((opt) => (
                      <label
                        key={opt.val}
                        className={`flex-1 flex items-center justify-center gap-2 border rounded-xl px-4 py-3 cursor-pointer text-sm transition-all ${
                          form.visitType === opt.val
                            ? "border-[#A8281D] bg-[#A8281D]/10 text-[#A8281D] font-medium"
                            : "border-gray-200 text-[#4a4a4a] hover:border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="visitType"
                          value={opt.val}
                          checked={form.visitType === opt.val}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Referral */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-1.5">
                    Wie sind Sie auf uns aufmerksam geworden?
                  </label>
                  <input
                    type="text"
                    name="referral"
                    value={form.referral}
                    onChange={handleChange}
                    placeholder="z.B. Google, Empfehlung, Arzt..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#2d2d2d] focus:outline-none focus:border-[#A8281D] focus:ring-2 focus:ring-[#A8281D]/20 transition-all placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="mt-8">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#A8281D] text-white py-4 rounded-xl font-semibold text-base hover:bg-[#8B1E14] transition-all hover:shadow-lg"
                >
                  <Send size={18} />
                  Jetzt Termin anfragen
                </button>
                <p className="text-xs text-center text-gray-400 mt-3">
                  Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
