import '../css/Lablec.css';

const TavcsoIkon = () => (
  <svg viewBox="0 0 24 24" className="lablec-ikon" fill="currentColor">
    <path d="M21.9 3.6 20.4 2.1a1 1 0 0 0-1.4 0L6.3 9.8a1 1 0 0 0-.3 1.2l.4.9-3.7 1.6a1 1 0 0 0-.5 1.3l.6 1.4a1 1 0 0 0 1.3.5l3.7-1.6.4.9a1 1 0 0 0 1.4.4l2.2-1.3-2.3 6.2h2.1l2.1-5.6 2.1 5.6h2.1l-2.9-7.7 7-4.2a1 1 0 0 0 .2-1.5z"/>
  </svg>
);

const CsillagIkon = () => (
  <svg viewBox="0 0 24 24" className="lablec-ikon" fill="currentColor">
    <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.5 5.8 21.2l1.6-7L2 9.5l7.1-.6z"/>
  </svg>
);

const BolygoIkon = () => (
  <svg viewBox="0 0 24 24" className="lablec-ikon" fill="currentColor">
    <circle cx="12" cy="12" r="5" />
    <path d="M2.5 15.5c-.9 1.6-.8 2.8.3 3.3 2 .9 7.2-1 11.6-4.2 4.4-3.2 7.2-6.9 6.4-8.4-.4-.8-1.6-.9-3.3-.4l-.6 1.4c1.3-.4 2.1-.4 2.3 0 .5 1-2 4.1-5.9 6.9-3.9 2.8-8.3 4.5-9.5 3.9-.3-.2-.2-.9.4-1.9z"/>
  </svg>
);

function Lablec() {
  return (
    <footer className="oldal-lablec">

      <div className="lablec-racs">

        <div className="lablec-oszlop">
          <h4 className="lablec-marka">NAPRENDSZER ATLASZ</h4>
          <p className="lablec-leiras">
            Csillagászati ismeretterjesztő gyűjtemény diákoknak és érdeklődőknek.
            Az adatok a csillagászati szakirodalom átlagértékein alapulnak.
          </p>
        </div>

        <div className="lablec-oszlop">
          <h4 className="lablec-cim">FORRÁSOK</h4>
          <a href="#api" className="lablec-link">Atlasz API</a>
          <a href="#adatok" className="lablec-link">Adathasználat</a>
          <a href="#kepek" className="lablec-link">Képtár</a>
        </div>

        <div className="lablec-oszlop">
          <h4 className="lablec-cim">TÁMOGATÁS</h4>
          <a href="#segitseg" className="lablec-link">Súgó</a>
          <a href="#adatvedelem" className="lablec-link">Adatvédelem</a>
          <a href="#feltetelek" className="lablec-link">Felhasználási feltételek</a>
        </div>

        <div className="lablec-oszlop">
          <h4 className="lablec-cim">CSILLAGVIZSGÁLÓ</h4>
          <div className="lablec-info">
            Iskolai Csillagvizsgáló<br />
            Nyitva: péntek 19–22 óra<br />
            Távcsövek száma: 4
          </div>
          <div className="lablec-ikonsor">
            <TavcsoIkon />
            <CsillagIkon />
            <BolygoIkon />
          </div>
        </div>

      </div>

      <div className="lablec-also-sav">
        <span>© 2026 NAPRENDSZER ATLASZ. GYAKORLÓ VIZSGAFELADAT.</span>
      </div>

    </footer>
  );
}

export default Lablec;
