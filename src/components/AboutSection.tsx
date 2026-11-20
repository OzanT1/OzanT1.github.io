import { useLanguage } from '@/i18n/LanguageContext';

export default function AboutSection() {
  const { copy: { about: copy } } = useLanguage();
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="page-width">
        <div className="about-layout">
          <div className="about-copy">
            <h2 id="about-heading">{copy.title}</h2>
            <p>{copy.intro}</p>
            <div className="education-note">
              <h3 className="eyebrow">{copy.education}</h3>
              <p><strong>{copy.degree}</strong><br />{copy.university}<br /><span>{copy.honors}</span></p>
            </div>
          </div>
          <div className="experience-list">
            <h3 className="eyebrow experience-label">{copy.experience}</h3>
            {copy.jobs.map(item => (
              <div className="experience-item" key={item.company}>
                <div><h4>{item.company}</h4><span>{item.date}</span></div>
                <p>{item.text}</p>
              </div>
            ))}
            <a className="text-link" href="https://www.linkedin.com/in/ozan-utku-y%C4%B1lmaz" target="_blank" rel="noopener noreferrer">{copy.linkedin}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
