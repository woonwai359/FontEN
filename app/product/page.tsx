"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

export default function ProductPage() {
  const [products, setProducts] = useState<any[]>([]);

  const fetchProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id: string) => {
    const ok = confirm("คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้?");
    if (!ok) return;

    await api.delete(`/products/${id}`);
    fetchProducts(); // โหลดใหม่
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">รายการสินค้า</h1>

        <Link
          href="/product/create"
          className="bg-indigo-600 text-white px-5 py-2 rounded-xl"
        >
          + เพิ่มสินค้า
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white p-6 rounded-2xl shadow space-y-3"
          >
            <h2 className="font-bold text-lg line-clamp-2">
              {p.name}
            </h2>

            <p className="text-indigo-600 font-semibold">
              ฿{p.price.toLocaleString()}
            </p>

            <p className="text-gray-600 text-sm line-clamp-3">
              {p.description}
            </p>

            <div className="flex gap-2 pt-3">
              <Link
                href={`/product/${p._id}/edit`}
                className="flex-1 text-center border border-indigo-600 text-indigo-600 py-2 rounded-xl hover:bg-indigo-50"
              >
                แก้ไข
              </Link>

              <button
                onClick={() => deleteProduct(p._id)}
                className="flex-1 bg-red-600 text-white py-2 rounded-xl hover:bg-red-500"
              >
                ลบ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
