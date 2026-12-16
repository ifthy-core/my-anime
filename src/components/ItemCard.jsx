import { Link } from "react-router-dom";

// Receives ONE item as a prop and shows it as a card
function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>{item.category}</p>
      <p>Year: {item.year}</p>
      <p>Rating: {item.rating}</p>
      {/* <p>Description: {item.description}</p> */}
      <Link to={`/items/${item.id}`} className="btn">
        View details
      </Link>
    </div>
  );
}

export default ItemCard;
