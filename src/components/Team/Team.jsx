import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import AnimatedHeading from '../AnimatedHeading/AnimatedHeading';
import Reveal from '../Reveal/Reveal';
import { teamData } from '../../datas/homeData';
import team1000 from '../../assets/images/team-1000.jpg';
import team1800 from '../../assets/images/team-1800.jpg';
import './Team.css';

const EASE = [0.22, 1, 0.36, 1];

function Team() {
  const heroRef = useRef(null);

  // Photo drifts slightly behind the text while scrolling
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <section className="section section--light team" id="team" aria-labelledby="team-title">
      {/* Upper area: full-width photo with the heading and intro over it */}
      <div className="team__hero" ref={heroRef}>
        <motion.figure
          className="team__figure"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          <motion.img
            src={team1800}
            srcSet={`${team1000} 1000w, ${team1800} 1800w`}
            sizes="(max-width: 699px) 250vw, 100vw"
            alt={teamData.image.alt}
            loading="lazy"
            width="1800"
            height="1161"
            style={{ y: imageY }}
          />
        </motion.figure>

        <div className="container team__header">
          <div>
            <Reveal as="p" className="eyebrow">
              {teamData.eyebrow}
            </Reveal>
            <AnimatedHeading id="team-title" lines={[teamData.title]} className="team__title section-title" />
          </div>
          <Reveal as="p" className="team__intro" delay={0.15}>
            {teamData.intro}
          </Reveal>
        </div>
      </div>

      <div className="container">
        <div className="team__content">
          <Reveal as="p" className="team__story">
            {teamData.story}
          </Reveal>

          {teamData.founders.map((founder, i) => (
            <Reveal as="article" className="team__founder" key={founder.name} delay={0.12 * (i + 1)}>
              <h3 className="team__name">{founder.name}</h3>
              <p className="team__role">{founder.role}</p>
              <p className="team__bio">{founder.bio}</p>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="team__closing">
          <strong>{teamData.closing.highlight}</strong>
          {teamData.closing.text}
        </Reveal>
      </div>
    </section>
  );
}

export default Team;
