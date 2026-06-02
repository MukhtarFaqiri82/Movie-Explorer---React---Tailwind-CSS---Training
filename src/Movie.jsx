import MovieCard from "./MovieCard"
function Movie({ movies}) {

    return (
        movies.map((movie) => (
            <MovieCard movie={movie}  />
        ))

    )
}

export default Movie