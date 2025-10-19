import { useEffect, useState } from "react";
import { fetchTrendingMovies } from "../service/api";
import { Link } from "react-router-dom";
import styles from "./Home.module.css"
export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchTrendingMovies().then(setMovies);
  }, []);

  return (
    <div>
      <h1>Trending Movies</h1>
      <ul className={styles.list}>
        {movies.map((movie) => (
          <li className={styles.listItem} key={movie.id}>
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
