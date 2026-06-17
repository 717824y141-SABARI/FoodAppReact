import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

function Nav() {
  return (
    <div className="navbar">
      <ul>
        <li>
          <Button component={Link} to="/">
            Home
          </Button>
        </li>

        <li>
          <Button component={Link} to="/offers">
            Special Offers
          </Button>
        </li>

        <li>
          <Button component={Link} to="/restaurants">
            Restaurants
          </Button>
        </li>

      <li>
  <Button component={Link} to="/track-order">
    Track Order
  </Button>
</li>

        <li>
          <Button component={Link} to="/login">
            Login/Signup
          </Button>
        </li>
      </ul>
    </div>
  );
}

export default Nav;