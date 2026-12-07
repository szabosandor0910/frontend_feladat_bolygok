import '../css/Bevezeto.css';

function Bevezeto({ osszes = 0 }) {
  return (
    <section className="bevezeto-szekcio">

      <div className="bevezeto-tartalom">
        <span className="bevezeto-alcim">Csillagászati gyűjtemény</span>
        <h2 className="bevezeto-focim">A Nap<br />családja.</h2>
        <p className="bevezeto-leiras">
          Ismerje meg a Naprendszer nyolc bolygóját! Minden bejegyzés tartalmazza a bolygó típusát,
          átmérőjét, a Naptól mért átlagos távolságát és legfontosabb érdekességeit.
        </p>
      </div>

      <div className="bevezeto-statisztika">
        <span className="statisztika-cim">Katalogizált bolygók</span>
        <span className="statisztika-szam">{osszes}</span>
      </div>

    </section>
  );
}

export default Bevezeto;
