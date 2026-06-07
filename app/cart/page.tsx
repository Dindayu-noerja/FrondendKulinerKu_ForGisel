"use client";

import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../../src/services/api";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    setCart(savedCart);
  }, []);

  const increaseQty = (id: number) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const decreaseQty = (id: number) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            qty: Math.max(1, item.qty - 1),
          }
        : item
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const removeItem = (id: number) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const checkout = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Silakan login");
        return;
      }

      const decoded: any = jwtDecode(token);

      const items = cart.map((item) => ({
        foodId: item.id,
        qty: item.qty,
      }));

      await api.post("/orders", {
        userId: decoded.id,
        items,
      });

      alert("Checkout berhasil 🎉");

      localStorage.removeItem("cart");

      setCart([]);
    } catch (error) {
      console.log(error);

      alert("Checkout gagal");
    }
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#f0fdf4",
          padding: "30px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#166534",
          }}
        >
          Keranjang Saya 🛒
        </h1>

        <div
          style={{
            marginTop: "50px",
          }}
        >
          <h2>Keranjang kosong 😢</h2>

          <p>
            Yuk pilih makanan favoritmu dulu
          </p>

          <button
            onClick={() =>
              (window.location.href = "/")
            }
            style={{
              marginTop: "20px",
              background: "#16a34a",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🏠 Kembali ke Beranda
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f0fdf4",
        padding: "20px",
      }}
    >
      <h1
        style={{
          color: "#166534",
          marginBottom: "20px",
        }}
      >
        Keranjang Saya 🛒
      </h1>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "10px",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h3>{item.name}</h3>

          <p>Rp {item.price}</p>

          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <button
              onClick={() =>
                decreaseQty(item.id)
              }
            >
              -
            </button>

            <span>{item.qty}</span>

            <button
              onClick={() =>
                increaseQty(item.id)
              }
            >
              +
            </button>
          </div>

          <p>
            Subtotal: Rp{" "}
            {item.price * item.qty}
          </p>

          <button
            onClick={() =>
              removeItem(item.id)
            }
            style={{
              background: "#dc2626",
              color: "white",
              border: "none",
              padding: "8px 12px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Hapus
          </button>
        </div>
      ))}

      <div
        style={{
          marginTop: "20px",
        }}
      >
        <h2>Total: Rp {total}</h2>

        <button
          onClick={checkout}
          style={{
            background: "#16a34a",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          Checkout
        </button>

        <button
          onClick={() =>
            (window.location.href = "/")
          }
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🏠 Kembali ke Beranda
        </button>
      </div>
    </main>
  );
}