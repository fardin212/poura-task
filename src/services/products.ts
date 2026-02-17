import { api } from "./api";

export const getProducts = async (categories?: string[]) => {
  const params = categories && categories.length
    ? { category: categories.join(",") }
    : undefined;

  const { data } = await api.get("/products", { params });

  return data.products;
};
