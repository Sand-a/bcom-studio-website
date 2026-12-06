import Button from '../Button/Button';
import { useScrollToSection } from '../../hooks/useScrollToSection';

// "Let's Connect" button: smoothly scrolls to the Connect section on the homepage.
function ConnectButton({ label = 'Let’s connect', variant = 'primary', icon, className }) {
  const scrollToSection = useScrollToSection();

  const handleClick = (event) => {
    event.preventDefault();
    scrollToSection('connect');
  };

  return (
    <Button
      href="/#connect"
      onClick={handleClick}
      variant={variant}
      icon={icon}
      className={className}
    >
      {label}
    </Button>
  );
}

export default ConnectButton;
