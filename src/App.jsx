import recipes from "./recipies.json";
import Recipe from "./components/Recipe";

function App() {
  return (
    <div>
      <Recipe recipes={recipes} />
    </div>
  );
}

export default App;