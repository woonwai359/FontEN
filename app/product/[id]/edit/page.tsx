"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function EditProduct() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    api.get(`/products/${id}`).then((res) => {
      setForm({
        name: res.data.name || "",
        price: String(res.data.price || ""),
        description: res.data.description || "",
      });
    });
  }, [id]);

  const validate = () => {
    if (!form.name.trim())
      return "กรุณากรอกชื่อสินค้า";

    if (form.name.length > 100)
      return "ชื่อสินค้าต้องไม่เกิน 100 ตัวอักษร";

    const price = Number(form.price);
    if (!price || price <= 0)
      return "กรุณากรอกราคาที่ถูกต้อง";

    if (price > 100000)
      return "ราคาต้องไม่เกิน 100,000 บาท";

    if (form.description.length > 5000)
      return "รายละเอียดต้องไม่เกิน 5,000 ตัวอักษร";

    return "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }

    setError("");

    await api.patch(`/products/${id}`, {
      name: form.name.trim(),
      price: Number(form.price),
      description: form.description.trim(),
    });

    router.push("/product");
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-indigo-600">
          แก้ไขสินค้า
        </h1>

        <form onSubmit={submit} className="space-y-4">
          {/* Error */}
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* ชื่อสินค้า */}
          <div>
            <input
              placeholder="ชื่อสินค้า"
              maxLength={100}
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-sm text-gray-500 mt-1 text-right">
              {form.name.length}/100
            </p>
          </div>

          {/* ราคา */}
          <input
            type="number"
            placeholder="ราคา"
            value={form.price}
            onChange={(e) => {
              let value = e.target.value;

              if (value === "") {
                setForm({ ...form, price: "" });
                return;
              }

              let num = Number(value);
              if (num < 0) return;
              if (num > 100000) num = 100000;

              setForm({ ...form, price: String(num) });
            }}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* รายละเอียด */}
          <div>
            <textarea
              placeholder="รายละเอียด"
              rows={4}
              maxLength={5000}
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-sm text-gray-500 mt-1 text-right">
              {form.description.length}/5000
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-500 transition"
          >
            อัปเดตสินค้า
          </button>
        </form>
      </div>
    </div>
  );
}
