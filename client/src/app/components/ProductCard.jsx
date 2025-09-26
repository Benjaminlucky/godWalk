"use client";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />
      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-gray-600">₦{product.price.toLocaleString()}</p>
      <Link
        href={`/product/${product.id}`}
        className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
      >
        View
      </Link>
    </div>
  );
}
