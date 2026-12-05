import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { PageBackground } from '../components/animations/PageBackground';
import { Reveal } from '../components/animations/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FragranceBottle } from '../components/fragrance/FragranceBottle';
import { FRAGRANCES } from '../data/fragrances';

export const UpcomingLaunch: React.FC = () => {
  const [activeBottleIndex, setActiveBottleIndex] = useState(0);

  const activeFragrance = FRAGRANCES[activeBottleIndex];

  return (
    <div className="pt-28 pb-24 overflow-hidden bg-ivory-100">
      <SEO
        title="Exclusive Tamil Nadu Fragrance Launch Showcase 2026"
        description="Preview the official launch of VK Perfumes' five signature fragrance flacons in Tamil Nadu. Planned showcase locations include Chennai, Coimbatore, and Madurai."
      />

      <PageBackground variant="launch" />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 text-center">
        <Reveal variant="compass-pop" delay={0.14}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-champagne text-xs uppercase tracking-widest font-semibold text-gold mb-4 shadow-2xs">
            <Calendar className="w-3.5 h-3.5" />
            <span>Exclusive Tamil Nadu Pre-Launch Showcase</span>
          </div>
        </Reveal>
        <Reveal variant="rise" delay={0.22}>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-charcoal font-normal tracking-tight">
            A Sovereign Olfactory Premiere
          </h1>
        </Reveal>
        <Reveal variant="rise" delay={0.3}>
          <p className="mt-4 text-base sm:text-lg text-charcoal-light font-light max-w-2xl mx-auto leading-relaxed">
            Five distinct flacons. Five tributes to Indian botanical terroir. Introducing our signature collections in preview across Tamil Nadu.
          </p>
        </Reveal>
      </section>

      {/* Interactive 5-Bottle Cinematic Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-champagne/80 shadow-luxury grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: 3D Bottle Visualizer with Custom Silhouette */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-h-[360px] sm:min-h-[440px]">
            <div
              className="absolute w-96 h-96 rounded-full opacity-40 pointer-events-none"
              style={{ background: `radial-gradient(circle closest-side, ${activeFragrance.colors.accent} 0%, transparent 100%)` }}
            />
            <FragranceBottle
              type={activeFragrance.visualType}
              size="xl"
              interactive={true}
            />
          </div>

          {/* Right Column: Bottle Story & Carousel Switcher */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-serif text-gold tracking-widest uppercase font-semibold">
                N° {activeFragrance.number} • {activeFragrance.subtitle}
              </span>
              <span>•</span>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-ivory-100 border border-champagne text-charcoal">
                {activeFragrance.category}
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-serif text-charcoal font-medium">
              {activeFragrance.name}
            </h3>

            <p className="text-sm italic font-serif text-gold-dark">
              "{activeFragrance.tagline}"
            </p>

            <p className="text-sm text-charcoal/80 font-light leading-relaxed">
              {activeFragrance.story}
            </p>

            <div className="p-4 rounded-xl bg-ivory-50 border border-champagne/60 text-xs">
              <strong className="text-charcoal">Tamil Nadu Terroir Inspiration: </strong>
              <span className="text-charcoal-light">{activeFragrance.regionalHeritage}</span>
            </div>

            {/* Carousel Navigation Tabs */}
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-charcoal-light block mb-2">
                Select Showcase Flacon:
              </span>
              <div className="flex flex-wrap gap-2">
                {FRAGRANCES.map((f, idx) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveBottleIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      activeBottleIndex === idx
                        ? 'bg-charcoal text-ivory-100 shadow-sm'
                        : 'bg-ivory-100 text-charcoal-light hover:text-charcoal hover:bg-ivory-200'
                    }`}
                  >
                    N° {f.number} • {f.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                to={`/fragrances/${activeFragrance.slug}`}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-charcoal hover:text-gold transition-colors"
              >
                <span>Read Full Olfactory Breakdown for {activeFragrance.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Launch Positioning */}
      <section className="py-20 bg-white border-y border-champagne/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Regional Footprint"
            title="Tamil Nadu Launch Experience Centers"
            subtitle="Planned olfactive previews across key cultural corridors."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                city: 'Chennai',
                venue: 'Private Olfactive Salon',
                focus: 'Flagship preview exhibition and press presentations.'
              },
              {
                city: 'Coimbatore',
                venue: 'Western Ghats Botanical Pavilion',
                focus: 'Boutique hospitality pairings and botanical displays.'
              },
              {
                city: 'Madurai',
                venue: 'Heritage Malligai Sanctuary',
                focus: 'Celebration of Sambac Jasmine growers and floral distillation origins.'
              }
            ].map((loc, i) => (
              <div key={i} className="p-6 rounded-2xl bg-ivory-50 border border-champagne/60 space-y-3">
                <div className="flex items-center gap-2 text-gold">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider font-semibold">{loc.city}</span>
                </div>
                <h4 className="text-base font-serif font-semibold text-charcoal">{loc.venue}</h4>
                <p className="text-xs text-charcoal-light font-light leading-relaxed">{loc.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
