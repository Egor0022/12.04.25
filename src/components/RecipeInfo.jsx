import PropTypes from "prop-types";

export default function RecipeInfo({ icon, text }) {
  return (
    <div>
      {icon}
      <span>{text}</span>
    </div>
  );
}

RecipeInfo.propTypes = {
  icon: PropTypes.node.isRequired,
  text: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
};