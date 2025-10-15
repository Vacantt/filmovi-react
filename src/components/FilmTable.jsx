// useState- React hook za čuvanje stanja u funkcionalnim komponentama
// useMemo - React hook koji kešira rezultat funkcije i ponovo računa samo ako se zavisnosti promene (ovde služi za filtriranje i sortiranje liste filmova)
import {useState, useMemo} from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton
} from "@mui/material"; // Material UI komponente
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

// Films - lista svih filmova
// deleteFilm - funkcija za brisanje filma
// setSelectedFilm - funkcija koja postavlja trenutno odabrani film za izmenu
function FilmTable({films, deleteFilm, setSelectedFilm}) {
  // filter - string koji korisnik unosi u polje za filtriranje
  // filterBy - po kojem polju će se vršiti fitlriranje
  const [filter, setFilter] = useState("");
  const [filterBy, setFilterBy] = useState("naziv");

  // Sortiranje po nazivu + filtriranje
  // useMemo čuva rezultat filtriranja i sortiranja dok se films, filter ili filterBy ne promene
  // filter - traži podudaranja u polju koje je izabrano
  // sort - sortiranje po nazivu filma
  const filteredFilms = useMemo(() => {
    return films
      .filter((film) => {
        const value = (film[filterBy] ?? "").toString().toLowerCase();
        return value.includes(filter.toLowerCase());
      })
      .sort((a, b) => a.naziv.localeCompare(b.naziv));
  }, [films, filter, filterBy]);

  return (
    <div style={{ marginTop: "20px"}}>
      <h2>Lista filmova</h2>

      {/* Select omogućava izbor po kojem polju filtrirati*/}
      {/* TextField je input gde korisnik unosi tekst koji se pretražuje */}
      <FormControl sx={{ minWidth: 120, marginRight: 2}}>
        <InputLabel sx={{color: "white"}}>Filtriraj po</InputLabel>
        <Select value={filterBy} onChange={(e) => setFilterBy(e.target.value)} label="Filteriraj po" sx={{ marginBottom: "15px", color: "white", ".MuiOutlinedInput-notchedOutline": {borderColor: "white"}, "&:hover .MuiOutlinedInput-notchedOutline": {borderColor: "white"}, "&.Mui-focused .MuiOutlinedInput-notchedOutline" : {borderColor: "white"}, svg: {color: "white"}}}>
          <MenuItem value="naziv">Naziv</MenuItem>
          <MenuItem value="reziser">Režiser</MenuItem>
          <MenuItem value="ocena">Ocena</MenuItem>
        </Select>
      </FormControl>

      <TextField label="Unesi filter" variant="outlined" size="small" value={filter} onChange={(e) => setFilter(e.target.value)} sx={{ marginBottom: "15px", input: {color: "white"}, "& .MuiInputLabel-root": {color:"white"}, "& .MuiOutlinedInput-root": {"& fieldset": { borderColor: "white"}, "&:hover fieldset": {borderColor: "white"}, "&.Mui-focused fieldset": {borderColor: "white"}}}} />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Naziv</TableCell>
              <TableCell>Ocena</TableCell>
              <TableCell>Režiser</TableCell>
              <TableCell>Trajanje</TableCell>
              <TableCell>3D</TableCell>
              <TableCell>Akcije</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredFilms.map((film) => (
              <TableRow key={film.id}>
                <TableCell>{film.naziv}</TableCell>
                <TableCell>{film.ocena}</TableCell>
                <TableCell>{film.reziser}</TableCell>
                <TableCell>{film.trajanje} min</TableCell>
                <TableCell>{film.is3D ? "Da" : "Ne"}</TableCell>
                <TableCell>
                  <IconButton onClick={() => setSelectedFilm(film)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => deleteFilm(film.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default FilmTable;