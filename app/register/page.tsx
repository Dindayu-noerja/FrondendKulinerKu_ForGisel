"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../src/services/api";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      alert("Register berhasil!");

      router.push("/login");
    } catch (error: any) {
      console.log("ERROR REGISTER:", error);
      console.log(
        "DATA REGISTER:",
        error?.response?.data
      );

      alert(
        JSON.stringify(
          error?.response?.data
        )
      );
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
          Bergabung sekarang dan nikmati
          pengalaman memesan makanan
          favoritmu dengan mudah dan cepat.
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
            Daftar Akun KulinerKu
          </h2>

          <input
            placeholder="Nama Lengkap"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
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
            onClick={handleRegister}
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
            Register
          </button>

          <p
            style={{
              marginTop: "20px",
              textAlign: "center",
            }}
          >
            Sudah punya akun?
            <span
              onClick={() =>
                router.push("/login")
              }
              style={{
                color: "#16a34a",
                cursor: "pointer",
                marginLeft: "5px",
                fontWeight: "bold",
              }}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}