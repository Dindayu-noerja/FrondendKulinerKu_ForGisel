"use client";

import { useEffect, useState } from "react";
import api from "../src/services/api";

export default function Home() {
  const [foods, setFoods] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState("Semua");
  const [userEmail, setUserEmail] =
    useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    alert("Logout berhasil");

    window.location.href = "/login";
  };

  const handleOrder = (food: any) => {
    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingItem = cart.find(
      (item: any) => item.id === food.id
    );

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({
        id: food.id,
        name: food.name,
        price: food.price,
        qty: 1,
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Masuk ke keranjang 🛒");
  };

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (token) {
      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      setUserEmail(payload.email);
    }

    api
      .get("/foods")
      .then((res) => {
        setFoods(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    api
      .get("/categories")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const filteredFoods =
    selectedCategory === "Semua"
      ? foods
      : foods.filter(
          (food) =>
            food.category?.name ===
            selectedCategory
        );

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f0fdf4",
        padding: "20px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            color: "#166534",
          }}
        >
          KulinerKu 🍜
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
  onClick={() =>
    (window.location.href = "/profile")
  }
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "white",
    padding: "6px 10px",
    borderRadius: "999px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
    cursor: "pointer",
  }}
          >
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                background: "#16a34a",
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "bold",
              }}
            >
              {userEmail
                ? userEmail[0].toUpperCase()
                : "U"}
            </div>

            <div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#666",
                }}
              >
                User
              </div>

              <div
                style={{
                  fontWeight: "bold",
                  color: "#166534",
                  fontSize: "12px",
                }}
              >
                {userEmail}
              </div>
            </div>
          </div>

          <button
            onClick={() =>
              (window.location.href = "/cart")
            }
            style={{
              background: "#16a34a",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Keranjang 🛒
          </button>
        </div>
      </div>

      {/* KATEGORI */}
      <div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "25px",
    flexWrap: "wrap",
  }}
>
        <button
          onClick={() =>
            setSelectedCategory("Semua")
          }
          style={{
            background:
              selectedCategory === "Semua"
                ? "#16a34a"
                : "white",
            color:
              selectedCategory === "Semua"
                ? "white"
                : "#166534",
            border: "1px solid #16a34a",
            padding: "10px 15px",
            borderRadius: "999px",
            cursor: "pointer",
          }}
        >
          Semua
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() =>
              setSelectedCategory(
                category.name
              )
            }
            style={{
              background:
                selectedCategory ===
                category.name
                  ? "#16a34a"
                  : "white",
              color:
                selectedCategory ===
                category.name
                  ? "white"
                  : "#166534",
              border: "1px solid #16a34a",
              padding: "10px 15px",
              borderRadius: "999px",
              cursor: "pointer",
            }}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* LIST MAKANAN */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredFoods.map((food) => (
          <div
            key={food.id}
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "20px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3>{food.name}</h3>

            <p>{food.description}</p>

            <p>
              <strong>
                Rp {food.price}
              </strong>
            </p>

            <button
              onClick={() =>
                handleOrder(food)
              }
              style={{
                background: "#16a34a",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Tambah ke Keranjang
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}