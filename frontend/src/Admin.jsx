
import { useState, useEffect } from "react";
import "./Admin.css";

function Admin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get Admin Login Token
  const token = localStorage.getItem("adminToken");

  // Fetch all customer orders
  async function fetchOrders() {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        alert("Admin session expired or access denied. Please login again.");
        localStorage.removeItem("adminToken");
        return;
      }

      if (data.success) {
        setOrders(data.orders);
      } else {
        alert(data.message || "Failed to fetch orders");
      }

    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  }

  // Load orders when Admin page opens
  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  async function updateStatus(orderId, status) {
    try {
      const response = await fetch(
        `http://localhost:5000/api/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Order status updated!");
        fetchOrders();
      } else {
        alert(data.message);
      }

    } catch (error) {
      alert("Failed to update order status");
    }
  }

  // Dashboard summary counts
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const preparingOrders = orders.filter(
    (order) => order.status === "Preparing"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  // Admin login required
  if (!token) {
    return (
      <div className="admin-container">
        <h2>Admin Login Required</h2>
        <p>Please login as administrator to view customer orders.</p>
      </div>
    );
  }

  return (
    <div className="admin-container">

      <h1>FoodHub Admin Dashboard</h1>
      <h2>Customer Orders</h2>

      {/* Dashboard Summary Cards */}
      <div className="admin-summary">

        <div className="summary-card">
          <h3>Total Orders</h3>
          <p>{totalOrders}</p>
        </div>

        <div className="summary-card">
          <h3>Pending</h3>
          <p>{pendingOrders}</p>
        </div>

        <div className="summary-card">
          <h3>Preparing</h3>
          <p>{preparingOrders}</p>
        </div>

        <div className="summary-card">
          <h3>Delivered</h3>
          <p>{deliveredOrders}</p>
        </div>

      </div>

      {/* Customer Orders List */}
      <div className="admin-heading">
        <h2>All Orders</h2>

        <button onClick={fetchOrders}>
          Refresh Orders
        </button>
      </div>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (

          <div className="admin-order" key={order._id}>

            <h3>Order ID: {order._id}</h3>

            <p>
              <strong>Customer:</strong> {order.customerName}
            </p>

            <p>
              <strong>Phone:</strong> {order.phone}
            </p>

            <p>
              <strong>Order Type:</strong> {order.orderType}
            </p>

            <p>
              <strong>Food:</strong>{" "}
              {order.items.map((item) =>
                `${item.name} x ${item.quantity}`
              ).join(", ")}
            </p>

            <p>
              <strong>Total:</strong> ₹{order.totalAmount}
            </p>

            <p>
              <strong>Current Status:</strong> {order.status}
            </p>

            <label>Update Order Status: </label>

            <select
              value={order.status}
              onChange={(e) =>
                updateStatus(order._id, e.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="Preparing">Preparing</option>
              <option value="Ready">Ready</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

          </div>

        ))
      )}

    </div>
  );
}

export default Admin;
