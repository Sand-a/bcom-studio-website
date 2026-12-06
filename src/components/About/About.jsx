import AnimatedHeading from '../AnimatedHeading/AnimatedHeading';
import Reveal from '../Reveal/Reveal';
import { aboutData } from '../../datas/homeData';
import './About.css';

function About() {
  const { lead } = aboutData;

  return (
    <section className="section section--dark about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <div className="about__heading">
            <Reveal as="p" className="eyebrow">
              {aboutData.eyebrow}
            </Reveal>
            <AnimatedHeading id="about-title" lines={aboutData.titleLines} className="heading--xl about__title section-title" />
          </div>

          <div className="about__text">
            <Reveal as="p" className="about__lead">
              {lead.before}
              <strong>{lead.highlight}</strong>
              {lead.after}
            </Reveal>
            {aboutData.paragraphs.map((paragraph, i) => (
              <Reveal as="p" key={paragraph} delay={0.1 * (i + 1)}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>

        <ul className="about__stats">
          {aboutData.stats.map((stat, i) => (
            <Reveal as="li" className="about__stat" key={stat.label} delay={0.12 * i}>
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;
