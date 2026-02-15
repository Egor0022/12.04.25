import PropTypes from "prop-types";
import RecipeInfo from "./RecipeInfo";
import { FaClock, FaFire, FaUser } from "react-icons/fa";

export default function RecipeCard({
  name,
  time,
  servings,
  calories,
  difficulty,
  image
}) {
  return (
    <div>
      <img src={image} alt={name} width="200" />
      <h2>{name}</h2>

      <RecipeInfo icon={<FaClock />} text={time} />
      <RecipeInfo icon={<FaUser />} text={servings} />
      <RecipeInfo icon={<FaFire />} text={calories} />
    </div>
  );
}

RecipeCard.propTypes = {
  name: PropTypes.string.isRequired,
  time: PropTypes.number.isRequired,
  servings: PropTypes.number.isRequired,
  calories: PropTypes.number.isRequired,
  difficulty: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired
};