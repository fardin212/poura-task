import { api } from "./api";

export const getProduct = async (id: string) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};
