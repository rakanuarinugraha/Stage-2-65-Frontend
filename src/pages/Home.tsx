import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type Movie = {
    id: number;
    title: string;
    poster_path: string;
    vote_average: number;
    overview: string;
};

export default function Home() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=id-ID`
                );
                const data = await res.json();
                setMovies(data.results);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">🎬 Movie List</h1>
            {loading && <p>Loading...</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {movies.map((movie) => (
                    <Card key={movie.id} className="hover:shadow-lg transition">
                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                            className="w-full aspect-video object-cover rounded-t-xl"
                        />
                        <CardContent className="p-4">
                            <h2 className="font-semibold text-lg truncate">{movie.title}</h2>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{movie.overview}</p>
                            <p className="text-sm font-medium mb-3">⭐ {movie.vote_average}</p>
                            <Button className="w-full" asChild>
                                <Link to="/login">+ Tambah ke Favorites</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}