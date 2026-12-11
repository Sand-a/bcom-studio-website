import { motion } from 'motion/react';
import Icon from '../Icon/Icon';
import { siteInfo, socialLinks, credits } from '../../datas/siteData';
import logoWhite from '../../assets/logos/bcom-logo-white.svg';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            {/* Logo smoothly scrolls back to the top of the page */}
            <a
              href="#top"
              className="footer__logo-link"
              aria-label="bcom Studio — back to top"
              onClick={(event) => {
                event.preventDefault();
                scrollToTop();
              }}
            >
              <img src={logoWhite} alt="bcom Studio logo" className="footer__logo" width="240" height="104" />
            </a>
            <p className="footer__tagline">{siteInfo.tagline}</p>
          </div>

          <div className="footer__contact">
            <p className="footer__label">Say hello</p>
            <a className="footer__email" href={`mailto:${siteInfo.email}`}>
              {siteInfo.email}
              <Icon name="arrow-up-right" />
            </a>
            <ul className="footer__socials">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`bcom Studio on ${social.label}`}
                    className="footer__social"
                  >
                    <Icon name={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.p
          className="footer__slogan"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="footer__asterisk" aria-hidden="true">
            <Icon name="asterisk" />
          </span>
          {siteInfo.slogan}
        </motion.p>

        <div className="footer__bottom">
          <p>
            © {year} bcom-studio · All rights reserved
          </p>
          <p>
            Design &amp; development by{' '}
            <a href={credits.href} target="_blank" rel="noopener noreferrer" className="footer__credit">
              {credits.label}
            </a>
          </p>
          <button type="button" className="footer__top-button" onClick={scrollToTop}>
            Back to top
            <Icon name="arrow-up" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
