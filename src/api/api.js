export async function bolygokLekerese() {
    try{
        const valasz = await fetch('http://localhost:5000/api/bolygok')
        if(!valasz.ok){
            throw new Error('Hibás lekérdezés!')
        }

        return await valasz.json();
    }catch{
        const valasz = await fetch('/Bolygok.json');
        const adat = await valasz.json();
        return adat;
    }
}
