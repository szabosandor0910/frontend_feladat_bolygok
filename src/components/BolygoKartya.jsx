import '../css/BolygoKartya.css'

function BolygoKartya({adat}){
    
    return (
        <div className='bolygo-kartya'>
            <img src={adat.kepUrl} alt={adat.nev} className="bolygo-kep" />

            <div className="bolygo-tartalom">
                <span className="bolygo-tipus">{adat.tipus}</span>
                <h2 className='bolygo-nev'>{adat.nev}</h2>
                <p className='bolygo-leiras'>{adat.leiras}</p>

                <div className="bolygo-adatok">
                    <span>Átmérő: {adat.atmero} km</span>
                    <span>Naptávolság: {adat.tavolsag} millió km</span>
                </div>
            </div>
        </div>
    )
}
export default BolygoKartya