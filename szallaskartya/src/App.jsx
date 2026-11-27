import './App.css'
import Szallaskartya from './components/Szallaskartya.jsx'
import Varos from './components/Varos.jsx'

function App() {
  const SZALLASOK = [ { id: 1, nev: "Hotel Balaton Panoráma", varos: "Siófok", ar: 32900, kedvezmeny: 15, szabad: 4, csillag: 4, ertekeles: 8.7 }, { id: 2, nev: "Napfény Apartman", varos: "Siófok", ar: 18900, kedvezmeny: 0, szabad: 0, csillag: 3, ertekeles: 7.9 }, { id: 3, nev: "Kék Hullám Panzió", varos: "Siófok", ar: 14900, kedvezmeny: 30, szabad: 2, csillag: 2, ertekeles: 8.2 }, { id: 4, nev: "Mecsek Hotel", varos: "Pécs", ar: 27500, kedvezmeny: 0, szabad: 6, csillag: 4, ertekeles: 9.1 }, { id: 5, nev: "Zsolnay Vendégház", varos: "Pécs", ar: 16900, kedvezmeny: 10, szabad: 1, csillag: 3, ertekeles: 9.4 }, { id: 6, nev: "Dobó Szálló", varos: "Eger", ar: 21900, kedvezmeny: 0, szabad: 0, csillag: 3, ertekeles: 8.0 }, { id: 7, nev: "Bikavér Wellness Hotel", varos: "Eger", ar: 45900, kedvezmeny: 25, szabad: 9, csillag: 5, ertekeles: 9.0 }, { id: 8, nev: "Rába Part Hotel", varos: "Győr", ar: 24900, kedvezmeny: 0, szabad: 4, csillag: 4, ertekeles: 8.5 }, { id: 9, nev: "Ifjúsági Szálló", varos: "Győr", ar: 10900, kedvezmeny: 0, szabad: 12, csillag: 1, ertekeles: 6.8 }, ]
  const VAROSOK = [...new Set(SZALLASOK.map((t) => t.varos))].sort((a, b) => a.localeCompare(b, "hu"));
  const szalasdb= SZALLASOK.length;
  const lastminute=SZALLASOK.filter(a=>a.kedvezmeny>0).length;
  const telthaz = SZALLASOK.filter(a=>a.szabad===0).length;
  const atlagertekeles= SZALLASOK.reduce((osszege,a)=> osszege+a.ertekeles,0)/szalasdb;

  //  const legolcsobb = SZALLASOK.reduce((min, akt) => {
  //    const minAr = round(min.ar, min.kedvezmeny);
  //    const aktAr = round(akt.ar, akt.kedvezmeny);
  //    return aktAr < minAr ? akt : min;
  //  });


  return (
    <>
      <main>
        <h1>Szálláskártya</h1>
        <div>
          <p><strong>{szalasdb}szállás . {lastminute} last minute . {telthaz} telt ház</strong></p>
          <p>Átlagos értékelés:{atlagertekeles.toFixed(1)}</p>
          
        </div>
        {VAROSOK.map((varos)=> {
          const szalashelyek= SZALLASOK.filter(a=>a.varos ===varos)
          return(
            <Varos key={varos} nev={varos} db={szalashelyek.length} >
              {
              szalashelyek.map((szallas)=><Szallaskartya key={szallas.id} {...szallas}/>
            )}
            </Varos>
  
          )
          })
        }
      </main>
    </>
  )
}

export default App
