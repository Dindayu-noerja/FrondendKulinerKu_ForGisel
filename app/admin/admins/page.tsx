"use client";

import { useEffect, useState } from "react";
import api from "../../../src/services/api";
import AdminNav from "../../../components/AdminNav";

export default function AdminsPage() {
  const [admins, setAdmins] = useState<any[]>([]);

  useEffect(() => {
    api
      .get("/users/admins")
      .then((res) => {
        setAdmins(res.data);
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
        Daftar Admin 🛡️
      </h1>

      {admins.map((admin) => (
        <div
          key={admin.id}
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "10px",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h3>{admin.name}</h3>

          <p>{admin.email}</p>
        </div>
      ))}
    </div>
  );
}