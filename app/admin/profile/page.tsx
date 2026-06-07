"use client";

import { useEffect, useState } from "react";

export default function AdminProfilePage() {
  const [admin, setAdmin] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      setAdmin(payload);
    }
  }, []);

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");

  alert("Logout berhasil");

  window.location.href = "/login";
};

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f0fdf4",
        padding: "30px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          width: "450px",
          padding: "30px",
          borderRadius: "20px",
          boxShadow:
            "0 4px 15px rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "#16a34a",
              color: "white",
              margin: "0 auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "32px",
              fontWeight: "bold",
            }}
          >
            {admin?.email
              ? admin.email[0].toUpperCase()
              : "A"}
          </div>

          <h1
            style={{
              color: "#166534",
              marginTop: "15px",
            }}
          >
            Profil Admin 🛡️
          </h1>
        </div>

        <div
          style={{
            background: "#f8fafc",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <p>
            <strong>ID :</strong>{" "}
            {admin?.id || "-"}
          </p>

          <br />

          <p>
            <strong>Email :</strong>{" "}
            {admin?.email || "-"}
          </p>

          <br />

          <p>
            <strong>Role :</strong>{" "}
            {admin?.role || "-"}
          </p>

          <br />

          <p>
            <strong>Password :</strong>{" "}
            ********
          </p>
        </div>

        <div
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  }}
>
  <button
    onClick={() =>
      (window.location.href = "/admin")
    }
    style={{
      flex: 1,
      background: "#16a34a",
      color: "white",
      border: "none",
      padding: "12px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    🏠 Dashboard
  </button>

  <button
    onClick={handleLogout}
    style={{
      flex: 1,
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "12px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    🚪 Logout
  </button>
</div>
      </div>
    </main>
  );
}