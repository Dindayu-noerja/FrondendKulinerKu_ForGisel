import Link from "next/link";

export default function AdminNav() {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
        flexWrap: "wrap",
      }}
    >
      <Link href="/admin">Dashboard</Link>
      <Link href="/admin/categories">Kategori</Link>
      <Link href="/admin/foods">Makanan</Link>
      <Link href="/admin/users">User</Link>
      <Link href="/admin/admins">Admin</Link>
      <Link href="/admin/orders">Pesanan</Link>
    </div>
  );
}