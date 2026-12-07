import BolygoKartya from "./BolygoKartya";

function BolygoLista({ lista }) {

  return (
    <div className='bolygo-lista'>
      {
        lista.map((bolygo)=>(
          <BolygoKartya adat={bolygo} key={bolygo.id} />
        ))
      }
    </div>
  );
}

export default BolygoLista;
