import { Link } from "react-router-dom";

function RestaurantPage() {
  const categories = [
    {
      id: 1,
      name: "Burger",
      image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
    },
    {
      id: 2,
      name: "Pizza",
      image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
    },
    {
      id: 3,
      name: "Coffee",
      image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg"
    },
    {
      id: 4,
      name: "Fries",
      image: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg"
    },
    {
      id: 5,
      name: "Desserts",
      image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg"
    }
  ];

  return (
    <div>
      <h1 className="menu-heading">
        🍽 Explore Our Menu
      </h1>

      <div className="category-container">
        {categories.map((item) => (
          <Link
            key={item.id}
            to={`/category/${item.name}`}
            className="category-card"
          >
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RestaurantPage;