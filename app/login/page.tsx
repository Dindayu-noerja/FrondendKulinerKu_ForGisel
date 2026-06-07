"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import api from "../../src/services/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const token = res.data.access_token;

      localStorage.setItem("token", token);

      const decoded: any = jwtDecode(token);

      localStorage.setItem("role", decoded.role);

      alert("Login berhasil!");

      if (decoded.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } catch (error) {
      console.log(error);
      alert("Login gagal");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
      }}
    >
      {/* KIRI */}
      <div
        style={{
          flex: 1,
          background:
            "linear-gradient(135deg,#166534,#22c55e)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "20px",
          }}
        >
          🍜 KulinerKu
        </h1>

        <p
          style={{
            fontSize: "20px",
            maxWidth: "500px",
          }}
        >
          Temukan makanan favoritmu,
          pesan dengan mudah, dan nikmati
          berbagai kuliner terbaik Indonesia.
        </p>
      </div>

      {/* KANAN */}
      <div
        style={{
          flex: 1,
          background: "#f8fafc",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: "white",
            width: "400px",
            padding: "40px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#166534",
              marginBottom: "30px",
            }}
          >
            Login KulinerKu
          </h2>

          <input
            type="email"
            placeholder="Masukkan Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          />

          <input
            type="password"
            placeholder="Masukkan Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          />

          <button
            onClick={handleLogin}
            style={{
              width: "100%",
              padding: "12px",
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </button>

          <p
            style={{
              marginTop: "20px",
              textAlign: "center",
            }}
          >
            Belum punya akun?
            <span
              onClick={() =>
                router.push("/register")
              }
              style={{
                color: "#16a34a",
                cursor: "pointer",
                marginLeft: "5px",
                fontWeight: "bold",
              }}
            >
              Daftar
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}