"use client";

import { useEffect, useState } from "react";
import api from "../../../src/services/api";
import AdminNav from "../../../components/AdminNav";

export default function FoodsPage() {
  const [foods, setFoods] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const [editId, setEditId] = useState<number | null>(
    null
  );
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] =
    useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategoryId, setEditCategoryId] =
    useState("");

  const getFoods = () => {
    api
      .get("/foods")
      .then((res) => {
        setFoods(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getFoods();
  }, []);

  const handleAddFood = async () => {
    try {
      await api.post("/foods", {
        name,
        description,
        price: Number(price),
        categoryId: Number(categoryId),
      });

      alert("Makanan berhasil ditambah");

      setName("");
      setDescription("");
      setPrice("");
      setCategoryId("");

      getFoods();
    } catch (error) {
      console.log(error);
      alert("Gagal tambah makanan");
    }
  };

  const handleDeleteFood = async (id: number) => {
    try {
      await api.delete(`/foods/${id}`);

      alert("Makanan berhasil dihapus");

      getFoods();
    } catch (error) {
      console.log(error);
      alert("Gagal hapus makanan");
    }
  };

  const handleUpdateFood = async () => {
    try {
      await api.put(`/foods/${editId}`, {
        name: editName,
        description: editDescription,
        price: Number(editPrice),
        categoryId: Number(editCategoryId),
      });

      alert("Makanan berhasil diupdate");

      setEditId(null);
      setEditName("");
      setEditDescription("");
      setEditPrice("");
      setEditCategoryId("");

      getFoods();
    } catch (error) {
      console.log(error);
      alert("Gagal update makanan");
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
        Kelola Makanan 🍜
      </h1>

      {/* FORM TAMBAH */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      >
        <input
          placeholder="Nama makanan"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          placeholder="Deskripsi"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          placeholder="Harga"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          placeholder="Category ID"
          value={categoryId}
          onChange={(e) =>
            setCategoryId(e.target.value)
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <button
          onClick={handleAddFood}
          style={{
            background: "#16a34a",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "8px",
          }}
        >
          Tambah Makanan
        </button>
      </div>

      {/* FORM EDIT */}
      {editId && (
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        >
          <h3>Edit Makanan</h3>

          <input
            value={editName}
            onChange={(e) =>
              setEditName(e.target.value)
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <input
            value={editDescription}
            onChange={(e) =>
              setEditDescription(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <input
            value={editPrice}
            onChange={(e) =>
              setEditPrice(e.target.value)
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <input
            value={editCategoryId}
            onChange={(e) =>
              setEditCategoryId(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <button
            onClick={handleUpdateFood}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "10px 15px",
              borderRadius: "8px",
            }}
          >
            Simpan Perubahan
          </button>
        </div>
      )}

      {/* LIST FOOD */}
      {foods.map((food) => (
        <div
          key={food.id}
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "10px",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h3>
            ID: {food.id} | {food.name}
            </h3>

          <p>{food.description}</p>
          <p>
            <strong>Category ID:</strong>{" "}
            {food.categoryId}
            </p>

          <p>
            <strong>
              Rp {food.price}
            </strong>
          </p>

          <div
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => {
                setEditId(food.id);
                setEditName(food.name);
                setEditDescription(
                  food.description
                );
                setEditPrice(
                  String(food.price)
                );
                setEditCategoryId(
                  String(food.categoryId)
                );
              }}
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "8px",
              }}
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDeleteFood(food.id)
              }
              style={{
                background: "#dc2626",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "8px",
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