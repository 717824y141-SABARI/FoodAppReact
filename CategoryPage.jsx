import { useParams, useNavigate } from "react-router-dom";

function CategoryPage({ cart, setCart }) {
  const { name } = useParams();
  const navigate = useNavigate();

 const menu = {
  Burger: [
    {
      name: "Chicken Burger",
      price: 199,
      image: "https://images.pexels.com/photos/2874990/pexels-photo-2874990.jpeg"
    },
    {
      name: "Cheese Burger",
      price: 249,
      image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
    }
  ],

  Pizza: [
    {
      name: "Margherita Pizza",
      price: 299,
      image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
    },
    {
      name: "Pepperoni Pizza",
      price: 349,
      image: "https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg"
    }
  ],

  Coffee: [
    {
      name: "Cappuccino",
      price: 149,
      image: "https://images.pexels.com/photos/16444395/pexels-photo-16444395.jpeg"
    },
    {
      name: "Cold Coffee",
      price: 169,
      image: "https://images.pexels.com/photos/9520627/pexels-photo-9520627.jpeg"
    }
  ],

  Fries: [
    {
      name: "Spicy French Fries",
      price: 99,
      image: "https://images.pexels.com/photos/37228316/pexels-photo-37228316.jpeg"
    },
    {
      name: "Cheese Fries",
      price: 129,
      image: "https://media.istockphoto.com/id/534314986/photo/cheese-fries.jpg?s=2048x2048&w=is&k=20&c=KActJKBPr-qf4tVtYl9iXkvEKsl3KzWY6rffZlhK7cE="
    }
  ],

  Desserts: [
    {
      name: "Chocolate Cake",
      price: 199,
      image: "https://images.pexels.com/photos/15564375/pexels-photo-15564375.jpeg"
    },
    {
      name: "Ice Cream Sundae",
      price: 149,
      image: "https://images.pexels.com/photos/34452067/pexels-photo-34452067.jpeg"
    }
  ]
};
  const addToCart = (food) => {
  setCart([...cart, food]);

  alert(`${food.name} added to cart successfully!`);
};

  return (
    <div className="food-container">
      {menu[name]?.map((food, index) => (
        <div key={index} className="food-card">
          <img src={food.image} alt={food.name} />

          <h3>{food.name}</h3>

          <p>₹{food.price}</p>

          <button
            className="cart-btn"
            onClick={() => addToCart(food)}
          >
            Add To Cart 🛒
          </button>
        </div>
      ))}
    </div>
  );
}

export default CategoryPage;