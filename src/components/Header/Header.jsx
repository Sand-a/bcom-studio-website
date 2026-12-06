import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ConnectButton from '../ConnectButton/ConnectButton';
import logoBlack from '../../assets/logos/bcom-logo-black.svg';
// import logoWhite from '../../assets/logos/bcom-logo-white.svg';
import './Header.css';

function Header() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;

      setIsScrolled(y > 40);
      // Hide while scrolling down, show again as soon as the visitor scrolls up
      setIsHidden(y > lastScrollY.current && y > 600);
      lastScrollY.current = y;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Clicking the logo on the homepage smoothly returns to the top
  const handleLogoClick = (event) => {
    if (pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const classes = ['header', isScrolled && 'header--scrolled', isHidden && 'header--hidden']
    .filter(Boolean)
    .join(' ');

  return (
    <header className={classes}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="bcom Studio — home" onClick={handleLogoClick}>
          {/* <img src={isScrolled ? logoWhite : logoBlack} alt="" width="92" height="40" /> */}
           <img src={logoBlack} alt="" width="92" height="40" />
        </Link>

        <ConnectButton />
      </div>
    </header>
  );
}

export default Header;
