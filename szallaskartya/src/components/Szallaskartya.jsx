import './Szallaskartya.css'


export default function Szallaskartya({nev, ar, kedvezmeny, szabad, csillag, ertekeles}){

    const csillagok = "★".repeat(csillag)

    return (
        <div className="kartya">
            <p className='lastminute'>{kedvezmeny>0?`Last Minute - ${kedvezmeny}%`:'\u00A0'}</p>
            <h3>{nev}</h3>
            <span>{csillagok}</span>
            <p>{ertekeles}</p>
            <p>{ar}</p>
            <p>{szabad}</p>
            <button>foglalás</button>
        </div>
    )

}