"use client";

import { useEffect, useState } from "react";
import api from "../../../src/services/api";
import AdminNav from "../../../components/AdminNav";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    api
      .get("/users")
      .then((res) => {
        setUsers(res.data);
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
        Daftar User 👥
      </h1>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "10px",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h3>{user.name}</h3>

          <p>{user.email}</p>

          <p>
            <strong>Role:</strong>{" "}
            {user.role}
          </p>
        </div>
      ))}
    </div>
  );
}