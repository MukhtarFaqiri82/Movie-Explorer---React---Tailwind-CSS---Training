import NavBar from "./NavBar";
import MovieTable from "./MovieTable";

const App = () => {
  return (
    <main className="bg-black w-screen h-screen text-white flex flex-col  items-center gap-2">
      <NavBar />
      <MovieTable />
    </main>
  )
}

export default App;