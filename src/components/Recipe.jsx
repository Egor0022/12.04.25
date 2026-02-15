import PropTypes from "prop-types";
import RecipeCard from "./RecipeCard";

export default function Recipe({ recipes }) {
  return (
    <div>
      {recipes.map((recipe, index) => (
        <RecipeCard key={index} {...recipe} />
      ))}
    </div>
  );
}

Recipe.propTypes = {
  recipes: PropTypes.array.isRequired
};