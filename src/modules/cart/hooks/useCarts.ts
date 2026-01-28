import api from "@/api/axios";
import type { Cart } from "@/constants/type";
import { useQuery } from "@tanstack/react-query";
import Cookies from "js-cookie";

export default function useCarts() {
    async function getMyCart() {
        const res = await api.get('/cart/get-my-cart', {
            headers: {
                Authorization: `Bearer ${Cookies.get('token')}`
            }
        });
        return res.data.data;
    };

    const { data, isLoading } = useQuery<Cart[]>({
        queryKey: ['carts'],
        queryFn: getMyCart
    });

    return {
        data,
        isLoading,
    };
};