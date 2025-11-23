import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import {useState} from "react";

function App() {

    const kursy = ['Programowanie w C#', 'Angular dla początkujących', 'Kurs Django']

    const [imieNazwisko, setImieNazwisko] = useState('')
    const [numerKursu, setNumerKursu] = useState(0)


    function przycisk1(e){
        e.preventDefault()
        const numer = parseInt(numerKursu) -1
            if(numer >0 && numer <= kursy.length ) {
                console.log(`Imie Nazwisko: ${imieNazwisko}`)
                console.log(`Wybrany kurs: ${kursy[numer]}`)
            }else{
                console.log(`Nieprawidłowy numer kursu`)
            }
    }


    return (
        <>

            <h2>Liczba kursów: {kursy.length}</h2>

            <ol>
                {kursy.map((kurs,index) => (
                    <li key={index}>{kurs}</li>
                ))}
            </ol>

            <form onSubmit={przycisk1}>
                <div className="form-group">
                    <label htmlFor="ImieNazwisko">Imie i nazwisko</label>
                    <input type="text"
                           className="form-control"
                           id="ImieNazwisko"
                           onChange={e => setImieNazwisko(e.target.value)}/>
                </div>
                <div className="form-group">
                    <label htmlFor="NumerKursu">Numer Kursu</label>
                    <input type="number"
                           className="form-control"
                           id="NumerKursu"
                           min="0"
                           max={kursy.length}
                           onChange={e =>setNumerKursu(e.target.value)} />
                </div>
                <button type="submit"
                        className="btn btn-primary"
                        id={"przycisk1"}>Zapisz do kursu</button>
            </form>
        </>
    )
}

export default App