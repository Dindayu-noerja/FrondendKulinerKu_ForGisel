"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [adminEmail, setAdminEmail] =
    useState("");

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (token) {
      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      setAdminEmail(payload.email);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    alert("Logout berhasil");

    window.location.href = "/login";
  };

  const menus = [
    {
      title: "📂 Kategori",
      desc: "Kelola kategori makanan",
      href: "/admin/categories",
    },
    {
      title: "🍜 Makanan",
      desc: "Kelola data makanan",
      href: "/admin/foods",
    },
    {
      title: "👥 User",
      desc: "Lihat semua user",
      href: "/admin/users",
    },
    {
      title: "🛡️ Admin",
      desc: "Lihat semua admin",
      href: "/admin/admins",
    },
    {
      title: "🛒 Pesanan",
      desc: "Lihat semua transaksi",
      href: "/admin/orders",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f0fdf4",
        padding: "30px",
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
          Dashboard Admin KulinerKu 🍜
        </h1>

        <div
  onClick={() =>
    (window.location.href =
      "/admin/profile")
  }
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "white",
    padding: "10px 15px",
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
              fontSize: "15px",
            }}
          >
            {adminEmail
              ? adminEmail[0]
                  .toUpperCase()
              : "A"}
          </div>

          <div>
            <div
              style={{
                fontSize: "12px",
                color: "#666",
              }}
            >
              Administrator
            </div>

            <div
              style={{
                fontWeight: "bold",
                color: "#166534",
                fontSize: "12px",
              }}
            >
              {adminEmail}
            </div>
          </div>
        </div>
      </div>

      {/* MENU */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            style={{
              textDecoration: "none",
            }}
          >
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "15px",
                boxShadow:
                  "0 4px 15px rgba(0,0,0,0.08)",
              }}
            >
              <h2
                style={{
                  color: "#15803d",
                  marginBottom: "10px",
                }}
              >
                {menu.title}
              </h2>

              <p
                style={{
                  color: "#666",
                }}
              >
                {menu.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}