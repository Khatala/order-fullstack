import React, { useState } from "react";
import Modal from "react-modal";
import { deleteOrder, updateOrder } from "./api";
import { FaTrashAlt, FaEdit, FaSyncAlt, FaExclamationTriangle } from "react-icons/fa";

Modal.setAppElement("#root");

const OrderList = ({ orders, refreshOrders, onEdit, showMessage }) => {
  const [confirmModal, setConfirmModal] = useState({ open: false, orderId: null });

  const openConfirmModal = (id) => setConfirmModal({ open: true, orderId: id });
  const closeConfirmModal = () => setConfirmModal({ open: false, orderId: null });

  const confirmDelete = async () => {
    try {
      await deleteOrder(confirmModal.orderId);
      showMessage("Order deleted successfully", "success");
      refreshOrders();
    } catch (err) {
      showMessage("Failed to delete order", "error");
    } finally {
      closeConfirmModal();
    }
  };

  const toggleStatus = async (order) => {
    const newStatus = order.status === "Pending" ? "Completed" : "Pending";
    try {
      await updateOrder(order.id, { ...order, status: newStatus });
      showMessage("Status updated!", "success");
      refreshOrders();
    } catch {
      showMessage("Failed to update status", "error");
    }
  };

  if (!orders.length) return <p>No orders found</p>;

  return (
    <>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <thead style={{ backgroundColor: "#f4f4f4" }}>
          <tr>
            <th>Order #</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, i) => (
            <tr
              key={order.id}
              style={{
                backgroundColor: i % 2 === 0 ? "#fff" : "#f9f9f9",
                textAlign: "center",
              }}
            >
              <td>{order.orderNumber}</td>
              <td>{order.customerName}</td>
              <td>{order.product}</td>
              <td>{order.quantity}</td>
              <td>{order.orderDate}</td>
              <td>
                <button
                  onClick={() => toggleStatus(order)}
                  style={{
                    backgroundColor: order.status === "Pending" ? "#ff9800" : "#00C49F",
                    color: "#fff",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    justifyContent: "center",
                  }}
                >
                  <FaSyncAlt size={13} />
                  {order.status}
                </button>
              </td>
              <td>
                <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                  <button
                    onClick={() => onEdit(order)}
                    style={{
                      backgroundColor: "#2196f3",
                      border: "none",
                      padding: "6px 10px",
                      color: "white",
                      borderRadius: "6px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <FaEdit size={13} />
                    Edit
                  </button>

                  <button
                    onClick={() => openConfirmModal(order.id)}
                    style={{
                      backgroundColor: "#e53935",
                      border: "none",
                      padding: "6px 10px",
                      color: "white",
                      borderRadius: "6px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <FaTrashAlt size={13} />
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        isOpen={confirmModal.open}
        onRequestClose={closeConfirmModal}
        contentLabel="Confirm Delete"
        style={{
          content: {
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "360px",
            borderRadius: "12px",
            padding: "25px",
            textAlign: "center",
            height: "200px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
          },
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaExclamationTriangle size={28} color="#f44336" />
          <h3 style={{ margin: "0" }}>Confirm Deletion</h3>
          <p style={{ fontSize: "14px", color: "#555" }}>
            Are you sure you want to permanently delete this order?
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "25px",
          }}
        >
          <button
            onClick={confirmDelete}
            style={{
              backgroundColor: "#f44336",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              padding: "8px 20px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
          <button
            onClick={closeConfirmModal}
            style={{
              backgroundColor: "#e0e0e0",
              color: "#333",
              border: "none",
              borderRadius: "6px",
              padding: "8px 20px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </Modal>
    </>
  );
};

export default OrderList;
