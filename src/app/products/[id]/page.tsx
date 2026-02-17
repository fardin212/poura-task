"use client";
import { useQuery } from "@tanstack/react-query";
import { getProduct } from "@/services/product";
import { useParams } from "next/navigation";

export default function ProductDetail() {
  const params = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["product", params.id],
    queryFn: () => getProduct(params.id as string),
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{data?.title}</h1>
      <p>{data?.description}</p>
      <p className="text-lg">{data?.price}$</p>
    </div>
  );
}
