import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Work from './components/Work.jsx';
import Process from './components/Process.jsx';
import Pricing from './components/Pricing.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CaseStudyGoldenbookGo from './components/CaseStudyGoldenbookGo.jsx';
import CaseStudyOperia from './components/CaseStudyOperia.jsx';
import CaseStudyBoutiqueWebsites from './components/CaseStudyBoutiqueWebsites.jsx';
import CaseStudyCreativeEditorial from './components/CaseStudyCreativeEditorial.jsx';
import { useRoute } from './hooks/useRoute.jsx';

function Home() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <Work />
      <Process />
      <Pricing />
      <About />
      <Contact />
    </main>
  );
}

function CurrentPage() {
  const { path } = useRoute();
  if (path === '/work/goldenbook-go') return <CaseStudyGoldenbookGo />;
  if (path === '/work/operia') return <CaseStudyOperia />;
  if (path === '/work/boutique-websites') return <CaseStudyBoutiqueWebsites />;
  if (path === '/work/creative-editorial') return <CaseStudyCreativeEditorial />;
  return <Home />;
}

export default function App() {
  return (
    <>
      <Header />
      <CurrentPage />
      <Footer />
    </>
  );
}
