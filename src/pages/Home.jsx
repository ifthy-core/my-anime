import { items } from "../data/items.js";

function Home() {
  return (
    <div>
      <h1>Welcome to My Anime Collection</h1>
      <p>I have {items.length} anime in my collection.</p>
    </div>
  );
}

export default Home;
