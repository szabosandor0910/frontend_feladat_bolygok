import { useEffect, useState } from 'react'
import './App.css'
import Fejlec from './components/Fejlec'
import Bevezeto from './components/Bevezeto'
import BolygoLista from './components/BolygoLista'
import Lablec from './components/Lablec'
import { bolygokLekerese } from './api/api'

function App() {
  const [keresett, setKeresett] = useState('');
  const [szurve, setSzurve] = useState(false);
  const [szurtBolygok, setSzurtBolygok] = useState([]);
  const [bolygok, setBolygok] = useState([])

  useEffect(()=>{
    async function betoltes() {
      const adatok = await bolygokLekerese();
      setBolygok(adatok);
    }
    betoltes()
  }, [])

    useEffect(()=>{
      if(keresett !== ''){
        setSzurve(true)
        setSzurtBolygok(
          bolygok.filter((b)=> b.nev.toLowerCase().includes(keresett.toLowerCase()))
        )
      }else{
        setSzurve(false)
      }

    }, [keresett])


  return (
    <div className="oldal-tarto">
      <Fejlec keresoFuggveny={setKeresett} />
      <Bevezeto osszes={bolygok.length} />
    
      <main className="fo-tartalom">
        {szurve ? (
          <BolygoLista lista={szurtBolygok} />
        ) : (
          <BolygoLista lista={bolygok} />
        )}
      </main>

      <Lablec />
    </div>
  )
}

export default App
