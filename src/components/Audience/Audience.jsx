import AnimatedHeading from '../AnimatedHeading/AnimatedHeading';
import Reveal from '../Reveal/Reveal';
import ConnectButton from '../ConnectButton/ConnectButton';
import Icon from '../Icon/Icon';
import { audienceData } from '../../datas/homeData';
import './Audience.css';

function Audience() {
  return (
    <section className="section section--grey audience" id="audience" aria-labelledby="audience-title">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          {audienceData.eyebrow}
        </Reveal>
        <AnimatedHeading id="audience-title" lines={audienceData.titleLines} className="heading--xl section-title" />

        <div className="audience__grid">
          <Reveal as="h3" className="audience__list-title">
            {audienceData.listTitle}
          </Reveal>

          <ul className="audience__list">
            {audienceData.items.map((item, i) => (
              <Reveal as="li" className="audience__item" key={item} delay={0.08 * i}>
                <span className="audience__check" aria-hidden="true">
                  <Icon name="check" />
                </span>
                <span>{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="audience__cta">
          <p className="audience__cta-text">{audienceData.closing}</p>
          <ConnectButton icon="arrow-right" />
        </Reveal>
      </div>
    </section>
  );
}

export default Audience;
