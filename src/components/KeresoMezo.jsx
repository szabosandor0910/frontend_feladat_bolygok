import '../css/KeresoMezo.css';

const KeresoIkon = () => (
  <svg viewBox="0 0 24 24" className="kereso-ikon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

function KeresoMezo({ keresoFuggveny }) {
  return (
    <div className="kereso-tarto">
      <input
        type="text"
        className="kereso-mezo"
        placeholder="Bolygó keresése..."
        onChange={(e) => keresoFuggveny(e.target.value)}
      />
      <KeresoIkon />
    </div>
  );
}

export default KeresoMezo;
