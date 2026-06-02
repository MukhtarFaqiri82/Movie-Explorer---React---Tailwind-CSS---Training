function MovieCard({ movie }) {
    return (
        <div className={`flex flex-col`}>
            <img className={`w-35 h-50 rounded-xl`} style={{
                backgroundImage: `url(${movie.srcpic} )`,
                objectFit: "cover",
            }} />
            <div className="font-bold text-black flex flex-col">
                <div className="flex flex-row justify-between ">
                    <div>{movie.name}</div>
                    <div>{movie.year}</div>
                </div>
                <div className="text-center">IMDB: {movie.imdb}</div>
            </div>
        </div>
    )
}

export default MovieCard