import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeDetail() {
  const { id } = useParams();
  const { data } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (!data) return <p>Loading...</p>;
  const meal = data.meals[0];

  return (
    <div className="container">
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} width="300" />
      <p>{meal.strInstructions}</p>

      {isFavorite(id) ? (
        <button onClick={() => removeFavorite(id)}>Remove Favorite</button>
      ) : (
        <button onClick={() => addFavorite(id)}>Add Favorite</button>
      )}
    </div>
  );
}