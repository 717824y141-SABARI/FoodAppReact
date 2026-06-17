import { useNavigate } from "react-router-dom";

function FoodCard({ food }) {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    navigate("/track-order");
  };

  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />
      <h3>{food.name}</h3>
      <p>₹{food.price}</p>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default FoodCard;