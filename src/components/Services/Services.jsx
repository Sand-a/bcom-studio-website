import { useState } from 'react';
import AnimatedHeading from '../AnimatedHeading/AnimatedHeading';
import Reveal from '../Reveal/Reveal';
import ConnectButton from '../ConnectButton/ConnectButton';
import ServiceItem from '../ServiceItem/ServiceItem';
import { services, servicesIntro } from '../../datas/servicesData';
import './Services.css';

function Services() {
  // First service is open by default; clicking an open one closes it
  const [openId, setOpenId] = useState(services[0].id);

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <section className="section section--dark services" id="services" aria-labelledby="services-title">
      <div className="container services__grid">
        <div className="services__intro">
          <Reveal as="p" className="eyebrow">
            {servicesIntro.eyebrow}
          </Reveal>
          <AnimatedHeading
            id="services-title"
            lines={servicesIntro.titleLines}
            className="heading--xl section-title"
            accentLast
          />
          <Reveal as="p" className="services__text" delay={0.2}>
            {servicesIntro.text}
          </Reveal>
          <Reveal delay={0.3}>
            <ConnectButton label="Start a project" icon="arrow-right" />
          </Reveal>
        </div>

        <ul className="services__list">
          {services.map((service, index) => (
            <Reveal as="li" key={service.id} delay={0.08 * index}>
              <ServiceItem
                service={service}
                index={index}
                isOpen={openId === service.id}
                onToggle={() => toggle(service.id)}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
