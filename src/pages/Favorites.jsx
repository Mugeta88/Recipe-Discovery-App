import { useFavorites } from "../context/FavoritesContext";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return <p className="container">No favorites yet.</p>;
  }

  return (
    <div className="container">
      {favorites.map(id => (
        <Link key={id} to={`/recipe/${id}`}>
          <p>Recipe ID: {id}</p>
        </Link>
      ))}
    </div>
  );
}