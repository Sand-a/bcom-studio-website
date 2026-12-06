import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import './Button.css';

/**
 * Reusable button.
 * All buttons share one standard size (matching the hero "Our services" button).
 * - variant: "primary" (lime) or "dark" (navy)
 * - to: internal route (React Router) · href: anchor link · otherwise a <button>
 */
function Button({
  children,
  variant = 'primary',
  icon,
  to,
  href,
  type = 'button',
  className = '',
  ...rest
}) {
  const classes = `button button--${variant} ${className}`.trim();

  const content = (
    <>
      <span className="button__label">{children}</span>
      {icon && (
        <span className="button__icon">
          <Icon name={icon} />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...rest}>
      {content}
    </button>
  );
}

export default Button;
