import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import { addOrder, updateOrder } from "./api";

Modal.setAppElement("#root");

const OrderForm = ({ editingOrder, onOrderAdded, onClose, showMessage }) => {
  const [customerName, setCustomerName] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (editingOrder) {
      setCustomerName(editingOrder.customerName);
      setProduct(editingOrder.product);
      setQuantity(editingOrder.quantity);
      setOrderDate(editingOrder.orderDate.slice(0, 10));
      setStatus(editingOrder.status);
    } else {
      const today = new Date().toISOString().slice(0, 10);
      setOrderDate(today);
    }
  }, [editingOrder]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName || !product || !quantity) {
      showMessage("All fields are required", "error");
      return;
    }

    try {
      const orderData = {
        customerName,
        product,
        quantity: Number(quantity),
        orderDate,
        status,
      };

      if (editingOrder) {
        await updateOrder(editingOrder.id, orderData);
        showMessage("Order updated successfully!", "success");
      } else {
        await addOrder(orderData);
        showMessage("Order added successfully!", "success");
      }

      onOrderAdded();
    } catch (err) {
      showMessage(err.message || "Something went wrong", "error");
    }
  };

  return (
    <Modal
      isOpen={true}
      onRequestClose={onClose}
      contentLabel="Order Form"
      style={{
        content: {
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "400px",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 5px 25px rgba(0,0,0,0.2)",
        },
      }}
    >
      <h2 style={{ marginBottom: "15px" }}>
        {editingOrder ? "Edit Order" : "Add Order"}
      </h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <input
          type="date"
          value={orderDate}
          readOnly
          style={{ backgroundColor: "#f0f0f0", cursor: "not-allowed" }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>Completed</option>
        </select>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button type="submit">{editingOrder ? "Update" : "Add"}</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default OrderForm;
