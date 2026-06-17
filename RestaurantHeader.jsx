import Rating from '@mui/material/Rating';

function RestaurantHeader() {
  return (
    <div className="restaurant-header">
      <div className="res-content">
        <p id='res-title'>S&A cafe</p>
        <p>Fresh Coffee & Delicious snacks</p>
        <Rating name="read-only" value={4.5} precision={0.5} readOnly />
        <p id='reviews'>4k+ Reviews</p>

      </div>

      <img
        src="https://images.pexels.com/photos/34452166/pexels-photo-34452166.jpeg"
        alt="food"
        className="restaurant-image"
      />
    </div>
  );
}

export default RestaurantHeader;