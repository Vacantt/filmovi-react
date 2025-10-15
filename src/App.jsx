import { useState } from 'react' // React hook za čuvanje stanja u funkcionalnim komponentama
import FilmTable from "./components/FilmTable";
import FilmForm from "./components/FilmForm";
import TopFilms from "./components/TopFilms";

function App() {
  // films - niz objekata koji predstavlja sve filmove u aplikaciji
  // setFilms - funkcija koja služi da menja stanje films
  const [films, setFilms] = useState([
    {
      id: 1,
      naziv: "Raiders of the Lost Ark",
      ocena: 4.2,
      reziser: "Stiven Spilberg",
      trajanje: "135",
      is3D: false,
      slika: "https://upload.wikimedia.org/wikipedia/en/a/a6/Raiders_of_the_Lost_Ark_Theatrical_Poster.jpg",
    },
    {
      id: 2,
      naziv: "Avatar",
      ocena: 3.7,
      reziser: "Džejms Kameron",
      trajanje: "162",
      is3D: true,
      slika: "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg",
    },
    {
      id: 3,
      naziv: "The Matrix",
      ocena: 4.2,
      reziser: "Sestre Vačauski",
      trajanje: "136",
      is3D: false,
      slika: "https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png"
    },
    {
      id: 4,
      naziv: "Superman",
      ocena: 3.9,
      reziser: "Džejms Gan",
      trajanje: "129",
      is3D: true,
      slika: "https://upload.wikimedia.org/wikipedia/en/3/32/Superman_%282025_film%29_poster.jpg"
    },
    {
      id: 5,
      naziv: "The SpongeBob SquarePants Movie",
      ocena: 3.9,
      reziser: "Stiven Hilenburg",
      trajanje: "87",
      is3D: true,
      slika: "https://upload.wikimedia.org/wikipedia/en/3/31/The_SpongeBob_SquarePants_Movie_poster.jpg"
    }
  ]);

  // Kreira novi niz filmova koji uključuje sve prethodne filmove (...films) i novi film
  // Novi film dobija id generisan pomoću Date.now()
  const addFilm = (film) => {
    setFilms([...films, {...film, id: Date.now()}]);
  };

  // films.map - prolazi kroz sve filmove
  // Ako je film.id jednak id koji želimo da izmenimo, vraća se novi objekat updatedFilm sa istim id
  // Ostali filmovi ostaju nepromenjeni
  const updateFilm = (id, updatedFilm) => {
    setFilms(films.map((film) => (film.id === id ? {...updatedFilm, id} : film)));
  };

  // Filter prolazi kroz sve filmove i zadržava samo one čiji id nije jednak prosleđenom id
  // Na taj način, film sa tim id se efektivno briše iz niza
  const deleteFilm = (id) => {
    setFilms(films.filter((film) => film.id !== id));
  };

  // Na početku je null pošto nije ništa izabrano
  const [selectedFilm, setSelectedFilm] = useState(null);

  return (
    <div style={{ padding: "20px"}}>
      <h1>Marko Rufić NRT 84-22</h1>
      <FilmForm addFilm={addFilm} updateFilm={updateFilm} selectedFilm={selectedFilm} setSelectedFilm={setSelectedFilm} />
      <FilmTable films={films} deleteFilm={deleteFilm} setSelectedFilm={setSelectedFilm}/>
      <TopFilms films={films} />
    </div>
  )
}

export default App
