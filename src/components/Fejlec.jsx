import '../css/Fejlec.css';
import KeresoMezo from './KeresoMezo';
import '../exam.css';

const ProfilIkon = () => (
  <svg viewBox="0 0 24 24" className="profil-ikon" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
  </svg>
);

function Fejlec({ keresoFuggveny }) {
  return (
    <header className="oldal-fejlec">

      <div className="fejlec-logo">
        <h1 className="fejlec-cim">NAPRENDSZER ATLASZ</h1>
      </div>

      <nav className="fejlec-menu">
        <a href="#bolygok" className="menu-link aktiv">Bolygók</a>
        <a href="#holdak" className="menu-link">Holdak</a>
        <a href="#urszondak" className="menu-link">Űrszondák</a>
        <a href="#csillagterkep" className="menu-link">Csillagtérkép</a>
        <a href="#idovonal" className="menu-link">Idővonal</a>
      </nav>

      <div className="fejlec-jobb">
        <KeresoMezo keresoFuggveny={keresoFuggveny} />
        <ProfilIkon />
      </div>

    </header>
  );
}

export default Fejlec;
