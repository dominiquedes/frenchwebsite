import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import RegionSection from './components/RegionSection';
import Footer from './components/Footer';
import { regions } from './data/regions';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <div className="regions">
          {regions.map((region) => (
            <RegionSection key={region.id} region={region} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
