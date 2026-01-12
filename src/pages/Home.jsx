import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";

export default function Home() {
  const { data, loading, error } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container grid">
      {data.categories.map(cat => (
        <Link key={cat.idCategory} to={`/category/${cat.strCategory}`} className="card">
          <h3>{cat.strCategory}</h3>
          <img src={cat.strCategoryThumb} width="100%" />
        </Link>
      ))}
    </div>
  );
}