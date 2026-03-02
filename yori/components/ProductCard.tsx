import { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <img
        src={product.image}
        className="w-full h-40 object-cover rounded"
      />
      <h3 className="font-bold mt-2">{product.name}</h3>
      <p className="text-gray-500">By {product.artisanName}</p>
      <p className="text-pink-600 font-bold">Rs {product.price}</p>
    </div>
  );
}