import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32">
      <h1 className="text-5xl font-extrabold text-indigo-600">
        Product Management
      </h1>
      <p className="mt-6 text-lg text-gray-600 max-w-xl">
        ระบบจัดการสินค้า Full-Stack ด้วย Next.js + NestJS + MongoDB
      </p>

      <div className="mt-10 flex gap-4">
        <Link
          href="/product"
          className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500"
        >
          ดูสินค้า
        </Link>
        <Link
          href="/product/create"
          className="px-8 py-3 border border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-50"
        >
          เพิ่มสินค้า
        </Link>
      </div>
    </section>
  );
}
