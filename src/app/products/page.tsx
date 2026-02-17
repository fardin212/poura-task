"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import MultiSelect from "@/components/MultiSelect";
import { getProducts } from "@/services/products";

const categoryOptions = [
  { label: "Smartphones", value: "smartphones" },
  { label: "Laptops", value: "laptops" },
  { label: "Fragrances", value: "fragrances" },
  { label: "Groceries", value: "groceries" },
];

export default function ProductsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["products", selectedCategories],
    queryFn: () => getProducts(selectedCategories),
  });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Products</h1>

      <MultiSelect
        options={categoryOptions}
        onChange={(values) => setSelectedCategories(values)}
      />

      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-500">Something went wrong</p>}

      <div className="grid grid-cols-3 gap-4">
        {data?.map((product: any) => (
          <div key={product.id} className="border p-4 rounded">
            <h2 className="font-semibold">{product.title}</h2>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
