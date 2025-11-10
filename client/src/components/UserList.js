import React from "react";
import { updateOrderStatus, deleteOrder } from "./api";

const OrderList = ({ orders, refreshOrders, onEdit }) => {
  const handleToggleStatus = async (order) => {
    const newStatus = order.status === "Pending" ? "Completed" : "Pending";
    try {
      await updateOrderStatus(order.id, newStatus);
      refreshOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this order?")) return;
    try {
      await deleteOrder(id);
      refreshOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!orders.length) return <p>No orders found</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Order #</th>
          <th>Customer Name</th>
          <th>Product</th>
          <th>Quantity</th>
          <th>Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td>{o.orderNumber}</td>
            <td>{o.customerName}</td>
            <td>{o.product}</td>
            <td>{o.quantity}</td>
            <td>{new Date(o.orderDate).toLocaleDateString()}</td>
            <td>
              <button onClick={() => handleToggleStatus(o)}>{o.status}</button>
            </td>
            <td>
              <button onClick={() => onEdit(o)}>Edit</button>
              <button onClick={() => handleDelete(o.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default OrderList;
