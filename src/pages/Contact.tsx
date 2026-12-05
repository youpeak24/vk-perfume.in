import React from 'react';
import { Mail, MapPin, Phone, MessageSquare, Clock } from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { PageBackground } from '../components/animations/PageBackground';
import { Reveal } from '../components/animations/Reveal';
import { COMPANY_INFO } from '../data/company';

export const Contact: React.FC = () => {
  return (
    <div className="pt-28 pb-24 overflow-hidden bg-ivory-100">
      <SEO
        title="Contact"
        description="Email, phone and address details for VK Perfumes in Tamil Nadu, India."
      />

      <PageBackground variant="contact" />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 text-center">
        <Reveal variant="card-unfold" delay={0.14}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-champagne text-xs uppercase tracking-widest font-semibold text-gold mb-4 shadow-2xs">
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </div>
        </Reveal>
        <Reveal variant="card-unfold" delay={0.22}>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-charcoal font-normal tracking-tight">
            Get in Touch
          </h1>
        </Reveal>
        <Reveal variant="rise" delay={0.3}>
          <p className="mt-4 text-base sm:text-lg text-charcoal-light font-light max-w-2xl mx-auto leading-relaxed">
            Reach VK Perfumes by email, phone or WhatsApp.
          </p>
        </Reveal>
      </section>

      {/* Contact details */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-champagne/80 shadow-luxury space-y-6">
              <div className="flex items-center gap-3">
                <img loading="lazy" decoding="async"
                  src={COMPANY_INFO.monogramAsset}
                  alt="VK Perfumes Monogram"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal">{COMPANY_INFO.name}</h3>
                  <p className="text-[10px] text-gold uppercase tracking-widest">Tamil Nadu, India</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-charcoal-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-charcoal block">Maison Headquarters & Stills:</strong>
                    <span>{COMPANY_INFO.location.distillationFacilities}</span>
                    <span className="block">{COMPANY_INFO.location.headquarters}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-charcoal block">Email:</strong>
                    <a href={`mailto:${COMPANY_INFO.contact.email}`} className="text-charcoal hover:text-gold transition-colors">
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-charcoal block">Phone:</strong>
                    <a href={`tel:${COMPANY_INFO.contact.supportPhone.replace(/\s/g, '')}`} className="text-charcoal hover:text-gold transition-colors">
                      {COMPANY_INFO.contact.supportPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-charcoal block">Laboratory Office Hours:</strong>
                    <span>{COMPANY_INFO.contact.businessHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-champagne/40">
                <a
                  href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent('Hello VK Perfumes')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-botanical/15 text-botanical-dark hover:bg-botanical/25 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Tamil Nadu Corridor Map Callout */}
            <div className="bg-[#001442] text-ivory-100 rounded-3xl p-8 border border-brand-aqua/35 shadow-luxury space-y-3">
              <span className="text-xs uppercase tracking-widest font-semibold text-brand-goldLight">Regional Presence</span>
              <h4 className="text-xl font-serif font-medium text-ivory-100">The Coromandel Scent Corridor</h4>
              <p className="text-xs text-ivory-300 font-light leading-relaxed">
                Direct road and freight connectivity between our distillation facilities and the major shipping ports of Chennai and Tuticorin for seamless international export.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
