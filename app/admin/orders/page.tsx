"use client";

import { useEffect, useState } from "react";
import api from "../../../src/services/api";
import AdminNav from "../../../components/AdminNav";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    api
      .get("/orders")
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f0fdf4",
        padding: "20px",
      }}
    >
      <AdminNav />

      <h1
        style={{
          color: "#166534",
          marginBottom: "20px",
        }}
      >
        Daftar Pesanan 🛒
      </h1>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "10px",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Pesanan #{order.id}</h3>

          <p>
            <strong>Total:</strong> Rp{" "}
            {order.totalPrice}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {order.status}
          </p>
        </div>
      ))}
    </div>
  );
}