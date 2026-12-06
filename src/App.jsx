import { MotionConfig } from 'motion/react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ScrollManager from './components/ScrollManager/ScrollManager';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    // reducedMotion="user" respects the visitor's "reduce motion" system setting
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <AppRoutes />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
