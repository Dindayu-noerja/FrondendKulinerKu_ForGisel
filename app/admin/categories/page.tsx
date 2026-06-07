"use client";

import { useEffect, useState } from "react";
import api from "../../../src/services/api";
import AdminNav from "../../../components/AdminNav";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState("");

  const [editId, setEditId] = useState<number | null>(
    null
  );
  const [editName, setEditName] = useState("");

  const getCategories = () => {
    api
      .get("/categories")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getCategories();
  }, []);

  const handleAddCategory = async () => {
    try {
      await api.post("/categories", {
        name,
      });

      alert("Kategori berhasil ditambah");

      setName("");

      getCategories();
    } catch (error) {
      console.log(error);
      alert("Gagal tambah kategori");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/categories/${id}`);

      alert("Kategori berhasil dihapus");

      getCategories();
    } catch (error) {
      console.log(error);
      alert("Gagal hapus kategori");
    }
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/categories/${editId}`, {
        name: editName,
      });

      alert("Kategori berhasil diupdate");

      setEditId(null);
      setEditName("");

      getCategories();
    } catch (error) {
      console.log(error);
      alert("Gagal update kategori");
    }
  };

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
        Kelola Kategori 📂
      </h1>

      {/* TAMBAH */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="Nama kategori"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={handleAddCategory}
          style={{
            background: "#16a34a",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Tambah
        </button>
      </div>

      {/* EDIT */}
      {editId && (
        <div
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        >
          <h3>Edit Kategori</h3>

          <input
            value={editName}
            onChange={(e) =>
              setEditName(e.target.value)
            }
            style={{
              padding: "10px",
              marginRight: "10px",
            }}
          />

          <button
            onClick={handleUpdate}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "10px 15px",
              borderRadius: "8px",
            }}
          >
            Simpan
          </button>
        </div>
      )}

      {/* LIST */}
      {categories.map((category) => (
        <div
          key={category.id}
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <div>
            <strong>ID: {category.id}</strong>
            <br />
            {category.name}
            </div>

          <div
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => {
                setEditId(category.id);
                setEditName(category.name);
              }}
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(category.id)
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
        </div>
      ))}
    </div>
  );
}