import { BrowserRouter, Routes, Route } from "react-router";
import NavBar from "./NavBar";
import Home from "./Home";
import MovieTable from "./MovieTable";
import { useState } from "react";

const App = () => {
  const [search , setSearch] = useState('')
  const movies = [
    {
      name: "Normal",
      year: 2026,
      imdb: 6.8,
      srcpic: "./Images/Normal.jpeg"
    },
    {
      name: "Biker",
      year: 2026,
      imdb: 6.5,
      srcpic: "./Images/Biker.jpg"
    },
    {
      name: "The Gates",
      year: 2026,
      imdb: 5.3,
      srcpic: "./Images/Gate.jpg"
    },
    {
      name: "The Punisher",
      year: 2026,
      imdb: 7.5,
      srcpic: "./Images/Punisher.jpg"
    },
    {
      name: "NR-24",
      year: 2024,
      imdb: 7.4,
      srcpic: "./Images/24NR.jfif"
    },
    {
      name: "Baaghi-4",
      year: 2025,
      imdb: 2.5,
      srcpic: "./Images/Baaghi4.jpg"
    },
    {
      name: "Baaghi-1",
      year: 2016,
      imdb: 5.4,
      srcpic: "./Images/Baaghi1.jpg"
    },
    {
      name: "Good-Boy",
      year: 2026,
      imdb: 6.8,
      srcpic: "./Images/GoodBoy.jfif"
    },
    {
      name: "Baaghi-1",
      year: 2016,
      imdb: 5.4,
      srcpic: "./Images/Baaghi1.jpg"
    }
  ]
  const filteredMovies = movies.filter((movie) => {
    return movie.name.toLowerCase().includes(search.toLowerCase())
  })


  return (
    <main className="bg-black w-screen h-screen text-white flex flex-col  items-center gap-2">
      <BrowserRouter>
        <NavBar search={search} setSearch={setSearch} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie" element={<MovieTable movies={filteredMovies} />} />
        </Routes>
      </BrowserRouter>
    </main>

  )
}

export default App;