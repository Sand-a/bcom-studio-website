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
      {/* The entrance animations of the image, intro and badge live in Hero.css */}
      <motion.div className="hero__media" style={{ y: imageY }}>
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
          <div className="hero__intro">
            <p>
              {intro.before}
              <strong>{intro.highlight}</strong>
              {intro.after}
            </p>
            <Button href={`#${heroData.cta.target}`} onClick={goToServices} variant="dark" icon="arrow-down">
              {heroData.cta.label}
            </Button>
          </div>

          <a
            href={`#${heroData.cta.target}`}
            onClick={goToServices}
            className="hero__badge"
            aria-label="Scroll to our services"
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
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
