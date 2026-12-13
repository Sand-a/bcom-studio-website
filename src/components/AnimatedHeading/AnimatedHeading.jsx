import { motion } from 'motion/react';
import './AnimatedHeading.css';

const EASE = [0.22, 1, 0.36, 1];

const headingVariants = {
  hidden: {},
  visible: {},
};

// Each line slides up from behind a mask, one after the other
const lineVariants = {
  hidden: { y: '110%' },
  visible: (i) => ({
    y: '0%',
    transition: { duration: 1.1, ease: EASE, delay: i * 0.12 },
  }),
};

// Lime marker that sweeps behind the highlighted word
const markerVariants = {
  hidden: { scaleX: 0 },
  visible: (i) => ({
    scaleX: 1,
    transition: { duration: 0.9, ease: EASE, delay: i * 0.12 + 0.7 },
  }),
};

/**
 * Big uppercase heading revealed line by line.
 * - lines: array of strings, one per line
 * - highlight: optional word that gets a lime marker
 * - accentLast: colors the last line in lime
 * - onMount: animate immediately (for the hero) instead of on scroll.
 *   This reveal is pure CSS, so it starts before the JavaScript has loaded.
 */
function AnimatedHeading({
  as = 'h2',
  lines,
  highlight,
  accentLast = false,
  onMount = false,
  className = '',
  id,
  ...rest
}) {
  const Tag = onMount ? as : motion[as];
  const Span = onMount ? 'span' : motion.span;
  const animation = (variants, i) => (onMount ? {} : { variants, custom: i });
  const reveal = onMount
    ? {}
    : {
        variants: headingVariants,
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.4 },
      };

  // A full stop at the end of a line gets its own span, so CSS can hide it on desktop
  const withStop = (text) =>
    text.endsWith('.') ? (
      <>
        {text.slice(0, -1)}
        <span className="heading-stop">.</span>
      </>
    ) : (
      text
    );

  const renderLine = (line, i) => {
    if (!highlight || !line.includes(highlight)) return withStop(line);

    const [before, after] = line.split(highlight);
    return (
      <>
        {before}
        <span className="animated-heading__highlight">
          <Span
            className="animated-heading__marker"
            {...animation(markerVariants, i)}
            aria-hidden="true"
          />
          <span className="animated-heading__highlight-text">{withStop(highlight)}</span>
        </span>
        {withStop(after)}
      </>
    );
  };

  return (
    <Tag
      id={id}
      className={`heading animated-heading ${onMount ? 'animated-heading--on-mount' : ''} ${className}`.trim()}
      {...reveal}
      {...rest}
    >
      {lines.map((line, i) => (
        <span className="animated-heading__line" key={line}>
          <Span
            className={`animated-heading__inner ${
              accentLast && i === lines.length - 1 ? 'text-lime' : ''
            }`.trim()}
            {...animation(lineVariants, i)}
          >
            {renderLine(line, i)}
          </Span>
          {/* Space keeps words separate for screen readers and search engines */}{' '}
        </span>
      ))}
    </Tag>
  );
}

export default AnimatedHeading;
