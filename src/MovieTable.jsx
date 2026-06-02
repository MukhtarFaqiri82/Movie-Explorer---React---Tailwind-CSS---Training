
import Movie from "./Movie"
function MovieTable({ movies }) {
    return (
        <main className={`w-9/10 h-7/10 bg-[#ffffff8f] backdrop-blur-3xl rounded grid grid-cols-8 p-3 gap-3 overflow-y-scroll`}>
            <Movie movies={movies} />
        </main>
    )
}

export default MovieTable