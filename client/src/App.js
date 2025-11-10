import React, { useState, useEffect, useRef } from "react";
import {
  FaBreadSlice,
  FaPlus,
  FaSearch,
  FaSignOutAlt,
  FaInfoCircle,
} from "react-icons/fa";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import OrderList from "./components/OrderList";
import OrderForm from "./components/OrderForm";
import DashboardChart from "./components/DashboardChart";
import { fetchOrders } from "./components/api";
import Modal from "react-modal";
import "./styles.css";

Modal.setAppElement("#root");

function App() {
  const [userId, setUserId] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");


  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info"); 
  const [messageOpen, setMessageOpen] = useState(false);

  const showMessage = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
    setMessageOpen(true);
  };

  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef();

  const handleSearchIconClick = () => setSearchOpen(true);

  const handleSearchSubmit = (e) => {
    e.preventDefault();

  };


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (userId) loadOrders();
  }, [userId]);

  const loadOrders = async () => {
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      showMessage("Failed to load orders from server.", "error");
    }
  };

  const handleOrderAdded = () => {
    setEditingOrder(null);
    setModalOpen(false);
    loadOrders();
    showMessage("Order saved successfully!", "success");
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setModalOpen(true);
  };

  const handleAddOrder = () => {
    setEditingOrder(null);
    setModalOpen(true);
  };

  const handleLogout = () => {
    setUserId(null);
    setOrders([]);
    setEditingOrder(null);
    showMessage("Logged out successfully!", "info");
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!userId) {
    return (
      <div className="App" style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>
          <FaBreadSlice style={{ color: "#E74C3C", marginRight: "8px" }} />
          Sweet Crust Bakery
        </h1>
        {showRegister ? (
          <RegisterForm
            switchToLogin={() => setShowRegister(false)}
            showMessage={showMessage}
          />
        ) : (
          <LoginForm
            onLoginSuccess={(id) => {
              setUserId(id);
              showMessage("Login successful! Welcome back!", "success");
            }}
            switchToRegister={() => setShowRegister(true)}
            showMessage={showMessage}
          />
        )}
        {messageOpen && (
          <MessageModal
            message={message}
            type={messageType}
            onClose={() => setMessageOpen(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="App">
      <header>
        <h1>
          <FaBreadSlice style={{ marginRight: "8px" }} />
          Bakery Dashboard
        </h1>
        <button onClick={handleLogout} className="logout-btn">
          <FaSignOutAlt style={{ marginRight: "6px" }} />
          Logout
        </button>
      </header>


      <div className="toolbar">
        <h2 style={{ margin: 0, color: "#E74C3C" }}>Orders</h2>

        <button onClick={handleAddOrder} className="add-btn">
          <FaPlus style={{ marginRight: "6px" }} />
          Add Order
        </button>


        <form
          className={`animated-search ${searchOpen ? "open" : ""}`}
          onSubmit={handleSearchSubmit}
          ref={searchRef}
        >
          {searchOpen && (
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          )}
          <button
            type={searchOpen ? "submit" : "button"}
            onClick={searchOpen ? null : handleSearchIconClick}
          >
            <FaSearch />
          </button>
        </form>
      </div>

      <div style={{ marginTop: "20px" }}>
        <OrderList
          orders={filteredOrders}
          refreshOrders={loadOrders}
          onEdit={handleEdit}
          showMessage={showMessage}
        />
      </div>

      <DashboardChart orders={orders} />

      {modalOpen && (
        <OrderForm
          editingOrder={editingOrder}
          onOrderAdded={handleOrderAdded}
          onClose={() => setModalOpen(false)}
          showMessage={showMessage}
        />
      )}

      {messageOpen && (
        <MessageModal
          message={message}
          type={messageType}
          onClose={() => setMessageOpen(false)}
        />
      )}
    </div>
  );
}

export default App;

const MessageModal = ({ message, type, onClose }) => {
  const colors = {
    success: "#00C49F",
    error: "#e74c3c",
    info: "#f1c40f",
  };

  return (
    <Modal
      isOpen={true}
      onRequestClose={onClose}
      contentLabel="Message Modal"
      style={{
        content: {
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: "25px",
          borderRadius: "10px",
          width: "350px",
          border: `2px solid ${colors[type]}`,
          textAlign: "center",
          boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
          height: "200px",
        },
      }}
    >
      <FaInfoCircle
        style={{
          fontSize: "40px",
          color: colors[type],
          marginBottom: "15px",
        }}
      />
      <p style={{ fontSize: "1.1rem", color: "#333", marginBottom: "15px" }}>
        {message}
      </p>
      <button
        onClick={onClose}
        style={{
          background: colors[type],
          color: "#fff",
          border: "none",
          padding: "8px 20px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        OK
      </button>
    </Modal>
  );
};
