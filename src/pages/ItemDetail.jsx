import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

function ItemDetail() {
  const { id } = useParams(); // this is text, like "1"

  // Number(id) turns the text into a number so === works
  const item = items.find((i) => i.id === Number(id));

  // Bad id, such as /items/999
  if (!item) {
    return (
      <div>
        <h1>Anime not found</h1>
        <Link to="/items" className="btn">
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <h1>{item.name}</h1>
      <p>ID: {item.id}</p>
      <p>Category: {item.category}</p>
      <p>Year: {item.year}</p>
      <p>Rating: {item.rating}</p>
      <p>Description: {item.description}</p>
      <Link to="/items" className="btn">
        Back to list
      </Link>
    </div>
  );
}

export default ItemDetail;
