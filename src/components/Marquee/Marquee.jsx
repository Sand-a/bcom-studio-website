import Icon from '../Icon/Icon';
import './Marquee.css';

// Infinite scrolling band of words. The list is rendered twice for a seamless loop.
function Marquee({ items }) {
  return (
    <div className="marquee">
      <div className="marquee__band">
        <p className="sr-only">{items.join(', ')}</p>
        <div className="marquee__track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul className="marquee__group" key={copy}>
              {items.map((item) => (
                <li className="marquee__item" key={item}>
                  {item}
                  <Icon name="asterisk" className="marquee__icon" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Marquee;
