import { AnimatePresence, motion } from 'motion/react';
import Icon from '../Icon/Icon';
import './ServiceItem.css';

const EASE = [0.22, 1, 0.36, 1];

// One row of the services accordion
function ServiceItem({ service, index, isOpen, onToggle }) {
  const triggerId = `service-trigger-${service.id}`;
  const panelId = `service-panel-${service.id}`;
  const number = String(index + 1).padStart(2, '0');

  return (
    <div className={`service-item ${isOpen ? 'service-item--open' : ''}`.trim()}>
      <h3 className="service-item__heading">
        <button
          type="button"
          id={triggerId}
          className="service-item__trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="service-item__number">{number}</span>
          <span className="service-item__name">{service.name}</span>
          <span className="service-item__icon" aria-hidden="true">
            <Icon name="plus" />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            className="service-item__panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="service-item__content">
              <p className="service-item__tagline">{service.tagline}</p>
              <p className="service-item__description">{service.description}</p>
              <ul className="service-item__tags" aria-label={`${service.name} services`}>
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ServiceItem;
