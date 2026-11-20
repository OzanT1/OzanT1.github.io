import { ArrowDown, ArrowUpRight } from 'lucide-react';
import portrait from '@/assets/ozan-utku-yilmaz.webp';
import { useLanguage } from '@/i18n/LanguageContext';

export default function HeroSection() {
  const { copy: { hero: copy } } = useLanguage();
  return (
    <section className="hero page-width" aria-labelledby="intro-heading">
      <div className="hero-copy">
        <h1 id="intro-heading">Ozan Utku Yılmaz</h1>
        <p className="hero-role">{copy.role}</p>
        <p className="hero-location">{copy.location}</p>
        <p className="hero-intro">{copy.intro}</p>
        <div className="hero-links">
          <a className="text-link" href="#projects">
            {copy.work}<ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="text-link" href="https://github.com/OzanT1" target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <img src={portrait} alt={copy.portraitAlt} width="720" height="960" fetchPriority="high" />
      </div>
    </section>
  );
}
