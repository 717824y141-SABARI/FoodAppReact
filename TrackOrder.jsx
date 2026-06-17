import React, { useEffect, useState } from "react";

function TrackOrder({ cart, setCart }) {
  const [status, setStatus] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  useEffect(() => {
    if (!confirmed) return;

    const timer1 = setTimeout(() => {
      setStatus("Preparing");
    }, 3000);

    const timer2 = setTimeout(() => {
      setStatus("Out For Delivery");
    }, 6000);

    const timer3 = setTimeout(() => {
      setStatus("Delivered");
    }, 9000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [confirmed]);

  const confirmOrder = () => {
    setConfirmed(true);
    setStatus("Order Placed");
  };

  const clearOrder = () => {
    setCart([]);
    setConfirmed(false);
    setStatus("");
  };

  return (
    <div className="track-order">
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <h2>No Items In Cart</h2>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="order-item">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>
          ))}

          <h2>Total Amount : ₹{total}</h2>

          {!confirmed ? (
            <button
              className="confirm-btn"
              onClick={confirmOrder}
            >
              Confirm Order ✅
            </button>
          ) : (
            <>
              <h2>Current Status : {status}</h2>

              <div className="status-box">
                <p>✅ Order Placed</p>

                {(status === "Preparing" ||
                  status === "Out For Delivery" ||
                  status === "Delivered") && (
                  <p>🍳 Preparing Food</p>
                )}

                {(status === "Out For Delivery" ||
                  status === "Delivered") && (
                  <p>🚚 Out For Delivery</p>
                )}

                {status === "Delivered" && (
                  <p>🎉 Delivered</p>
                )}
              </div>

              {status === "Delivered" && (
                <button
                  className="clear-btn"
                  onClick={clearOrder}
                >
                  Clear Order
                </button>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default TrackOrder;