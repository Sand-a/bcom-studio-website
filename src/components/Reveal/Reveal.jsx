import { motion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Fades and slides its content up when it scrolls into view.
 * Usage: <Reveal as="p" delay={0.1}>Text</Reveal>
 */
function Reveal({ as = 'div', children, delay = 0, y = 40, className, ...rest }) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export default Reveal;
