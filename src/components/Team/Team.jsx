import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import AnimatedHeading from '../AnimatedHeading/AnimatedHeading';
import Reveal from '../Reveal/Reveal';
import { teamData } from '../../datas/homeData';
import team1000 from '../../assets/images/team-1000.jpg';
import team1800 from '../../assets/images/team-1800.jpg';
import './Team.css';

const EASE = [0.22, 1, 0.36, 1];
const PANEL_ID = 'team-founders';

function Team() {
  const heroRef = useRef(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const returnFocus = useRef(false);

  // Photo drifts slightly behind the text while scrolling
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  const open = () => {
    setIsOpen(true);
    // Once the panel starts opening, bring the founders into view
    setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const close = () => {
    returnFocus.current = true;
    setIsOpen(false);
  };

  // Once the panel has finished collapsing, return to the "More about" link
  // so the visitor keeps their place (scrolling during the collapse gets cancelled)
  const handleCollapsed = () => {
    if (!returnFocus.current) return;
    returnFocus.current = false;
    toggleRef.current?.focus({ preventScroll: true });
    toggleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section className="section section--light team" id="team" aria-labelledby="team-title">
      {/* Upper area: full-width photo with the heading and text over it */}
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

          <div className="team__text">
            <Reveal as="p" className="team__intro" delay={0.15}>
              {teamData.intro}
            </Reveal>
            <Reveal as="p" className="team__story" delay={0.25}>
              {teamData.story}
            </Reveal>
            {/* Hidden while the panel is open: "Close" takes over at the bottom */}
            <Reveal delay={0.35} hidden={isOpen}>
              <button
                type="button"
                ref={toggleRef}
                className="team__link"
                aria-expanded={isOpen}
                aria-controls={PANEL_ID}
                onClick={open}
              >
                {teamData.moreLabel}
              </button>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Founders' biographies and closing statement, collapsed by default */}
      <AnimatePresence initial={false} onExitComplete={handleCollapsed}>
        {isOpen && (
          <motion.div
            id={PANEL_ID}
            ref={panelRef}
            className="team__panel"
            role="region"
            aria-label={teamData.moreLabel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="container team__panel-inner">
              <div className="team__content">
                {teamData.founders.map((founder) => (
                  <article className="team__founder" key={founder.name}>
                    <h3 className="team__name">{founder.name}</h3>
                    <p className="team__role">{founder.role}</p>
                    <p className="team__bio">{founder.bio}</p>
                  </article>
                ))}
              </div>

              <p className="team__closing">
                <strong>{teamData.closing.highlight}</strong>
                {teamData.closing.text}
              </p>

              <button
                type="button"
                className="team__link team__link--close"
                aria-controls={PANEL_ID}
                onClick={close}
              >
                {teamData.closeLabel}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Team;
