import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2d2d2d] text-white">
      <div className="container py-20 pt-32">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#A8281D] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <div className="font-bold text-white text-base leading-tight">TherapiePraxis</div>
                <div className="text-[#A8281D] text-sm font-semibold leading-tight">Köln</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ganzheitliche Therapie in Köln – für Kinder, Erwachsene und Senior:innen. 
              Interdisziplinär, evidenzbasiert und individuell.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5">Kontakt</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={16} className="text-[#A8281D] mt-0.5 flex-shrink-0" />
                <span>Neusser Str. 617<br />50737 Köln, Deutschland</span>
              </div>
              <a href="tel:+49221" className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#A8281D] transition-colors">
                <Phone size={16} className="text-[#A8281D] flex-shrink-0" />
                <span>Jetzt anrufen</span>
              </a>
              <a href="mailto:info@therapiepraxis-koeln.de" className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#A8281D] transition-colors">
                <Mail size={16} className="text-[#A8281D] flex-shrink-0" />
                <span>info@therapiepraxis-koeln.de</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <Clock size={16} className="text-[#A8281D] mt-0.5 flex-shrink-0" />
                <div>
                  <div>Mo–Fr: 08:00 – 18:00 Uhr</div>
                  <div>Sa: nach Vereinbarung</div>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-5">Leistungen</h4>
            <ul className="space-y-2">
              {[
                "Ergotherapie",
                "Physiotherapie",
                "Logopädie / Sprachtherapie",
                "Kunsttherapie",
                "Tiergestützte Therapie",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#leistungen"
                    className="text-sm text-gray-400 hover:text-[#A8281D] transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-5">Navigation</h4>
            <ul className="space-y-2">
              {[
                { href: "#about", label: "Über uns" },
                { href: "#leistungen", label: "Fachbereiche" },
                { href: "#konzepte", label: "Therapiekonzepte" },
                { href: "#team", label: "Team" },
                { href: "#faq", label: "FAQ" },
                { href: "#kontakt", label: "Termin anfragen" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#A8281D] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} TherapiePraxis Köln GmbH. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="/impressum" className="hover:text-[#A8281D] transition-colors">Impressum</a>
            <a href="/datenschutz" className="hover:text-[#A8281D] transition-colors">Datenschutz</a>
            <a href="/barrierefreiheit" className="hover:text-[#A8281D] transition-colors">Barrierefreiheit</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
