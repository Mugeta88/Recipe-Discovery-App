import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function Category() {
  const { name } = useParams();
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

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