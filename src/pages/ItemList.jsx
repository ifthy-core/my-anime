import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

function ItemList() {
  // The search text is stored here, in this component
  const [search, setSearch] = useState("");

  // Keep only the items whose name contains the search text
  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>All Anime</h1>
      <input
        type="text"
        placeholder="Search anime..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />
      <p>Showing {filtered.length} of {items.length}</p>

      {filtered.length === 0 ? (
        <p>Nothing found.</p>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemList;
