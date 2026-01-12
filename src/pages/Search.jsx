import { useLocation, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function Search() {
  const query = new URLSearchParams(useLocation().search).get("query");
  const { data } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  if (!data?.meals) return <p>No results found.</p>;

  return (
    <div className="container grid">
      {data.meals.map(meal => (
        <Link key={meal.idMeal} to={`/recipe/${meal.idMeal}`} className="card">
          <img src={meal.strMealThumb} width="100%" />
          <h4>{meal.strMeal}</h4>
        </Link>
      ))}
    </div>
  );
}