import {useState} from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  TextField,
} from "@mui/material"; // Material UI komponente

// Komponenta prima films iz roditelja
// očekuje listu svih filmova sa svim informacijama
// ...films - pravi kopiju niza da se originalni films ne menja
// Potom se sortiraju filmovi po oceni od najveće ka najmanjoj
// slice(0, 3) uzima samo prva tri filma
function TopFilms({films}) {
  const [filter, setFilter] = useState("");

  const top3 = [... films]
    .sort((a, b) => b.ocena - a.ocena)
    .slice(0, 3)
    .filter((film) => {
      const value = (film["naziv"] ?? "").toString().toLowerCase();
      return value.includes(filter.toLowerCase());
    })

  return (
    <div style={{marginTop:"30px"}}>
      <Typography variant="h5" gutterBottom sx={{color: "white"}}>
        Top 3 najbolje ocenjena filma
      </Typography>

      <TextField label="Unesi filter" variant="outlined" size="small" value={filter} onChange={(e) => setFilter(e.target.value)} sx={{ marginBottom: "15px", input: {color: "white"}, "& .MuiInputLabel-root": {color:"white"}, "& .MuiOutlinedInput-root": {"& fieldset": { borderColor: "white"}, "&:hover fieldset": {borderColor: "white"}, "&.Mui-focused fieldset": {borderColor: "white"}}}} />
      <Grid container spacing={3} justifyContent="center">
        {top3.map((film) => (
          <Grid item xs={12} sm={6} md={4} key={film.id}>
            <Card sx={{backgroundColor:"#1e1e1e", color: "white", borderRadius: "16px", boxShadow: 4,}}>
              <CardMedia component="img" height="300" image={film.slika} alt={film.naziv} />
              <CardContent>
                <Typography variant="h6" gutterBottom>{film.naziv}</Typography>
                <Typography>Ocena: {film.ocena}</Typography>
                <Typography>Režiser: {film.reziser}</Typography>
                <Typography>Trajanje: {film.trajanje}</Typography>
                <Typography>3D: {film.is3D ? "Da" : "Ne"}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default TopFilms;