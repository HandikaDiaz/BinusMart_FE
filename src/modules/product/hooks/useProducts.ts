import api from "@/api/axios"
import type { Products } from "@/constants/product-type";
import { useQuery } from "@tanstack/react-query";
import Cookies from "js-cookie";

export default function useGetAllProduct() {
    async function getProducts() {
        const res = await api.get("/product/all");
        return res.data.data;
    };

    const { data, isLoading, refetch } = useQuery<Products[], null, Products[]>({
        queryKey: ['products'],
        queryFn: getProducts,
        staleTime: 0,
    });

    return {
        data,
        isLoading,
        refetch
    };
};

export function useGetAllProductUser() {
    async function getProducts() {
        const res = await api.get("/product/my-product", {
            headers: {
                Authorization: `Bearer ${Cookies.get('token')}`
            }
        });
        return res.data.data;
    };

    const { data, isLoading, refetch } = useQuery<Products[], null, Products[]>({
        queryKey: ['myProduct'],
        queryFn: getProducts,
        staleTime: 0,
    });

    return {
        data,
        isLoading,
        refetch
    };
};