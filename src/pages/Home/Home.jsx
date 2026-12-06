import Hero from '../../components/Hero/Hero';
import Marquee from '../../components/Marquee/Marquee';
import About from '../../components/About/About';
import Team from '../../components/Team/Team';
import Services from '../../components/Services/Services';
import Audience from '../../components/Audience/Audience';
import Contact from '../../components/Contact/Contact';
import { usePageMeta } from '../../hooks/usePageMeta';
import { pageMeta } from '../../datas/siteData';
import { marqueeItems } from '../../datas/homeData';
import './Home.css';

function Home() {
  usePageMeta(pageMeta.home);

  return (
    <div className="home">
      <Hero />
      <Marquee items={marqueeItems} />
      <About />
      <Team />
      <Services />
      <Audience />
      <Contact />
    </div>
  );
}

export default Home;
