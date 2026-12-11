import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import AnimatedHeading from '../AnimatedHeading/AnimatedHeading';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { heroData } from '../../datas/homeData';
import hero1000 from '../../assets/images/hero-1000.jpg';
import hero1920 from '../../assets/images/hero-1920.jpg';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];

function Hero() {
  const sectionRef = useRef(null);
  const scrollToSection = useScrollToSection();

  // Gentle parallax: background moves slower than the page
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  const goToServices = (event) => {
    event.preventDefault();
    scrollToSection(heroData.cta.target);
  };

  const { intro } = heroData;

  return (
    <section className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <motion.div
        className="hero__media"
        style={{ y: imageY }}
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
      >
        <img
          src={hero1920}
          srcSet={`${hero1000} 1000w, ${hero1920} 1920w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          width="1920"
          height="1280"
        />
      </motion.div>

      <motion.div className="container hero__inner" style={{ y: contentY }}>
        <AnimatedHeading
          as="h1"
          id="hero-title"
          lines={heroData.titleLines}
          highlight={heroData.highlight}
          className="hero__title"
          onMount
        />
        {/* change title cut in mobile.
            Only one real <h1> in the page source for search engines; this
            mobile/tablet version is announced as a level-1 heading instead */}
        <AnimatedHeading
          as="p"
          role="heading"
          aria-level="1"
          lines={['From', 'idea to', 'brand.']}
          highlight="brand."
          className="hero__title hero__title--mobile"
          onMount
        />

        <div className="hero__bottom">
          <motion.div
            className="hero__intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.6 }}
          >
            <p>
              {intro.before}
              <strong>{intro.highlight}</strong>
              {intro.after}
            </p>
            <Button href={`#${heroData.cta.target}`} onClick={goToServices} variant="dark" icon="arrow-down">
              {heroData.cta.label}
            </Button>
          </motion.div>

          <motion.a
            href={`#${heroData.cta.target}`}
            onClick={goToServices}
            className="hero__badge"
            aria-label="Scroll to our services"
            initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.8 }}
          >
            <svg className="hero__badge-text" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="hero-badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
              </defs>
              <text>
                <textPath href="#hero-badge-circle" textLength="474" lengthAdjust="spacing">
                  {heroData.badgeText}
                </textPath>
              </text>
            </svg>
            <span className="hero__badge-icon">
              <Icon name="arrow-down" />
            </span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
