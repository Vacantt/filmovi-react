// useState - React hook za čuvanje stanja u funkcionalnim komponentama
// useEffect - React hook koji omogućava izvođenje koda kada se nešto promeni
import { useState, useEffect } from "react";
import {
  TextField,
  Button,
  FormControlLabel,
  Checkbox
} from "@mui/material"; // Material UI komponente

// addFilm - funkcija koja dodaje novi film u listu
// updateFilm - funkcija koja menja postojeći film
// selectedFilm - film koji je trenutno odabran za izmenu
// setSelectedFilm - funkcija koja menja koji film je odabran
function FilmForm({ addFilm, updateFilm, selectedFilm, setSelectedFilm }) {
  // Film čuva podatke koji su trenutno uneti u formu
  // Inicijalno su sva polja prazna
  const [film, setFilm] = useState({
    naziv: "",
    ocena: "",
    reziser: "",
    trajanje: "",
    is3D: false,
    slika: "",
  });

  // Kada se selectedFilm promeni, film se ažurira da sadrži podatke iz odabranog filma
  // Ovo omogućava izmenu postojećeg filma - forma se popuni sa podacima koje korisnik može da menja
  useEffect(() => {
    if (selectedFilm) {
      setFilm(selectedFilm);
    }
  }, [selectedFilm]);

  // handleChange reaguje na promene u input poljima i checkbox-u
  // name se koristi kao ključ u objektu film
  // Checkbox koristi checked, a ostali inputi value
  // setFilm ažurira samo polje koje je promenjeno, ostala ostaju nepromenjena (...prev)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilm((prev) => ({...prev, [name]: type === "checkbox" ? checked : value}));
  };

  // e.preventDefault() sprečava osvežavanje stranice pri submit-u
  // Ako postoji selectedFilm poziva se  updateFilm inače addFilm
  // Nakon dodavanja/izmene, forma se resetuje na prazne vrednosti
  // Ako se izmena završila, selectedFilm se postavlja na null da bi forma bila spremna za novi unos
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!film.naziv) return;

    if (selectedFilm) {
      updateFilm(selectedFilm.id, film);
      setSelectedFilm(null);
    } else {
      addFilm(film);
    }

    setFilm({
      naziv: "",
      ocena: "",
      reziser: "",
      trajanje: "",
      is3D: false,
      slika: "",
  });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <TextField label="Naziv" name="naziv" value={film.naziv} onChange={handleChange} sx={{ input: { color: "white" }, label: { color: "white" }, marginRight: 2 }}/>
      <TextField label="Ocena" name="ocena" type="number" value={film.ocena} onChange={handleChange} sx={{ input: { color: "white" }, label: { color: "white" }, marginRight: 2 }}/>
      <TextField label="Režiser" name="reziser" value={film.reziser} onChange={handleChange} sx={{ input: { color: "white" }, label: { color: "white" }, marginRight: 2 }}/>
      <TextField label="Trajanje (min)" name="trajanje" type="number" value={film.trajanje} onChange={handleChange} sx={{ input: { color: "white" }, label: { color: "white" }, marginRight: 2 }}/>
      <TextField label="Putanja do slike" name="slika" value={film.slika} onChange={handleChange} sx={{ input: { color: "white" }, label: { color: "white" }, marginRight: 2 }}/>
      <FormControlLabel control={<Checkbox checked={film.is3D} onChange={handleChange} name="is3D" sx={{ color: "white" }} />} label="3D" sx={{ color: "white" }}/>

      <Button type="submit" variant="contained" sx={{ marginLeft: 2 }}>
        Dodaj film
      </Button>
    </form>
  );
}

export default FilmForm;