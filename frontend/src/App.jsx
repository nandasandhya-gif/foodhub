import Auth from "./Auth";
import Admin from "./Admin";
import { useState, useEffect } from "react";
import "./App.css";


const categories = [
  "All",
  "Biryani",
  "Starters",
  "Main Course",
  "Fast Food",
  "South Indian",
  "Desserts",
  "Drinks",
];

function App() {
  const [currentRole, setCurrentRole] = useState(() => {
  if (localStorage.getItem("adminToken")) return "admin";
  if (localStorage.getItem("customerToken")) return "customer";
  return "";
});

function handleLogin(role) {
  setCurrentRole(role);
}

function handleLogout() {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("customerToken");
  localStorage.removeItem("customerUser");
  setCurrentRole("");
}
  // Food data from MongoDB
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Cart and filters
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [foodType, setFoodType] = useState("All");

  // Checkout details
  const [orderType, setOrderType] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [guests, setGuests] = useState("2");
  const [tablePreference, setTablePreference] = useState(
    "Any available table"
  );
  const [orderPlaced, setOrderPlaced] = useState(null);

  // Fetch food items from MongoDB
  useEffect(() => {
    async function fetchFoods() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/foods"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch food items");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error("Unable to load menu");
        }

        const formattedFoods = data.foods.map((food) => ({
          ...food,
          id: food._id,
          type: food.foodType,
        }));

        setFoods(formattedFoods);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchFoods();
  }, []);

  // Cart count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Cart total
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Search and filters
  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    const matchesType =
      foodType === "All" || food.type === foodType;

    return matchesSearch && matchesCategory && matchesType;
  });

  // Add food to cart
  function addToCart(food) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.id === food.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...food, quantity: 1 }];
    });
  }

  // Update food quantity
  function updateQuantity(id, change) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Remove food from cart
  function removeFromCart(id) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  }

  // Open cart
  function openCart() {
    setShowCart(true);
    setShowCheckout(false);
    setOrderPlaced(null);

    setTimeout(() => {
      document.getElementById("cart")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  // Continue shopping
  function continueShopping() {
    setShowCart(false);
    setShowCheckout(false);

    setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  }

  // Place order (currently frontend confirmation only)

// Place order and save in MongoDB
async function placeOrder(event) {
  event.preventDefault();

  try {
    const orderData = {
      customerName,
      phone,
      orderType:
        orderType === "dinein" ? "Dine In" : "Home Delivery",
      address: orderType === "delivery" ? address : "",
      guestCount: orderType === "dinein" ? Number(guests) : 1,
      tablePreference:
        orderType === "dinein" ? tablePreference : "",
      items: cart.map((item) => ({
        foodId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalAmount: totalPrice,
    };

    const response = await fetch(
      "http://localhost:5000/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      }
    );
    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Order placement failed");
    }

    setOrderPlaced({
      ...orderData,
      orderType: orderType,
      guests: orderData.guestCount,
      total: orderData.totalAmount,
      orderId: data.order._id,
    });

    setCart([]);
    setShowCheckout(false);

  
  } catch (error) {
    alert("Order failed: " + error.message);
  }
}

if (!currentRole) {
  return <Auth onLogin={handleLogin} />;
}

if (currentRole === "admin") {
  return (
    <>
      <button onClick={handleLogout}>Logout</button>
      <Admin />
    </>
  );
}

return (

  
    <div className="app">

      {/* NAVIGATION */}
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">🍽️</span> FoodHub
        </a>

        <nav className="nav-links">
          <a
            href="#home"
            onClick={() => setShowCart(false)}
          >
            Home
          </a>

          <a
            href="#categories"
            onClick={() => setShowCart(false)}
          >
            Categories
          </a>

          <a
            href="#menu"
            onClick={() => setShowCart(false)}
          >
            Our Menu
          </a>

          <a
            href="#footer"
            onClick={() => setShowCart(false)}
          >
            Contact
          </a>
        </nav>
        <button onClick={handleLogout}>Logout</button>
        <button className="cart-button" onClick={openCart}>
          🛒 Cart <span>{cartCount}</span>
        </button>
      </header>

      {/* HOME */}
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              FRESH FOOD • FAST DELIVERY
            </p>

            <h1>
              Delicious food,
              <br />
              delivered <span>to you.</span>
            </h1>

            <p className="hero-description">
              Discover your favourite meals and enjoy delicious food
              delivered fresh to your doorstep.
            </p>

            <a href="#menu" className="primary-button">
              Explore Menu →
            </a>
          </div>

          <div className="hero-image">
            <span>🍱</span>
            <div className="delivery-tag">
              🚴 Fast Delivery
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="categories section" id="categories">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE</p>
              <h2>Browse by Category</h2>
            </div>
          </div>

          <div className="category-list">
            {categories.slice(1).map((category) => (
              <button
                className="category-card"
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowCart(false);

                  document.getElementById("menu")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                <span>
                  {{
                    Biryani: "🍛",
                    Starters: "🍗",
                    "Main Course": "🍲",
                    "Fast Food": "🍕",
                    "South Indian": "🥞",
                    Desserts: "🍰",
                    Drinks: "🥤",
                  }[category]}
                </span>

                <p>{category}</p>
              </button>
            ))}
          </div>
        </section>

        {/* MENU */}
        <section className="menu-section section" id="menu">
          <div className="section-heading menu-heading">
            <div>
              <p className="eyebrow">OUR MENU</p>
              <h2>Explore Our Food Menu</h2>

              <p className="section-description">
                Delicious food prepared fresh for you.
              </p>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* CATEGORY FILTER */}
          <div className="filter-options">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "filter-button active"
                    : "filter-button"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* VEG / NON-VEG FILTER */}
          <div className="food-type-filters">
            <button
              className={
                foodType === "All"
                  ? "filter-button active"
                  : "filter-button"
              }
              onClick={() => setFoodType("All")}
            >
              All Food
            </button>

            <button
              className={
                foodType === "Veg"
                  ? "filter-button active"
                  : "filter-button"
              }
              onClick={() => setFoodType("Veg")}
            >
              🟢 Veg
            </button>

            <button
              className={
                foodType === "Non-Veg"
                  ? "filter-button active"
                  : "filter-button"
              }
              onClick={() => setFoodType("Non-Veg")}
            >
              🔴 Non-Veg
            </button>
          </div>

          {/* LOADING */}
          {loading && (
            <p className="empty-message">
              Loading delicious food...
            </p>
          )}

          {/* ERROR */}
          {error && (
            <p className="empty-message">
              {error}
            </p>
          )}

          {/* FOOD CARDS */}
          {!loading && !error && (
            <div className="food-grid">
              {filteredFoods.map((food) => (
                <article className="food-card" key={food.id}>
                  <div className="food-image">
                    {food.emoji}
                  </div>

                  <div className="food-details">
                    <div className="food-meta">
                      <span>{food.category}</span>
                      <span>⭐ {food.rating}</span>
                    </div>

                    <p className="food-type">
                      {food.type === "Veg"
                        ? "🟢 Veg"
                        : "🔴 Non-Veg"}
                    </p>

                    <h3>{food.name}</h3>

                    <div className="food-bottom">
                      <strong>₹{food.price}</strong>

                      <button
                        className="add-button"
                        onClick={() => addToCart(food)}
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* NO FOOD FOUND */}
          {!loading &&
            !error &&
            filteredFoods.length === 0 && (
              <p className="empty-message">
                No food items found. Try another search or filter.
              </p>
            )}
        </section>

        {/* CART */}
        {showCart && (
          <section className="cart-section section" id="cart">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR ORDER</p>
                <h2>Shopping Cart</h2>
              </div>

              <button
                className="add-button"
                onClick={continueShopping}
              >
                Continue Shopping
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">
                Your cart is empty. Add some food!
              </p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <span className="cart-emoji">
                        {item.emoji}
                      </span>

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>₹{item.price} each</p>
                      </div>

                      <div className="quantity-controls">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, -1)
                          }
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>

                      <button
                        className="remove-button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <h3>Total: ₹{totalPrice}</h3>
                </div>

                {/* ORDER TYPE */}
                <div className="order-type-section">
                  <p className="eyebrow">NEXT STEP</p>

                  <h2>
                    How would you like to enjoy your food?
                  </h2>

                  <div className="order-type-options">
                    <button
                      className={
                        orderType === "dinein"
                          ? "order-type-card selected"
                          : "order-type-card"
                      }
                      onClick={() => {
                        setOrderType("dinein");
                        setShowCheckout(false);
                      }}
                    >
                      <span>🍽️</span>
                      <h3>Dine In</h3>
                      <p>
                        Enjoy your food at our restaurant
                      </p>
                    </button>

                    <button
                      className={
                        orderType === "delivery"
                          ? "order-type-card selected"
                          : "order-type-card"
                      }
                      onClick={() => {
                        setOrderType("delivery");
                        setShowCheckout(false);
                      }}
                    >
                      <span>🛵</span>
                      <h3>Home Delivery</h3>
                      <p>
                        Get fresh food delivered to your home
                      </p>
                    </button>
                  </div>

                  {orderType && !showCheckout && (
                    <button
                      className="primary-button"
                      onClick={() => setShowCheckout(true)}
                    >
                      Continue to Checkout →
                    </button>
                  )}
                </div>

                {/* CHECKOUT FORM */}
                {showCheckout && (
                  <form
                    className="checkout-form"
                    onSubmit={placeOrder}
                  >
                    <h2>Checkout Details</h2>

                    <label>Customer Name</label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={customerName}
                      onChange={(e) =>
                        setCustomerName(e.target.value)
                      }
                      required
                    />

                    <label>Phone Number</label>

                    <input
                      type="tel"
                      placeholder="Enter 10-digit phone number"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value)
                      }
                      pattern="[0-9]{10}"
                      maxLength="10"
                      required
                    />

                    {/* DELIVERY DETAILS */}
                    {orderType === "delivery" && (
                      <>
                        <h3>Delivery Address</h3>

                        <textarea
                          placeholder="Enter your complete delivery address"
                          value={address}
                          onChange={(e) =>
                            setAddress(e.target.value)
                          }
                          required
                        />
                      </>
                    )}

                    {/* DINE-IN DETAILS */}
                    {orderType === "dinein" && (
                      <>
                        <h3>Restaurant Details</h3>

                        <label>Number of Guests</label>

                        <select
                          value={guests}
                          onChange={(e) =>
                            setGuests(e.target.value)
                          }
                        >
                          <option value="1">1 Person</option>
                          <option value="2">2 People</option>
                          <option value="3">3 People</option>
                          <option value="4">4 People</option>
                          <option value="5">5 People</option>
                          <option value="6">6 People</option>
                        </select>

                        <label>Table Preference</label>

                        <select
                          value={tablePreference}
                          onChange={(e) =>
                            setTablePreference(e.target.value)
                          }
                        >
                          <option>Any available table</option>
                          <option>Window side</option>
                          <option>Family table</option>
                        </select>
                      </>
                    )}

                    {/* ORDER SUMMARY */}
                    <div className="checkout-summary">
                      <h3>Order Summary</h3>

                      <p>Total Items: {cartCount}</p>

                      <h3>Grand Total: ₹{totalPrice}</h3>

                      <p>
                        Order Type:{" "}
                        {orderType === "dinein"
                          ? "Dine In"
                          : "Home Delivery"}
                      </p>
                    </div>

                    <button
                      className="primary-button"
                      type="submit"
                    >
                      Place Order
                    </button>
                  </form>
                )}
              </>
            )}
          </section>
        )}

        {/* ORDER CONFIRMATION */}
        {orderPlaced && (
          <section
            className="order-confirmation section"
            id="confirmation"
          >
            <h2>🎉 Order Placed Successfully!</h2>

            <p>
              Thank you, {orderPlaced.customerName}.
            </p>

            <p>Your order has been received.</p>

            <p>
              Order Type:{" "}
              {orderPlaced.orderType === "dinein"
                ? "Dine In"
                : "Home Delivery"}
            </p>

            {orderPlaced.orderType === "dinein" && (
              <p>Guests: {orderPlaced.guests}</p>
            )}

            {orderPlaced.orderType === "delivery" && (
              <p>
                Delivery Address: {orderPlaced.address}
              </p>
            )}

            <h3>Order Total: ₹{orderPlaced.total}</h3>

            <button
              className="primary-button"
              onClick={() => {
                setOrderPlaced(null);
                setShowCart(false);
                setShowCheckout(false);
                setOrderType("");
                setCustomerName("");
                setPhone("");
                setAddress("");
                setSelectedCategory("All");
                setFoodType("All");
                setSearch("");
              }}
            >
              Back to Home
            </button>
          </section>
        )}
      </main>

      {/* CONTACT */}
      <footer id="footer">
        <a className="brand footer-brand" href="#home">
          🍽️ FoodHub
        </a>

        <p>
          Good food. Good mood. Delivered with love.
        </p>

        <p>
          Fresh meals • Quality ingredients • Happy customers
        </p>

        <div className="contact-info">
          <p>📞 Contact: +91 98765 43210</p>
          <p>📧 Email: foodhub@example.com</p>
        </div>

        <p className="copyright">
          © 2026 FoodHub. All rights reserved.
        </p>
      </footer>
      
    </div>
  );
}

export default App;
