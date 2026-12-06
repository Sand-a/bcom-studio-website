import AnimatedHeading from '../AnimatedHeading/AnimatedHeading';
import Reveal from '../Reveal/Reveal';
import ContactForm from '../ContactForm/ContactForm';
import Icon from '../Icon/Icon';
import { contactData } from '../../datas/contactData';
import { siteInfo } from '../../datas/siteData';
import './Contact.css';

// "Let's Connect" section — target of every Let's Connect button
function Contact() {
  return (
    <section className="section section--light contact" id="connect" aria-labelledby="connect-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Reveal as="p" className="eyebrow">
            {contactData.eyebrow}
          </Reveal>
          <AnimatedHeading id="connect-title" lines={contactData.titleLines} className="contact__title section-title" />
          <Reveal as="p" className="contact__text" delay={0.2}>
            {contactData.text}
          </Reveal>
          <Reveal className="contact__email-block" delay={0.3}>
            <span className="contact__email-label">{contactData.emailLabel}</span>
            <a className="contact__email" href={`mailto:${siteInfo.email}`}>
              {siteInfo.email}
              <Icon name="arrow-up-right" />
            </a>
          </Reveal>
        </div>

        <Reveal className="contact__form-wrapper" delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
