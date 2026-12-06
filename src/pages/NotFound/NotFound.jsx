import Button from '../../components/Button/Button';
import { usePageMeta } from '../../hooks/usePageMeta';
import { pageMeta } from '../../datas/siteData';
import './NotFound.css';

function NotFound() {
  usePageMeta(pageMeta.notFound);

  return (
    <section className="section section--light not-found" aria-labelledby="not-found-title">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1 id="not-found-title" className="heading not-found__title">
          Lost the
          <br />
          brief?
        </h1>
        <p className="not-found__text">This page doesn’t exist, but your brand story still can.</p>
        <Button to="/" variant="dark" icon="arrow-right">
          Back to home
        </Button>
      </div>
    </section>
  );
}

export default NotFound;
